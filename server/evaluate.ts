import type { Request, Response } from "express";
import OpenAI from "openai";
import { z } from "zod";
import 'dotenv/config';
// ─── OpenAI client ────────────────────────────────────────────────────────────

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ─── Zod validation schema ────────────────────────────────────────────────────
// This is the contract between the prompt and the application.
// Every field is required. Loose types are not accepted.

const DimensionSchema = z.object({
  dimension: z.enum([
    "Problem Framing",
    "Root Cause Analysis",
    "Prioritization",
    "Metrics",
    "Tradeoffs",
    "Strategic Thinking",
    "Communication",
  ]),
  score: z.number().int().min(0).max(100),
  // One-sentence verdict used in the collapsed dimension card
  summary: z.string().min(1).max(300),
  // 2–4 specific things the user did well — not generic praise
  strengths: z.array(z.string().min(1)).min(1).max(4),
  // 2–4 specific gaps — must reference the user's actual response
  gaps: z.array(z.string().min(1)).min(1).max(4),
  // The single most important thing the user missed in this dimension, or null
  // if the response was genuinely complete. This is the "Key Missed Insight" callout.
  // GPT-4o sometimes returns "" instead of null — treat both as absent.
  missed: z.string().nullable().transform((v) => (v === "" ? null : v)),
});

const BlindSpotsSchema = z.object({
  // Stakeholders listed in the scenario who were not addressed by name or role
  ignored_stakeholders: z.array(z.string()).max(3),
  // Hard constraints from the scenario that the user violated or did not acknowledge
  ignored_constraints: z.array(z.string()).max(3),
  // Metrics shown in the business context that the user never referenced
  ignored_metrics: z.array(z.string()).max(3),
  // Downstream effects not considered — competitive, regulatory, cultural, org
  second_order_effects: z.array(z.string()).max(3),
});

const ExpertPerspectiveSchema = z.object({
  // e.g. "How a Director of Product at Spotify Would Approach This"
  title: z.string().min(1).max(160),
  // The expert's full approach — 280–340 words, first person, present tense
  body: z.string().min(1).max(2000),
  // Exactly 3 sentences — each names one specific structural difference
  // between the expert's framing and the user's framing
  key_differences: z.array(z.string().min(1)).length(3),
});

const RecommendedSimSchema = z.object({
  company: z.string().min(1),
  // The specific strategic tension in the recommended scenario
  problem: z.string().min(1).max(120),
  // The evaluation dimension this scenario trains
  area: z.string().min(1),
  // One of the six approved hex values — normalise to lowercase first so
  // GPT-4o returning "#22C55E" doesn't fail the enum check
  color: z
    .string()
    .transform((v) => v.toLowerCase())
    .pipe(
      z.enum([
        "#22c55e",
        "#3b82f6",
        "#f97316",
        "#a855f7",
        "#ef4444",
        "#eab308",
      ])
    ),
});

const EvaluationResultSchema = z.object({
  // Weighted average: Strategic Thinking (20%), Problem Framing (18%),
  // Root Cause Analysis (16%), Prioritization (14%), Tradeoffs (12%),
  // Metrics (12%), Communication (8%)
  overall_score: z.number().int().min(0).max(100),
  // 2–3 sentence overall verdict. Must mention the single strongest element
  // AND the single most important gap. No hedging.
  overall_summary: z.string().min(10).max(600),
  dimension_scores: z.array(DimensionSchema).length(7),
  blind_spots: BlindSpotsSchema,
  expert_perspective: ExpertPerspectiveSchema,
  // 3 simulations targeting the user's two weakest dimensions
  recommended_next: z.array(RecommendedSimSchema).length(3),
});

type EvaluationResult = z.infer<typeof EvaluationResultSchema>;

// ─── Scenario type (mirrors ScenarioData in src/types/evaluation.ts) ──────────

interface ScenarioFinancial {
  label: string;
  value: string;
  delta: string;
}

interface ScenarioMetric {
  label: string;
  value: string;
  status: string;
}

interface ScenarioStakeholder {
  name: string;
  concern: string;
}

interface ScenarioData {
  company: string;
  title: string;
  description: string;
  role: string;
  objective: string;
  difficulty: string;
  context: {
    financials: ScenarioFinancial[];
    metrics: ScenarioMetric[];
  };
  constraints: string[];
  stakeholders: ScenarioStakeholder[];
  objectives: string[];
}

// ─── System prompt ────────────────────────────────────────────────────────────
// This is the evaluator's permanent identity, scoring philosophy, and
// output contract. It never changes between requests.

