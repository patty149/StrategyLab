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

const companies: { id: string; label: string; industry: string }[] = [
  { id: "spotify",  label: "Spotify",  industry: "Music / Audio" },
  { id: "netflix",  label: "Netflix",  industry: "Streaming" },
  { id: "airbnb",   label: "Airbnb",   industry: "Marketplace" },
  { id: "uber",     label: "Uber",     industry: "Mobility" },
  { id: "doordash", label: "DoorDash", industry: "Food Delivery" },
  { id: "google",   label: "Google",   industry: "Search / Ads" },
  { id: "meta",     label: "Meta",     industry: "Social Media" },
  { id: "amazon",   label: "Amazon",   industry: "E-Commerce / Cloud" },
  { id: "linkedin", label: "LinkedIn", industry: "Professional Network" },
  { id: "stripe",   label: "Stripe",   industry: "Fintech" },
  { id: "shopify",  label: "Shopify",  industry: "E-Commerce SaaS" },
  { id: "figma",    label: "Figma",    industry: "Design Tools" },
  { id: "notion",   label: "Notion",   industry: "Productivity" },
  { id: "duolingo", label: "Duolingo", industry: "EdTech" },
  { id: "tesla",    label: "Tesla",    industry: "Automotive / AI" },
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
  netflix: {
    growth: "Netflix's subscriber growth has slowed post-password sharing crackdown. The one-time lift is exhausted. What's the next growth vector?",
    retention: "Monthly churn spiked 4.1% after the latest price increase. Content spend is locked for 18 months. Fix the retention problem within current constraints.",
    monetization: "Ad tier CPM is 36% below target. Gaming generates $0 revenue. The monetization architecture needs a rethink.",
    marketplace: "Netflix has no creator marketplace. Content hit rate is 12%. How do you fix the supply side without opening to UGC?",
    trust: "Four brand safety incidents in 12 months have caused 8 advertiser pullbacks on the ad tier. Define the trust strategy.",
    expansion: "Netflix India has 9M subscribers despite $400M in local content investment. Hotstar has 54% market share. What's the play?",
  },
  doordash: {
    growth: "US market share is near ceiling at 67%. International CAC is 2.8x domestic. Identify the next growth vector.",
    retention: "DashPass 12-month retention is 62% and declining. 38% of non-members churn quarterly. Fix the membership value loop.",
    monetization: "Blended take rate has been flat for 2 years. Ads attach rate is 28%. Identify the highest-leverage monetization lever.",
    marketplace: "Ghost kitchen listings are up 80% YoY with 3.2x the complaint rate of real restaurants. Fix the marketplace quality problem.",
    trust: "Dasher injury rate is 2x the industry average. Regulatory fines are growing. Define the trust strategy across all stakeholders.",
    expansion: "DoorDash has 18% market share in Japan vs Uber Eats at 61%. The US playbook isn't working. What's the Japan strategy?",
  },
  google: {
    growth: "Search query growth is 2% YoY. AI Overviews reduce click-through. LLM competitors are taking query share. What's the growth thesis?",
    retention: "Google Workspace SMB churn is 18% annually — 4 points above last year. Microsoft 365 + Copilot is the primary destination. Fix it.",
    monetization: "80% of revenue comes from Search ads. AI transition is compressing CTR. Propose a monetization strategy for the next 3 years.",
    marketplace: "Play Store take rate is under antitrust pressure. Developer NPS is 38. Define the marketplace strategy under regulatory constraint.",
    trust: "Antitrust findings in the US and EU are constraining product decisions. Publisher traffic is declining due to AI Overviews. Manage the trust deficit.",
    expansion: "India search share is 97% but Cloud share is 28% and CCI is actively investigating. Define the India strategy across both businesses.",
  },
  meta: {
    growth: "18-24 Facebook engagement is flat. Reality Labs loses $16B/year. Reels is growing but Threads has stalled. What's the 3-year growth vector?",
    retention: "18-24 feed time spent is down 12% YoY. Reels completion rate is 41%. TikTok is winning this demographic. Fix the retention problem.",
    monetization: "WhatsApp has 2B+ users and $2B revenue. Messenger has 600M users and $0 revenue. Define the messaging monetization strategy.",
    marketplace: "Facebook Marketplace has $40B+ GMV and $0 direct revenue. Define the monetization model without triggering a seller exodus.",
    trust: "Meta's public trust score is 38/100. Teen safety issues are regulatory lightning rods. Advertiser brand safety is declining. What's the strategy?",
    expansion: "India has 400M DAU and $10 ARPU vs $41 globally. WhatsApp Pay has 4% adoption vs PhonePe and GPay. Define the India monetization path.",
  },
  amazon: {
    growth: "Prime member growth is flat. AWS faces Azure competition on AI workloads. Healthcare and grocery haven't scaled. What's the next growth phase?",
    retention: "Prime churn spiked after the price increase to $139. 12M members have lapsed. Identify the retention strategy without another price cut.",
    monetization: "Advertising is the highest-margin segment at $47B. Seller take rate is 34% and near ceiling. What's the monetization architecture for the next 2 years?",
    marketplace: "Counterfeits and Buy Box favoritism are under FTC scrutiny. Seller dispute resolution takes 18 days. Fix the marketplace governance.",
    trust: "Warehouse injury rate is 2x industry average. Brand trust score has dropped 9 points in 3 years. Define the trust strategy across labor and consumers.",
    expansion: "Amazon India has 26% market share despite $6.5B invested. Flipkart has 48%. FDI rules restrict direct inventory. What's the path forward?",
  },
  shopify: {
    growth: "Year 1 merchant churn is 38%. GMV per merchant is growing only 3% YoY. Enterprise Plus is accelerating but SMB is the leaky bucket.",
    retention: "39% of new merchants never make their first sale. 30-day activation rate is 44%. Fix the onboarding and retention problem at SMB scale.",
    monetization: "Merchant Solutions is 75% of revenue and growing 30% YoY. Shopify Payments isn't available in most SEA and LatAm markets. What's next?",
    marketplace: "8,000+ apps with mixed quality. Take rate dropped from 30% to 20%. Top apps have leverage. Define the ecosystem strategy.",
    trust: "Brand impersonation stores are up 34% YoY. Consumer trust in Shopify stores is declining. Chargeback costs are rising. Fix the platform trust problem.",
    expansion: "International is 28% of revenue but cross-border payment success is only 81%. Local payment methods are a gap in SEA and LatAm. Define the strategy.",
  },
  figma: {
    growth: "Adobe acquisition was blocked. Dev Mode is new with 18% attach rate. Enterprise is growing 60% YoY. What's the independent growth path?",
    retention: "NRR is 140%+ and enterprise churn is 4%. Framer is winning motion design segments. AI tools are threatening early-stage design. What's at risk?",
    monetization: "Enterprise ARPU is flat. Dev Mode attach is 18%. FigJam attach is 28%. Plugin marketplace generates $0. Define the monetization expansion.",
    marketplace: "20M+ plugin installs. $0 marketplace revenue. 4,000+ developers with no monetization path. Build the marketplace business.",
    trust: "EU data residency is blocking 12% of enterprise deals. Plugin security incidents are creating concern. Define the enterprise trust strategy.",
    expansion: "APAC is 12% of ARR but growing 48% YoY. Japan enterprise win rate is 34%. PLG motion doesn't translate to Japan procurement. Fix the GTM.",
  },
  notion: {
    growth: "Solo user churn is 28% annually. Enterprise is growing 60% YoY. Notion AI attach rate is 18%. What's the primary growth lever?",
    retention: "Solo users who don't use databases churn within 3 months. Weekly active rate for solo users is 44%. Fix the activation and retention problem.",
    monetization: "AI add-on is $8/mo with 18% attach. Microsoft Copilot bundles AI at $30/mo all-in. The pricing architecture is creating friction.",
    marketplace: "5M+ template downloads. $0 creator revenue. 80+ integrations but most are read-only. Build the Notion marketplace strategy.",
    trust: "EU data residency blocks 12% of enterprise deals. Notion AI uses OpenAI which raises enterprise data concerns. Define the trust strategy.",
    expansion: "Japan has 500K users and 80% YoY growth but only 8 enterprise deals closed. PLG works for individuals but not enterprise procurement. Fix it.",
  },
  duolingo: {
    growth: "DAU is up 62% YoY but Duolingo Max attach is 4%. Math and Music apps have small user bases. What's the growth strategy beyond language?",
    retention: "D30 retention drops to 41% after a streak break. Super churn accelerates after language milestones. Build retention beyond the streak mechanic.",
    monetization: "Super conversion is flat at 8% despite 62% DAU growth. Max is $29.99/mo with 4% attach. The monetization architecture isn't converting.",
    marketplace: "500K teachers use Duolingo for Schools for free. No creator marketplace exists. italki owns the tutor marketplace. Define Duolingo's play.",
    trust: "Duolingo English Test has an estimated 3-5% cheating rate. Universities are questioning DET validity. Define the test integrity strategy.",
    expansion: "India has 3.2M DAU growing 88% YoY but 2% Super conversion vs 8% globally. BYJU's has deeper local credibility. Define the India strategy.",
  },
};

