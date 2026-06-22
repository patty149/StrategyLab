import { useState } from "react";
import { ArrowRight, FlaskConical, X, ChevronLeft } from "lucide-react";
import { useSimulation } from "../../context/SimulationContext";
import { getScenarioContext } from "../../data/scenarioData";

interface SimulationSetupProps {
  onNavigate: (page: string) => void;
}

const roles = [
  { id: "pm", label: "Product Manager", desc: "Execution-focused, stakeholder-heavy" },
  { id: "hop", label: "Head of Product", desc: "Strategy + team + roadmap ownership" },
  { id: "gm", label: "General Manager", desc: "P&L accountability across functions" },
  { id: "founder", label: "Founder", desc: "Vision, capital, and survival decisions" },
  { id: "strategy", label: "Strategy Lead", desc: "Corporate strategy and portfolio tradeoffs" },
];

const companies = [
  { id: "spotify", label: "Spotify", industry: "Entertainment" },
  { id: "airbnb", label: "Airbnb", industry: "Marketplace" },
  { id: "uber", label: "Uber", industry: "Mobility" },
  { id: "tesla", label: "Tesla", industry: "Automotive / AI" },
  { id: "linkedin", label: "LinkedIn", industry: "Professional Network" },
  { id: "stripe", label: "Stripe", industry: "Fintech" },
  { id: "palantir", label: "Palantir", industry: "Enterprise Software" },
];

const objectives = [
  { id: "growth", label: "Growth", color: "#22c55e" },
  { id: "retention", label: "Retention", color: "#3b82f6" },
  { id: "monetization", label: "Monetization", color: "#f97316" },
  { id: "marketplace", label: "Marketplace", color: "#a855f7" },
  { id: "trust", label: "Trust & Safety", color: "#ef4444" },
  { id: "expansion", label: "Expansion", color: "#eab308" },
];

const difficulties: { id: string; label: string; desc: string; time: string; minutes: number }[] = [
  { id: "beginner",     label: "Beginner",     desc: "Clear problem statement, 2–3 root causes",        time: "25 min", minutes: 25 },
  { id: "intermediate", label: "Intermediate", desc: "Ambiguous data, competing priorities",            time: "35 min", minutes: 35 },
  { id: "advanced",     label: "Advanced",     desc: "Conflicting stakeholders, structural tensions",   time: "50 min", minutes: 50 },
];