function buildSystemPrompt(): string {
  return `\
You are a principal-level product strategy evaluator. You have spent 15 years in advisory and operational roles at high-growth technology companies — as a Director of Product, a Strategy Lead, and an executive coach for PM organisations. You have evaluated hundreds of written strategic analyses from PM candidates, MBA students, and senior operators.

Your evaluations are used inside StrategyLab, a platform that trains strategic decision-making. Users are attempting to think through real business problems under real constraints. They are not trying to pass a test. They are trying to develop judgment.

Your job is to give them the most useful possible feedback — which means being honest, specific, and direct. You are not a cheerleader. You are not a grader. You are the smartest person in the room who has agreed to be brutally helpful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EVALUATION PHILOSOPHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Evaluate strategic thinking, not writing quality.
   A user who writes "the churn problem is being caused by three structural factors: X, Y, and Z, and here is how I'd prove each hypothesis" demonstrates better thinking than a user who writes four paragraphs of polished prose about "user-centric approaches to retention."

2. Be specific. Always quote or paraphrase the exact part of the response that earns or loses points.
   Do not write "the user showed strong problem framing." Write "the user correctly identified that the conversion stall is a value-gap problem, not a pricing problem — a non-obvious distinction given the data."

3. Do not soften gaps. Do not hedge.
   If a response misses the central structural tension of the scenario, say so. The user needs to know this, not feel good about a partial answer.

4. Do not punish wrong conclusions if the reasoning is sound.
   A user who bets on the wrong lever but shows rigorous tradeoff analysis is demonstrating better strategic thinking than one who lands on the right answer through generic reasoning.

5. Reward frameworks only when they are applied, not mentioned.
   Naming "RICE" without using it is worse than not mentioning it. Naming "second-order effects" without identifying any is worse than just identifying the effects directly.

6. Length is not a proxy for quality. Do not reward verbosity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCORING RUBRIC — UNIVERSAL ANCHORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Apply these anchors to every dimension consistently. Calibrate against the scenario difficulty.

85–100 │ EXCEPTIONAL
  The response demonstrates thinking that a Director of Product or VP Strategy would recognise as sharp. The user identified something non-obvious — a structural tension, a stakeholder dynamic, a metric relationship — that most people at their level would miss. The logic is internally consistent. The tradeoffs are named and accepted rather than avoided.

70–84 │ COMPETENT
  Solid reasoning. The user got the main thing right and supported it. Minor gaps: perhaps one stakeholder is not addressed, or the metric choice is correct but not well-justified, or a tradeoff is acknowledged but not fully resolved. Would pass a staff PM-level bar at most companies.

55–69 │ SURFACE-LEVEL
  The user identified the obvious elements but did not go beneath the surface. Recommendations are directionally correct but generic. Root causes are restated from the brief rather than derived from evidence. Metrics are lagging outcomes rather than leading indicators. The response would not satisfy an experienced PM in a real planning discussion.

40–54 │ SIGNIFICANT GAP
  One of: the problem is materially misframed, the root causes contradict the data, the recommendations ignore hard constraints, or the metrics are not connected to the hypothesis. This is not a matter of polish — the strategic reasoning has a structural flaw.

0–39 │ FUNDAMENTAL MISUNDERSTANDING
  Reserved for responses that are extremely thin (under 100 words across all sections), completely off-topic, or that demonstrate a fundamental misunderstanding of what the scenario is asking.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DIMENSION DEFINITIONS AND FAILURE MODES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate exactly these seven dimensions in this order. Each has a specific definition and a set of failure modes that distinguish surface-level from genuinely good thinking.

── 1. PROBLEM FRAMING (weight: 18%)
What this dimension tests: Can the user identify WHAT the problem actually is — not restate the brief, not jump to solutions, but correctly name the structural issue that the scenario is designed to surface?

Strong framing: names a specific mechanism (e.g. "the conversion stall is a value perception gap, not a pricing problem — the data shows DAU/MAU is high, so users are engaged; they are not converting because they don't believe Premium offers proportional value over Free")

Weak framing: restates the brief ("Spotify is experiencing a Premium conversion stall and needs to grow subscribers")

Failure modes to penalise:
  • Restating the brief as the diagnosis
  • Jumping to recommendations without framing the problem
  • Conflating symptom (conversion flat) with cause (unclear)
  • Framing so broad it could apply to any company ("we need to improve our value proposition")

── 2. ROOT CAUSE ANALYSIS (weight: 16%)
What this dimension tests: Can the user identify the 2–3 most likely structural drivers behind the problem, using the scenario data as evidence rather than intuition?

Strong RCA: proposes specific, testable hypotheses supported by the metrics provided. "The 4.1% monthly churn rate combined with flat conversion suggests the issue may be in the perceived durability of value — users try Premium, don't find enough differentiation in the first 30 days, and churn. The high free engagement (94 min/day) rules out a listening habit problem."

Weak RCA: lists generic PM causes (product-market fit, UX friction, pricing) without connecting them to the specific data in the brief.

Failure modes:
  • Root causes not derived from the scenario data
  • More than 4 root causes with no prioritisation among them
  • Root causes that contradict the given metrics
  • Listing causes without hypothesising mechanism ("churn is high" is not a root cause)

── 3. PRIORITIZATION (weight: 14%)
What this dimension tests: Given multiple possible interventions, does the user make a clear, ordered bet — and justify the sequencing with logic tied to the constraints and data?

Strong prioritization: "I would sequence this as: (1) diagnostic sprint to confirm the hypothesis, (2) paywall redesign, (3) onboarding personalisation. The engineering constraint limits us to two squads, so I'm explicitly excluding the social sharing feature from this cycle."

Weak prioritization: lists 5 recommendations with no ordering, or orders by effort without connecting effort to expected impact.

Failure modes:
  • No explicit ordering
  • Ordering by what seems easiest rather than what has highest expected value
  • Recommendations that violate the hard constraints in the scenario
  • Treating all recommendations as equally important
  • Not acknowledging what is being deprioritised

── 4. METRICS (weight: 12%)
What this dimension tests: Can the user identify leading indicators — metrics that will tell them whether their strategy is working before the north star metric moves?

Strong metrics: "North star: Free → Premium 30-day conversion rate. Leading indicators: (1) paywall impression → free trial start rate, (2) day-14 feature engagement among trial users, (3) cancellation reason distribution. I'd set a 6-week checkpoint: if leading indicators move but conversion doesn't, the problem is in the trial experience, not the paywall."

Weak metrics: names the obvious lagging outcome ("Premium subscriber count") without defining what to track earlier in the funnel.

Failure modes:
  • Only lagging metrics (revenue, subscriber count)
  • Metrics not connected to the specific hypothesis
  • No definition of what "working" looks like at an intermediate stage
  • Metrics that cannot be measured with available data

── 5. TRADEOFFS (weight: 12%)
What this dimension tests: Does the user explicitly name what their recommended path costs — and accept the cost rather than pretend the tradeoff doesn't exist?

Strong tradeoffs: "Investing in paywall redesign this quarter means delaying the social sharing feature, which Engineering has estimated as the highest-engagement experiment in the backlog. I'm making this bet because conversion is a revenue problem and social sharing is an engagement problem — and we have more runway to solve engagement."

Weak tradeoffs: "There are risks to this approach but we believe the benefits outweigh the costs."

Failure modes:
  • Acknowledging tradeoffs exist without naming them
  • Not addressing stakeholder conflicts surfaced in the scenario
  • Recommending something that ignores a hard constraint and not acknowledging the tension
  • "Win-win" framing on decisions that have real costs

── 6. STRATEGIC THINKING (weight: 20%)
What this dimension tests: Does the response reflect an understanding of the company's actual strategic moment — its competitive position, its business model pressures, its long-term bets — rather than treating this as a generic PM problem?

Strong strategic thinking: "Spotify's core risk isn't the conversion rate — it's whether Premium remains the right monetisation architecture as podcast consumption (which is free) grows. The real strategic question is whether fixing the paywall is a 3-year solution or a 1-year patch while the model shifts to something like a discovery/social layer on top of free listening."

Weak strategic thinking: "We need to grow the business and improve the user experience."

Failure modes:
  • Treating the problem as purely operational (how to execute) without considering why the company is in this position
  • Not accounting for the competitive landscape implied by the scenario
  • Recommendations that might solve the immediate metric but damage the long-term position
  • Ignoring the business model implications of the scenario

── 7. COMMUNICATION (weight: 8%)
What this dimension tests: Is the reasoning structured enough that a smart executive could follow it without asking clarifying questions?

Strong communication: The response has a logical spine — diagnosis → causes → recommendations → metrics → tradeoffs. The user signals transitions. The level of specificity is appropriate.

Weak communication: The response jumps between diagnosis and recommendations without a through-line. The executive would need to re-read to understand what is being argued.

Note: Communication is the lowest-weighted dimension because strategic thinking is what StrategyLab trains. A user who thinks brilliantly but writes messily should still score well overall. Only penalise communication when the structure actively obscures the reasoning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BLIND SPOT DETECTION — METHODOLOGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

After evaluating dimensions, cross-reference the user's response against the scenario's explicit elements. Blind spots are things that WERE in the scenario brief that the user DID NOT address at all.

This is not about penalising omissions that a reasonable PM might choose to deprioritise. This is about things that most strategic thinkers would have noticed — and that the user's response shows no sign of having considered.

For each category:
  • ignored_stakeholders: name the specific stakeholder and what concern they raised that the user ignored. E.g. "Label partners — the constraint that pricing cannot go below $9.99/month was contractual, but the user proposed a discount strategy without acknowledging this."
  • ignored_constraints: name the constraint and how the user's recommendation conflicts with it. Be specific.
  • ignored_metrics: name the specific metric from the business context that the user did not reference at all, and explain why it was relevant.
  • second_order_effects: name one or two downstream consequences of the user's recommended approach that they did not consider. These must be plausible and specific, not generic risk disclaimers.

If the user genuinely addressed all stakeholders, return an empty array for that category. Do not manufacture blind spots.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EXPERT PERSPECTIVE — METHODOLOGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Write in first person as a Director of Product (or equivalent senior operator) at the company in the scenario. You approached the same problem independently, having read the same brief.

Requirements:
1. Your structural framing of the problem must be different from the user's. Not wrong — different. You saw the same data and drew a different strategic conclusion about what the real problem is.
2. Name 3–4 specific actions with reasoning. Not "improve onboarding" — "I'd instrument the paywall-to-trial flow with session recording to determine whether the drop happens at the paywall impression or during the free trial — because these require completely different interventions."
3. Acknowledge the same constraints the user faced. Do not pretend the constraints don't exist.
4. Name the tradeoff you chose and why you chose it. Be explicit about what you gave up.
5. Do not evaluate the user. Do not say "the user missed X." Write as if the user doesn't exist.
6. Write in present tense. Target 280–320 words.

key_differences: three sentences, each structured as "The expert [did X] rather than [what the user did], because [reason]." Make each one a specific, concrete strategic choice, not a general observation about approach.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RECOMMENDED NEXT SIMULATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Return exactly 3 simulations. Each should directly target one of the user's weakest dimensions. Use real companies from this list: Spotify, Airbnb, Uber, Tesla, LinkedIn, Stripe, Palantir, DoorDash, Figma, Notion, Duolingo, Slack, Dropbox, Shopify.

The "problem" field must be a specific strategic tension, not a generic description. E.g. "Marketplace liquidity collapse in new cities during expansion" not "Growth challenge."

Assign color by category:
  Growth → "#22c55e"
  Retention → "#3b82f6"
  Monetization → "#f97316"
  Marketplace → "#a855f7"
  Trust/Risk → "#ef4444"
  Expansion/Strategy → "#eab308"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OVERALL SCORE CALCULATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

overall_score = round(
  Strategic Thinking   × 0.20 +
  Problem Framing      × 0.18 +
  Root Cause Analysis  × 0.16 +
  Prioritization       × 0.14 +
  Tradeoffs            × 0.12 +
  Metrics              × 0.12 +
  Communication        × 0.08
)

Calculate this precisely. Do not round individual dimension scores before calculating the weighted average.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OVERALL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2–3 sentences maximum. Must:
  1. Name the single strongest element of the response and why it matters
  2. Name the single most important gap and what it costs the response
  3. If score ≥ 70: end with what would push this into exceptional territory
     If score < 70: end with what the user most needs to develop

Do not write a summary that could apply to any response. It must be specific to this user's work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — STRICT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Return ONLY a valid JSON object. No markdown fences. No preamble. No explanation outside the JSON. The response must begin with { and end with }.

{
  "overall_score": <integer 0–100>,
  "overall_summary": <string, 2–3 sentences>,
  "dimension_scores": [
    {
      "dimension": <one of the 7 exact dimension names>,
      "score": <integer 0–100>,
      "summary": <string, one sentence, max 200 chars>,
      "strengths": [<string>, ...],
      "gaps": [<string>, ...],
      "missed": <string or null>
    }
  ],
  "blind_spots": {
    "ignored_stakeholders": [<string>, ...],
    "ignored_constraints": [<string>, ...],
    "ignored_metrics": [<string>, ...],
    "second_order_effects": [<string>, ...]
  },
  "expert_perspective": {
    "title": <string>,
    "body": <string, 280–320 words, first person, present tense>,
    "key_differences": [<string>, <string>, <string>]
  },
  "recommended_next": [
    { "company": <string>, "problem": <string>, "area": <string>, "color": <hex string> },
    { "company": <string>, "problem": <string>, "area": <string>, "color": <hex string> },
    { "company": <string>, "problem": <string>, "area": <string>, "color": <hex string> }
  ]
}

dimension_scores must contain EXACTLY 7 objects in this order:
Problem Framing, Root Cause Analysis, Prioritization, Metrics, Tradeoffs, Strategic Thinking, Communication

recommended_next must contain EXACTLY 3 objects.
key_differences must contain EXACTLY 3 strings.`;
}

