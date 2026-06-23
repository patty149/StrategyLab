import type { SectionId } from "../types/evaluation";

export interface SampleResponse {
  sectionId: SectionId;
  label: string;
  content: string;
}

export interface SampleScenario {
  company: string;
  objective: string;
  role: string;
  difficulty: string;
  responses: SampleResponse[];
}

export const sampleScenarios: SampleScenario[] = [
  {
    company: "Spotify",
    objective: "Retention",
    role: "Product Manager",
    difficulty: "Beginner",
    responses: [
      {
        sectionId: "diagnosis",
        label: "Diagnosis",
        content: `The core problem is not churn in aggregate — it is targeted churn among a specific cohort at a specific time. Spotify Premium churn among 18–24 year olds is rising 18% YoY, and the exit pattern concentrates in months 3–5. This tells us something structural happens at that point in the lifecycle, not at signup or in the first 30 days.

The data gap that matters most here: we know when they leave but not why. The cohort is engaging with free-tier alternatives — YouTube Music, Apple Music bundled with devices — at higher rates than any prior cohort. The value gap between Spotify Free and Premium has also quietly narrowed. Ads on Spotify Free are less frequent than 3 years ago, and the core listening experience is largely the same.

My diagnosis: this is a value perception problem compounded by a habit formation failure. Users sign up for Premium, experience a short novelty window, and by month 3 have not built the habits (offline listening, Discover Weekly, personalization) that make Premium feel irreplaceable. Without that anchor, $9.99/month becomes easy to cut.`,
      },
      {
        sectionId: "root-causes",
        label: "Root Causes",
        content: `Three structural drivers, in order of confidence:

1. Onboarding doesn't teach the premium-exclusive habits. Discover Weekly, offline playlists, and audio quality are the features that create lock-in — but they require active use to feel valuable. New Premium users are never explicitly shown what changed. The onboarding flow is essentially the same as the free experience with ads removed. Users don't know what to use, so they use the same things they used before, and the value delta feels small.

2. The free-to-premium value gap has narrowed. Spotify reduced ad frequency on the free tier over the past two years to grow MAU. This was the right growth decision but it had a retention cost: users who would have upgraded to escape ads no longer feel that pressure. The trigger is gone.

3. No retention moment at the lifecycle cliff. There is no product intervention at day 60–90 that reminds users why they're paying. No usage summary, no personalized milestone, no feature prompt. The product goes quiet exactly when the user is deciding whether to renew.`,
      },
      {
        sectionId: "recommendations",
        label: "Recommendations",
        content: `Three interventions, prioritized by impact and speed:

Priority 1: Redesign the Premium onboarding flow to be outcome-oriented, not feature-oriented. In the first two weeks, actively surface Discover Weekly on day 7, create an offline playlist prompt at day 10, and show audio quality comparison at day 14. Each of these should be contextual — triggered by a listening session, not a notification. Target: get 60%+ of new Premium users to engage with at least two premium-exclusive features in week one.

Priority 2: Build a "Your Month on Spotify" card at day 60 for Premium users. Show personalized data — top artists, hours saved offline, discovery stats. Make it feel like something you can only see because you're Premium. This serves as a value reminder at exactly the point churn risk peaks. Low engineering lift, high perceived value.

Priority 3: Add a cancellation intervention that offers a pause, not just a cancel. "Pause for 1 month at $0" keeps the user in the ecosystem and reduces permanent churn. Reactivation from pause is significantly cheaper than winning back a fully churned user.

I am explicitly not recommending a price cut. Label contracts limit downside pricing flexibility, and cutting price trains the cohort to expect discounts rather than solving the underlying value problem.`,
      },
      {
        sectionId: "metrics",
        label: "Metrics",
        content: `North star: 90-day Premium retention rate for the 18–24 cohort. Current baseline is approximately 62% (implied by the 18% churn increase). Target: 70% within 2 quarters.

Leading indicators I would track weekly, before retention moves:
— Discover Weekly save rate in week 1 (proxy for onboarding success)
— Offline playlist creation rate by day 14 (measures premium habit formation)
— Day-60 engagement rate (are users still active at the cliff?)
— Cancellation flow pause selection rate (measures intervention effectiveness)

Diagnostic check: if Discover Weekly engagement improves but 90-day retention doesn't move within 6 weeks, my hypothesis is wrong and I would pivot to the price sensitivity angle — specifically testing a $6.99 student-adjacent tier for 18–24s.

One metric I would not use as a primary indicator: monthly active users. It conflates free and premium engagement and will move for unrelated reasons.`,
      },
      {
        sectionId: "tradeoffs",
        label: "Tradeoffs",
        content: `What I am not doing and why:

Not pursuing exclusives or original content. The churn is happening among users who are already subscribed — this is a retention problem, not an acquisition problem. Content investment solves the wrong problem at 10x the cost.

Not reducing price below $9.99 in Tier 1 markets. Label contracts make this structurally difficult, and discounting the product teaches users that the price is negotiable, which creates a worse dynamic at scale.

Not running a broad win-back campaign. Users who churned from months 3–5 are addressable, but until the product experience is fixed, win-back CAC just funds a leaky bucket.

A skeptic would say: this cohort is price-sensitive and no amount of onboarding redesign changes that. My response: the cohort data shows engagement is healthy — they are using the product. The issue is value communication, not product-market fit. If engagement were declining, I would agree with the skeptic. It isn't.

The pause intervention costs short-term revenue ($9.99/month per paused user) but is cheaper than full churn and reacquisition. That is a tradeoff I would make.`,
      },
      {
        sectionId: "risks",
        label: "Risks",
        content: `My biggest assumption is that low feature awareness is the primary churn driver. If exit surveys (which we don't have in this scenario) revealed that price is the dominant factor, my entire recommendation set is wrong and I would need to pivot to a pricing intervention.

Second fragile assumption: that the pause intervention doesn't cannibalize users who would have stayed at full price. If 30%+ of pause users were going to renew anyway, we're giving away revenue unnecessarily. I would A/B test the pause offer on a 20% sample before rolling out broadly.

Third risk: the onboarding redesign competes for the same engineering capacity as other roadmap items. If the squad prioritizing this is also responsible for the Discover Weekly algorithm, I have created a resourcing conflict. I would need to scope the onboarding changes to be achievable without touching the ML stack — surface, not rebuild.

What would change my recommendation: if Spotify's internal data showed that month 3–5 churners have above-average feature engagement (i.e., they know about Discover Weekly and still leave), then this is definitively a price problem and I would escalate to leadership for a pricing experiment rather than a product intervention.`,
      },
    ],
  },
];

export function getSampleResponse(
  company: string,
  objective: string,
  sectionId: SectionId
): string | null {
  const scenario = sampleScenarios.find(
    (s) =>
      s.company.toLowerCase() === company.toLowerCase() &&
      s.objective.toLowerCase() === objective.toLowerCase()
  );
  if (!scenario) return null;
  const section = scenario.responses.find((r) => r.sectionId === sectionId);
  return section?.content ?? null;
}

export function hasSampleResponses(company: string, objective: string): boolean {
  return sampleScenarios.some(
    (s) =>
      s.company.toLowerCase() === company.toLowerCase() &&
      s.objective.toLowerCase() === objective.toLowerCase()
  );
}