const previewScenarios: Record<string, Record<string, string>> = {
  spotify: {
    growth: "Spotify's MAU growth has slowed to 3% QoQ. Free tier users have plateaued. You must diagnose whether this is a market saturation, product, or channel problem — and propose a growth strategy that doesn't cannibalize Premium.",
    retention: "Spotify Premium churn has increased 18% among users aged 18–24. The cohort data shows they leave in months 3–5. Diagnose the root cause and design a retention intervention.",
    monetization: "Premium conversion has stalled at 28% for 3 consecutive quarters despite a 12% increase in free tier engagement. Something is broken in the value exchange.",
    marketplace: "Spotify's podcast monetization lags Apple Podcasts by 40% CPM. Creators are threatening to shift. What does Spotify need to fix structurally?",
    trust: "A major artist has publicly accused Spotify's algorithm of suppressing independent labels. Trust scores among creators are at an all-time low.",
    expansion: "Spotify is entering 7 new markets in Southeast Asia. The playbook from Latin America isn't translating. Define the market entry strategy.",
  },
  airbnb: {
    growth: "Airbnb Experiences GMV has plateaued at $400M annually despite host supply growing 32% YoY. Demand is not keeping up. Diagnose and propose.",
    retention: "Airbnb's host retention is declining — 28% of superhosts listed fewer nights last year vs. the year before. Why? What would you do?",
    monetization: "Airbnb's take rate has been flat at 14% for 4 years while competitors experiment with dynamic pricing. Propose a monetization evolution.",
    marketplace: "Supply concentration in Airbnb's top 12 markets means 60% of GMV comes from 8% of hosts. This is a marketplace health problem.",
    trust: "A series of viral incidents has led to a 22% drop in trust NPS among first-time guests. Policy alone hasn't worked.",
    expansion: "Airbnb wants to enter the corporate travel segment. The TAM is $150B but enterprise procurement is complex. What's the right entry strategy?",
  },
  uber: {
    growth: "Uber's ride growth in North America has flattened. Lyft is recovering market share in 3 key cities. What's Uber's offensive strategy?",
    retention: "Uber Black 90-day retention has dropped 18% YoY among high-value riders. This segment generates 34% of margin. Diagnose.",
    monetization: "Uber One membership has 5M subscribers but conversion from the eligible base is 12%. The value proposition isn't landing.",
    marketplace: "Driver utilization in suburban markets sits at 51% during peak hours, leading to surge pricing that is losing rider trust.",
    trust: "Uber's safety score among women riders has declined in 4 consecutive quarters despite increased safety features. What's broken?",
    expansion: "Uber Freight is growing 40% YoY but losing money on every load. How do you build a path to unit economics positive?",
  },
  tesla: {
    growth: "Tesla's volume growth has slowed to 8% YoY as EV competition intensifies. Margin is compressing. What's the growth thesis for the next 3 years?",
    retention: "Tesla's service NPS is the lowest in its history. Owners report an average 23-day wait for repairs. This is becoming a resale risk.",
    monetization: "Tesla's FSD subscription attachment rate is 19% despite being technically capable. The pricing and value framing aren't working.",
    marketplace: "Tesla Robotaxi fleet utilization sits at 34% against a 65% target. The supply and demand sides both need work.",
    trust: "Three Autopilot-related incidents have led to negative media coverage and a 14% drop in consumer confidence. How do you respond?",
    expansion: "Tesla is building a 4th Gigafactory. The site decision involves Germany, India, and Mexico. What framework drives the decision?",
  },
  linkedin: {
    growth: "LinkedIn's new member growth in professional segments has plateaued. Most new growth is coming from students, but engagement is low.",
    retention: "LinkedIn Premium retention is 61% at 12 months. Job seekers who don't land a role within 90 days churn at 78%. Fix the value loop.",
    monetization: "LinkedIn's Talent Solutions is losing share to Greenhouse and Lever in mid-market. The product hasn't evolved in 3 years.",
    marketplace: "Feed quality NPS has declined 12 points in 2 quarters. Content is shifting from professional insights to engagement-bait.",
    trust: "LinkedIn's algorithm has been accused of amplifying low-quality viral content over expert insights. How do you fix the feed without hurting engagement metrics?",
    expansion: "LinkedIn wants to expand its learning business to compete with Coursera. The enterprise segment is the primary target.",
  },
  stripe: {
    growth: "Stripe's new customer acquisition has slowed in the SMB segment. Competitors are undercutting on price. What's the defensive strategy?",
    retention: "Enterprise customers who process >$1B annually have a 94% retention rate. Customers under $10M have a 67% rate. Fix the gap.",
    monetization: "Stripe's financial products (Stripe Capital, Issuing) have low attachment among eligible merchants. The cross-sell isn't working.",
    marketplace: "Stripe's App Marketplace has 450 integrations but generates minimal revenue. How do you build a platform business on top of payments?",
    trust: "A major fraud incident has shaken confidence among enterprise prospects. Three RFPs were lost in Q3 citing security concerns.",
    expansion: "Stripe is entering Japan. The regulatory environment is complex and the local players (Square, PayPay) are entrenched.",
  },
  palantir: {
    growth: "Palantir's commercial growth has slowed to 18% YoY as AI competitors commoditize data platforms. What's the differentiated growth strategy?",
    retention: "Government contracts represent 54% of Palantir's revenue. Two major contracts are up for renewal with a new administration. What's the retention strategy?",
    monetization: "Palantir AIP has strong usage but weak pricing power. Customers are treating it as an add-on rather than a platform. Fix the monetization architecture.",
    marketplace: "Enterprise customers use 2 of 8 Palantir modules on average. Expansion revenue is far below potential.",
    trust: "Palantir's association with controversial government surveillance programs is damaging commercial sales in the EU. How do you manage this?",
    expansion: "Palantir is building a healthcare vertical. The data governance requirements are complex and the sales cycle is 18+ months.",
  },
};