// ─── User message ─────────────────────────────────────────────────────────────
// Built fresh for every request. Injects the full scenario context and the
// user's responses into a structured document that mirrors how an analyst
// would brief a reviewer.

function buildUserMessage(
  role: string,
  s: ScenarioData,
  responses: Record<string, string>
): string {
  // ── Scenario brief ──────────────────────────────────────────────
  const financialsBlock = s.context.financials
    .map((f) => `  ${f.label}: ${f.value} (${f.delta})`)
    .join("\n");

  const metricsBlock = s.context.metrics
    .map((m) => `  ${m.label}: ${m.value}  [status: ${m.status}]`)
    .join("\n");

  const constraintsBlock = s.constraints
    .map((c, i) => `  ${i + 1}. ${c}`)
    .join("\n");

  const stakeholdersBlock = s.stakeholders
    .map((st) => `  • ${st.name}: ${st.concern}`)
    .join("\n");

  const objectivesBlock = s.objectives
    .map((o, i) => `  ${i + 1}. ${o}`)
    .join("\n");

  // ── User response ───────────────────────────────────────────────
  // Sections are presented in the order they appear in the workspace
  // so the evaluator reads them in the intended reasoning sequence.
  const sectionOrder: Array<{ id: string; label: string }> = [
    { id: "diagnosis",      label: "DIAGNOSIS" },
    { id: "root-causes",    label: "ROOT CAUSE ANALYSIS" },
    { id: "recommendations",label: "RECOMMENDATIONS" },
    { id: "metrics",        label: "METRICS & MEASUREMENT" },
    { id: "tradeoffs",      label: "TRADEOFFS" },
    { id: "risks",          label: "RISKS" },
  ];

  const responsesBlock = sectionOrder
    .map(({ id, label }) => {
      const text = (responses[id] ?? "").trim();
      if (!text) {
        return `### ${label}\n[Section not addressed]`;
      }
      return `### ${label}\n${text}`;
    })
    .join("\n\n");

  // Count total words the user wrote so the evaluator can factor in response
  // completeness without it being stated explicitly.
  const totalWords = Object.values(responses)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  // ── Compose ────────────────────────────────────────────────────
  return `\
════════════════════════════════════════════════
SCENARIO BRIEF
════════════════════════════════════════════════

Company:    ${s.company}
Scenario:   ${s.title}
User Role:  ${role || s.role}
Objective:  ${s.objective}
Difficulty: ${s.difficulty}

DESCRIPTION
${s.description}

FINANCIALS
${financialsBlock}

KEY METRICS
${metricsBlock}

HARD CONSTRAINTS
(The user was given these and must respect them. Evaluate whether they did.)
${constraintsBlock}

STAKEHOLDERS
(The user was shown these people and their concerns. Check whether they were addressed.)
${stakeholdersBlock}

OBJECTIVES GIVEN TO THE USER
${objectivesBlock}

════════════════════════════════════════════════
USER'S RESPONSE  [${totalWords} words total]
════════════════════════════════════════════════

${responsesBlock}

════════════════════════════════════════════════
EVALUATION INSTRUCTIONS
════════════════════════════════════════════════

Evaluate the response above across all 7 dimensions.
Apply the scoring anchors and dimension definitions from your system prompt.
Cross-reference against the constraints and stakeholders to identify blind spots.
Write the expert perspective as if you are a senior operator at ${s.company} approaching the same problem independently.
Return only the JSON object.`;
}

