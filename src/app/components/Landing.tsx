import { useState, useEffect } from "react";
import { ArrowRight, FlaskConical, ChevronRight, ChevronDown } from "lucide-react";

interface LandingProps {
  onNavigate: (page: string) => void;
}

const scenarios = [
  {
    company: "Spotify",
    role: "Head of Product",
    problem: "Premium conversion has stalled at 28% for 3 consecutive quarters despite free tier engagement rising 12%.",
    area: "Monetization",
    difficulty: "Advanced",
    time: "50 min",
    color: "#22c55e",
  },
  {
    company: "Airbnb",
    role: "GM, Experiences",
    problem: "Experiences GMV has plateaued at $400M despite host supply growing 32% YoY. Demand isn't following.",
    area: "Growth",
    difficulty: "Intermediate",
    time: "35 min",
    color: "#f97316",
  },
  {
    company: "Uber",
    role: "Strategy Lead",
    problem: "Uber Black 90-day retention dropped 18% YoY. This segment generates 34% of Rides margin.",
    area: "Retention",
    difficulty: "Advanced",
    time: "50 min",
    color: "#3b82f6",
  },
  {
    company: "Tesla",
    role: "Product Manager",
    problem: "Robotaxi fleet utilization sits at 34% against a 65% target. Both supply and demand need work.",
    area: "Marketplace",
    difficulty: "Advanced",
    time: "50 min",
    color: "#ef4444",
  },
  {
    company: "Stripe",
    role: "Strategy Lead",
    problem: "Stripe Capital and Issuing have 8% attach rate among eligible merchants. The cross-sell isn't working.",
    area: "Monetization",
    difficulty: "Intermediate",
    time: "35 min",
    color: "#a855f7",
  },
  {
    company: "Duolingo",
    role: "Product Manager",
    problem: "D30 retention drops to 41% after a streak break. The product has no retention hook beyond the streak itself.",
    area: "Retention",
    difficulty: "Beginner",
    time: "25 min",
    color: "#eab308",
  },
];

const dimensions = [
  { label: "Strategic Thinking", desc: "See second-order effects and systemic consequences.", weight: "20%" },
  { label: "Problem Framing", desc: "Define what's actually broken before jumping to solutions.", weight: "18%" },
  { label: "Root Cause Analysis", desc: "Find the structural driver, not the surface symptom.", weight: "16%" },
  { label: "Prioritization", desc: "Rank interventions with limited resources and real tradeoffs.", weight: "14%" },
  { label: "Metrics", desc: "Define leading indicators that move before lagging ones do.", weight: "12%" },
  { label: "Tradeoffs", desc: "Articulate what you're not doing and why that's the right call.", weight: "12%" },
  { label: "Communication", desc: "Synthesize complexity into a clear, defensible point of view.", weight: "8%" },
];

const roles = [
  { label: "Product Manager", desc: "Execution-focused. Stakeholder-heavy." },
  { label: "Head of Product", desc: "Strategy meets roadmap ownership." },
  { label: "General Manager", desc: "P&L accountability across functions." },
  { label: "Founder", desc: "Vision, capital, and survival decisions." },
  { label: "Strategy Lead", desc: "Portfolio tradeoffs without authority." },
];

const whatIsBelow = [
  { label: "How It Works", anchor: "how-it-works" },
  { label: "Scenario Library", anchor: "scenarios" },
  { label: "AI Evaluation", anchor: "evaluation" },
  { label: "Roles", anchor: "roles" },
  { label: "Philosophy", anchor: "philosophy" },
];