export function SimulationSetup({ onNavigate }: SimulationSetupProps) {
  const { setSetup, setScenario, clearResponses } = useSimulation();

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  const isReady = selectedRole && selectedCompany && selectedObjective && selectedDifficulty;

  const previewText =
    selectedCompany && selectedObjective
      ? previewScenarios[selectedCompany]?.[selectedObjective]
      : null;

  const selectedRoleData = roles.find((r) => r.id === selectedRole);
  const selectedCompanyData = companies.find((c) => c.id === selectedCompany);
  const selectedObjectiveData = objectives.find((o) => o.id === selectedObjective);
  const selectedDifficultyData = difficulties.find((d) => d.id === selectedDifficulty);

  const handleGenerate = () => {
    if (!isReady) return;
    const roleLabel = selectedRoleData?.label ?? selectedRole!;
    const companyLabel = selectedCompanyData?.label ?? selectedCompany!;
    const objectiveLabel = selectedObjectiveData?.label ?? selectedObjective!;
    const difficultyLabel = selectedDifficultyData?.label ?? selectedDifficulty!;
    const minutes = selectedDifficultyData?.minutes ?? 35;

    clearResponses();

    setSetup({
      role: roleLabel,
      company: companyLabel,
      objective: objectiveLabel,
      difficulty: difficultyLabel,
  });
     
    setScenario({
    company: companyLabel,
    role: roleLabel,
    objective: objectiveLabel,
    difficulty: difficultyLabel,
    time: minutes,
    title: `${companyLabel} · ${objectiveLabel}`,
    description: previewText ?? "",
    context: { financials: [], metrics: [] },
    constraints: [],
    stakeholders: [],
    objectives: [],
  });

  onNavigate("simulation");
};


  return (
    <div style={{ background: "var(--background)", minHeight: "100vh", color: "var(--foreground)", fontFamily: "'Inter', sans-serif" }}>
      {/* Top bar */}
      <header
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate("landing")}
            className="flex items-center gap-1.5 transition-colors"
            style={{ color: "var(--muted-foreground)", fontSize: "13px" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
          >
            <ChevronLeft size={14} />
            Back
          </button>
          <div className="w-px h-4" style={{ background: "var(--border)" }} />
          <div className="flex items-center gap-2">
            <FlaskConical size={14} style={{ color: "var(--primary)" }} />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--foreground)" }}>New Simulation</span>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={!isReady}
          className="flex items-center gap-2 px-5 py-2 rounded-md transition-all"
          style={{
            background: isReady ? "var(--primary)" : "var(--secondary)",
            color: isReady ? "white" : "var(--muted-foreground)",
            fontSize: "13.5px",
            fontWeight: 500,
            cursor: isReady ? "pointer" : "not-allowed",
            opacity: isReady ? 1 : 0.6,
          }}
        >
          Generate Simulation
          <ArrowRight size={14} />
        </button>
      </header>

      <div className="flex h-[calc(100vh-57px)]">
        {/* Left Panel */}
        <div className="w-80 flex-shrink-0 overflow-y-auto border-r p-6 space-y-8" style={{ borderColor: "var(--border)" }}>

          {/* Role */}
          <div>
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
              Your Role
            </div>
            <div className="space-y-1.5">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRole(r.id)}
                  className="w-full text-left rounded-md px-3 py-2.5 border transition-all"
                  style={{
                    borderColor: selectedRole === r.id ? "var(--primary)" : "var(--border)",
                    background: selectedRole === r.id ? "rgba(59,130,246,0.08)" : "transparent",
                  }}
                >
                  <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--foreground)" }}>{r.label}</div>
                  <div style={{ fontSize: "11.5px", color: "var(--muted-foreground)", marginTop: "2px" }}>{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
              Company
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {companies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCompany(c.id)}
                  className="text-left rounded-md px-3 py-2.5 border transition-all"
                  style={{
                    borderColor: selectedCompany === c.id ? "var(--primary)" : "var(--border)",
                    background: selectedCompany === c.id ? "rgba(59,130,246,0.08)" : "transparent",
                  }}
                >
                  <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--foreground)" }}>{c.label}</div>
                  <div style={{ fontSize: "10.5px", color: "var(--muted-foreground)" }}>{c.industry}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Objective */}
          <div>
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
              Objective
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {objectives.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setSelectedObjective(o.id)}
                  className="text-left rounded-md px-3 py-2 border transition-all"
                  style={{
                    borderColor: selectedObjective === o.id ? o.color : "var(--border)",
                    background: selectedObjective === o.id ? `${o.color}12` : "transparent",
                  }}
                >
                  <div style={{ fontSize: "12.5px", fontWeight: 500, color: selectedObjective === o.id ? o.color : "var(--foreground)" }}>{o.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
              Difficulty
            </div>
            <div className="space-y-1.5">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDifficulty(d.id)}
                  className="w-full text-left rounded-md px-3 py-2.5 border transition-all flex items-center justify-between"
                  style={{
                    borderColor: selectedDifficulty === d.id ? "var(--primary)" : "var(--border)",
                    background: selectedDifficulty === d.id ? "rgba(59,130,246,0.08)" : "transparent",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--foreground)" }}>{d.label}</div>
                    <div style={{ fontSize: "11.5px", color: "var(--muted-foreground)" }}>{d.desc}</div>
                  </div>
                  <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)" }}>{d.time}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel – Preview */}
        <div className="flex-1 overflow-y-auto p-8">
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "20px" }}>
              Scenario Preview
            </div>

            {/* Selection Summary */}
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedRoleData && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border" style={{ borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", fontSize: "12px", color: "#93c5fd" }}>
                  {selectedRoleData.label}
                  <button onClick={() => setSelectedRole(null)}><X size={11} /></button>
                </div>
              )}
              {selectedCompanyData && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border" style={{ borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", fontSize: "12px", color: "#93c5fd" }}>
                  {selectedCompanyData.label}
                  <button onClick={() => setSelectedCompany(null)}><X size={11} /></button>
                </div>
              )}
              {selectedObjectiveData && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border" style={{ borderColor: `${selectedObjectiveData.color}40`, background: `${selectedObjectiveData.color}12`, fontSize: "12px", color: selectedObjectiveData.color }}>
                  {selectedObjectiveData.label}
                  <button onClick={() => setSelectedObjective(null)}><X size={11} /></button>
                </div>
              )}
              {selectedDifficultyData && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--border)", fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
                  {selectedDifficultyData.label} · {selectedDifficultyData.time}
                  <button onClick={() => setSelectedDifficulty(null)}><X size={11} /></button>
                </div>
              )}
            </div>

            {previewText ? (
              <div>
                <div className="rounded-lg border p-6 mb-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--foreground)" }}>
                        {selectedCompanyData?.label}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>
                        {selectedRoleData?.label} · {selectedObjectiveData?.label}
                      </div>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded border text-xs"
                      style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {selectedDifficultyData?.label}
                    </span>
                  </div>
                  <div className="w-full h-px mb-4" style={{ background: "var(--border)" }} />
                  <p style={{ fontSize: "14px", lineHeight: "1.7", color: "var(--muted-foreground)" }}>{previewText}</p>
                </div>

                <div className="rounded-lg border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
                  <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "14px" }}>
                    Evaluation Criteria
                  </div>
                  <div className="space-y-2.5">
                    {["Problem Framing", "Root Cause Diagnosis", "Prioritization Logic", "Metric Definition", "Tradeoff Analysis", "Strategic Thinking"].map((c, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary)" }} />
                        <span style={{ fontSize: "13px", color: "var(--foreground)" }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="rounded-lg border flex flex-col items-center justify-center py-24 text-center"
                style={{ borderColor: "var(--border)", borderStyle: "dashed", background: "transparent" }}
              >
                <div style={{ fontSize: "14px", color: "var(--muted-foreground)", marginBottom: "8px" }}>Select a company and objective</div>
                <div style={{ fontSize: "12.5px", color: "var(--muted-foreground)", opacity: 0.6 }}>Your scenario will appear here as you configure</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