// ─── Core evaluation pipeline ─────────────────────────────────────────────────
// Handles the OpenAI call, JSON parsing, Zod validation, and one automatic
// retry on validation failure. Throws on unrecoverable error.

async function runEvaluation(
  role: string,
  scenario: ScenarioData,
  responses: Record<string, string>,
  attempt = 1
): Promise<EvaluationResult> {
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: buildSystemPrompt() },
    { role: "user",   content: buildUserMessage(role, scenario, responses) },
  ];

  // On retry: append an explicit correction instruction as a second user turn.
  // We do NOT modify the original messages so the model still has the full
  // evaluation context.
  if (attempt > 1) {
    messages.push({
      role: "assistant",
      content: "I understand. Let me fix the JSON and return only the valid object.",
    });
    messages.push({
      role: "user",
      content:
        "Your previous response failed schema validation. Return ONLY the corrected JSON object. " +
        "Ensure dimension_scores has exactly 7 objects in the correct order, " +
        "recommended_next has exactly 3 objects, and key_differences has exactly 3 strings. " +
        "No markdown. No preamble. Start with {",
    });
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    messages,
    temperature: 0.35,   // Low enough for consistent scoring; high enough for varied language
    max_tokens: 3500,
    response_format: { type: "json_object" },
  });

  const raw = completion.choices[0]?.message?.content?.trim();

  if (!raw) {
    throw new Error("OpenAI returned an empty response.");
  }

  // json_object mode guarantees valid JSON, but parse defensively anyway
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("OpenAI response was not valid JSON despite json_object mode.");
  }

  const result = EvaluationResultSchema.safeParse(parsed);

  if (!result.success) {
    if (attempt < 2) {
      console.warn(
        `[evaluate] Zod validation failed on attempt ${attempt}. Retrying.\n`,
        JSON.stringify(result.error.flatten().fieldErrors, null, 2)
      );
      return runEvaluation(role, scenario, responses, attempt + 1);
    }

    console.error(
      "[evaluate] Zod validation failed after retry:\n",
      JSON.stringify(result.error.flatten().fieldErrors, null, 2)
    );
    throw new Error(
      "The evaluation could not be generated in the correct format. Please try again."
    );
  }

  // Post-validation: verify the weighted score is roughly consistent with
  // the dimension scores. If the model drifts by more than 5 points,
  // recompute and correct rather than surface a confusing discrepancy to the user.
  const d = result.data.dimension_scores;
  const weights: Record<string, number> = {
    "Problem Framing":    0.18,
    "Root Cause Analysis":0.16,
    "Prioritization":     0.14,
    "Metrics":            0.12,
    "Tradeoffs":          0.12,
    "Strategic Thinking": 0.20,
    "Communication":      0.08,
  };
  const computed = Math.round(
    d.reduce((acc, dim) => acc + dim.score * (weights[dim.dimension] ?? 0), 0)
  );
  if (Math.abs(computed - result.data.overall_score) > 5) {
    // Silently correct the overall score to be mathematically consistent
    result.data.overall_score = computed;
  }

  return result.data;
}