export function Landing({ onNavigate }: LandingProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (anchor: string) => {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b transition-all"
        style={{ borderColor: scrolled ? "var(--border)" : "transparent", background: scrolled ? "rgba(9,9,11,0.95)" : "transparent", backdropFilter: "blur(16px)" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: "var(--primary)" }}>
            <FlaskConical size={14} className="text-white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em" }}>StrategyLab</span>
        </div>

        

        <button
          onClick={() => onNavigate("setup")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-md transition-opacity hover:opacity-90"
          style={{ background: "var(--primary)", color: "white", fontSize: "13.5px", fontWeight: 500 }}
        >
          Start Simulation
          <ArrowRight size={13} />
        </button>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-8 pt-28 pb-20 md:pt-36 md:pb-24">
        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(59,130,246,0.14) 0%, transparent 70%)" }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-10"
            style={{ borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.07)", fontSize: "12px", color: "#93c5fd", fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#60a5fa" }} />
            15 companies · 6 objectives · 3 difficulty levels
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: "1.04",
              color: "var(--foreground)",
              marginBottom: "28px",
            }}
          >
            Practice decisions.
            <br />
            <span style={{ color: "var(--muted-foreground)" }}>Not frameworks.</span>
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.75",
              color: "var(--muted-foreground)",
              maxWidth: "560px",
              margin: "0 auto 40px",
            }}
          >
            Real business scenarios at real companies. You diagnose, prioritize, and defend a strategy. AI evaluates the quality of your thinking across 7 dimensions.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-3 flex-wrap mb-20">
            <button
              onClick={() => onNavigate("setup")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-md transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", color: "white", fontSize: "15px", fontWeight: 500 }}
            >
              Start a Simulation
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => onNavigate("simulation")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-md border transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontSize: "15px", background: "transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.18)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
              }}
            >
              Preview a scenario
            </button>
          </div>

          {/* What's below strip */}
          <div
            className="flex items-center justify-center gap-0 rounded-xl border overflow-hidden mx-auto"
            style={{ borderColor: "var(--border)", background: "var(--card)", maxWidth: "680px" }}
          >
            {whatIsBelow.map((item, i) => (
              <button
                key={i}
                onClick={() => scrollTo(item.anchor)}
                className="flex-1 flex flex-col items-center gap-1.5 py-4 transition-colors border-r last:border-r-0"
                style={{ borderColor: "var(--border)", background: "transparent", cursor: "pointer" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <span style={{ fontSize: "11.5px", color: "var(--foreground)", fontWeight: 500 }}>{item.label}</span>
                <ChevronDown size={11} style={{ color: "var(--muted-foreground)" }} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t px-8 py-24" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
              How It Works
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em" }}>Four steps. No shortcuts.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--border)" }}>
            {[
              {
                n: "01",
                title: "Pick your role and company",
                desc: "Choose from 5 roles (PM to Founder) and 15 companies across tech, marketplace, fintech, and consumer. Your role determines what accountability looks like in the scenario.",
              },
              {
                n: "02",
                title: "Read the scenario",
                desc: "A realistic business situation with real financials, key metrics, constraints, and stakeholders. Not a case study summary — a situation you have to navigate.",
              },
              {
                n: "03",
                title: "Write your strategy",
                desc: "Six sections: Diagnosis, Root Causes, Recommendations, Metrics, Tradeoffs, Risks. No multiple choice. No hints. You write from scratch under a timer.",
              },
              {
                n: "04",
                title: "Receive AI evaluation",
                desc: "Scored across 7 dimensions with specific feedback on what you got right, what you missed, and how an expert would approach it differently.",
              },
            ].map((step, i) => (
              <div key={i} className="p-8" style={{ background: "var(--background)" }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--primary)", marginBottom: "16px", letterSpacing: "0.05em" }}>
                  {step.n}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 600, color: "var(--foreground)", marginBottom: "10px", letterSpacing: "-0.01em" }}>
                  {step.title}
                </div>
                <div style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.65" }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenario Library */}
      <section id="scenarios" className="px-8 py-24 border-t" style={{ borderColor: "var(--border)", background: "rgba(17,17,22,0.6)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
                Simulation Library
              </div>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em" }}>Real companies. Real problems.</h2>
            </div>
            <button
              onClick={() => onNavigate("setup")}
              className="hidden md:flex items-center gap-1.5"
              style={{ fontSize: "13px", color: "var(--muted-foreground)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
            >
              Browse all <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenarios.map((s, i) => (
              <div
                key={i}
                className="rounded-lg border p-5 cursor-pointer transition-all duration-200"
                style={{
                  borderColor: hoveredCard === i ? "rgba(255,255,255,0.12)" : "var(--border)",
                  background: hoveredCard === i ? "rgba(255,255,255,0.03)" : "var(--card)",
                  transform: hoveredCard === i ? "translateY(-2px)" : "translateY(0)",
                }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => onNavigate("setup")}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.02em" }}>{s.company}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "3px" }}>{s.role}</div>
                  </div>
                  <span style={{ background: `${s.color}15`, color: s.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", padding: "3px 8px", borderRadius: "4px", whiteSpace: "nowrap" }}>
                    {s.area}
                  </span>
                </div>
                <p style={{ fontSize: "13px", color: "var(--muted-foreground)", lineHeight: "1.6", marginBottom: "20px" }}>
                  {s.problem}
                </p>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", border: "1px solid var(--border)", padding: "2px 8px", borderRadius: "4px" }}>
                    {s.difficulty}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
                    {s.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evaluation */}
      <section id="evaluation" className="px-8 py-24 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
              AI Evaluation
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", maxWidth: "480px" }}>
              Scored across 7 dimensions. Not just a number.
            </h2>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }}>
            {dimensions.map((d, i) => (
              <div key={i} className="flex items-start gap-8 py-5 border-b" style={{ borderColor: "var(--border)" }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--primary)", minWidth: "40px", paddingTop: "2px" }}>
                  {d.weight}
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--foreground)", marginBottom: "4px" }}>{d.label}</div>
                  <div style={{ fontSize: "13px", color: "var(--muted-foreground)", lineHeight: "1.5" }}>{d.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="px-8 py-24 border-t" style={{ borderColor: "var(--border)", background: "rgba(17,17,22,0.6)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
              Roles
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
              Your role shapes the scenario.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {roles.map((r, i) => (
              <div
                key={i}
                className="rounded-lg border p-5 cursor-pointer transition-all duration-200"
                style={{ borderColor: "var(--border)", background: "var(--card)" }}
                onClick={() => onNavigate("setup")}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLDivElement).style.background = "var(--card)";
                }}
              >
                <div style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--foreground)", marginBottom: "8px" }}>{r.label}</div>
                <div style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.55" }}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="px-8 py-24 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>
                Philosophy
              </div>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "20px" }}>
                Not a quiz. Not a course.
              </h2>
              <p style={{ fontSize: "15px", color: "var(--muted-foreground)", lineHeight: "1.75" }}>
                Most PM prep tools test whether you've memorized frameworks. StrategyLab tests whether you can think. There are no correct answers — only stronger and weaker reasoning. The AI evaluation tells you which yours was, and why.
              </p>
            </div>

            <div className="pt-2">
              {[
                { no: "Multiple choice", yes: "Open-ended written response" },
                { no: "Framework templates", yes: "Blank page, real constraints" },
                { no: "Gamification", yes: "Timer, pressure, tradeoffs" },
                { no: "Generic feedback", yes: "7-dimension scoring with blind spots" },
                { no: "Case study summaries", yes: "Real company data, real stakeholders" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <span style={{ fontSize: "13px", color: "var(--muted-foreground)", textDecoration: "line-through", minWidth: "180px" }}>
                    {item.no}
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--foreground)" }}>→ {item.yes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-28 border-t" style={{ borderColor: "var(--border)", background: "rgba(17,17,22,0.6)" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: "1.1",
              marginBottom: "20px",
            }}
          >
            Pick a company.
            <br />
            <span style={{ color: "var(--muted-foreground)" }}>See how you think.</span>
          </h2>
          <p style={{ fontSize: "15px", color: "var(--muted-foreground)", marginBottom: "36px", lineHeight: "1.65" }}>
            15 companies. 90 scenario combinations. Start with any one.
          </p>
          <button
            onClick={() => onNavigate("setup")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-md transition-opacity hover:opacity-90"
            style={{ background: "var(--primary)", color: "white", fontSize: "15px", fontWeight: 500 }}
          >
            Start a Simulation
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-8 py-8" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "var(--primary)" }}>
              <FlaskConical size={10} className="text-white" />
            </div>
            <span style={{ fontSize: "13px", fontWeight: 600 }}>StrategyLab</span>
          </div>
          <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>
            Built for PMs, strategists, founders, and operators.
          </div>
          <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>© 2025 StrategyLab</div>
        </div>
      </footer>
    </div>
  );
}