const [attemptedScenarios, setAttemptedScenarios] = useState<string[]>(() => {
  try {
    return JSON.parse(localStorage.getItem("strategylab_attempted") ?? "[]");
  } catch { return []; }
});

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
     
    const scenarioContext = getScenarioContext(companyLabel, objectiveLabel);

    setScenario({
      company: companyLabel,
      role: roleLabel,
      objective: objectiveLabel,
      difficulty: difficultyLabel,
      time: minutes,
      title: `${companyLabel} · ${objectiveLabel}`,
      description: previewText ?? "",
      context: scenarioContext.context,
      constraints: scenarioContext.constraints,
      stakeholders: scenarioContext.stakeholders,
      objectives: scenarioContext.objectives,
});
  const key = `${selectedCompany}-${selectedObjective}`;
if (!attemptedScenarios.includes(key)) {
  const updated = [...attemptedScenarios, key];
  setAttemptedScenarios(updated);
  localStorage.setItem("strategylab_attempted", JSON.stringify(updated));
}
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
{selectedObjective && attemptedScenarios.includes(`${c.id}-${selectedObjective}`) && (
  <div style={{ fontSize: "9px", color: "#22c55e", fontFamily: "'JetBrains Mono', monospace", marginTop: "2px", letterSpacing: "0.05em" }}>
    ATTEMPTED
  </div>
)}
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