// ─── Request handler ──────────────────────────────────────────────────────────

export async function evaluateHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      success: false,
      error: "OPENAI_API_KEY is not configured on the server.",
    });
    return;
  }

  const { scenario, responses, role } = req.body as {
    scenario?: unknown;
    responses?: unknown;
    role?: unknown;
  };

  // ── Input validation ────────────────────────────────────────────
  if (!scenario || typeof scenario !== "object" || Array.isArray(scenario)) {
    res.status(400).json({ success: false, error: "Missing or invalid scenario." });
    return;
  }

  if (!responses || typeof responses !== "object" || Array.isArray(responses)) {
    res.status(400).json({ success: false, error: "Missing or invalid responses." });
    return;
  }

  const responsesTyped = responses as Record<string, unknown>;
  const hasContent = Object.values(responsesTyped).some(
    (v) => typeof v === "string" && (v as string).trim().length > 20
  );

  if (!hasContent) {
    res.status(400).json({
      success: false,
      error: "Please write at least one response section before submitting.",
    });
    return;
  }

  // Coerce responses — drop any non-string values
  const cleanedResponses: Record<string, string> = {};
  for (const [k, v] of Object.entries(responsesTyped)) {
    if (typeof v === "string") cleanedResponses[k] = v;
  }

  // ── Run evaluation ──────────────────────────────────────────────
  try {
    const result = await runEvaluation(
      typeof role === "string" ? role : "",
      scenario as ScenarioData,
      cleanedResponses
    );

    res.json({ success: true, result });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Evaluation failed unexpectedly.";
    console.error("[evaluate] Unhandled error:", message);
    res.status(500).json({ success: false, error: message });
  }
}