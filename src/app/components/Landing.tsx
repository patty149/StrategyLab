import { useState } from "react";
import { ArrowRight, Play, ChevronRight, FlaskConical, Zap, Target, BarChart3, GitBranch, Brain } from "lucide-react";

interface LandingProps {
  onNavigate: (page: string) => void;
}

const scenarios = [
  {
    company: "Spotify",
    role: "Head of Product",
    problem: "Premium conversion has stalled at 28% for 3 consecutive quarters.",
    area: "Monetization",
    difficulty: "Advanced",
    time: "40 min",
    color: "#22c55e",
  },
  {
    company: "Airbnb",
    role: "GM, Experiences",
    problem: "Experiences GMV growth has plateaued despite host supply increasing.",
    area: "Growth",
    difficulty: "Intermediate",
    time: "35 min",
    color: "#f97316",
  },
  {
    company: "Uber",
    role: "Strategy Lead",
    problem: "Uber Black 90-day retention has dropped 18% YoY among high-value riders.",
    area: "Retention",
    difficulty: "Advanced",
    time: "45 min",
    color: "#3b82f6",
  },
  {
    company: "Tesla",
    role: "Product Manager",
    problem: "Robotaxi fleet utilization sits at 34% — well below the 65% target.",
    area: "Marketplace",
    difficulty: "Advanced",
    time: "50 min",
    color: "#ef4444",
  },
  {
    company: "LinkedIn",
    role: "Head of Product",
    problem: "Feed quality NPS has declined 12 points in 2 quarters.",
    area: "Engagement",
    difficulty: "Intermediate",
    time: "35 min",
    color: "#a855f7",
  },
  {
    company: "Palantir",
    role: "Founder",
    problem: "Enterprise ACV expansion is stuck — customers use 2 of 8 modules.",
    area: "Expansion",
    difficulty: "Advanced",
    time: "55 min",
    color: "#eab308",
  },
];

const steps = [
  { n: "01", title: "Choose Your Role", desc: "PM, Head of Product, GM, Strategy Lead, or Founder — each brings different constraints and accountability." },
  { n: "02", title: "Receive the Scenario", desc: "A realistic business situation at a real company with real data, stakeholders, and competing priorities." },
  { n: "03", title: "Submit Your Strategy", desc: "Diagnose root causes, prioritize actions, define metrics, and articulate tradeoffs — no multiple choice." },
  { n: "04", title: "AI Evaluation", desc: "Receive personalized feedback on your strategic thinking, what you missed, and how experts approach it differently." },
  { n: "05", title: "Improve", desc: "Track your decision-making patterns across simulations and build the intuition that compounds over time." },
];

const testimonials = [
  {
    quote: "I used StrategyLab for 6 weeks before my VP Product interviews. The feedback on tradeoffs was more useful than any PM book I've read.",
    name: "Sarah Chen",
    title: "Senior PM → Director of Product, Figma",
    initials: "SC",
    color: "#3b82f6",
  },
  {
    quote: "The Spotify scenario forced me to confront a blind spot in how I was thinking about conversion. I missed two structural drivers completely.",
    name: "Marcus Webb",
    title: "Strategy Consultant, McKinsey",
    initials: "MW",
    color: "#22c55e",
  },
  {
    quote: "Finally a tool that treats you like a professional. No streaks, no points — just hard scenarios and honest feedback.",
    name: "Priya Nair",
    title: "Founder, Series A SaaS startup",
    initials: "PN",
    color: "#a855f7",
  },
];

const metrics = [
  { value: "2,400+", label: "Simulations completed" },
  { value: "47", label: "Companies modeled" },
  { value: "8", label: "Strategic decision areas" },
];

export function Landing({ onNavigate }: LandingProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* Top Nav */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b"
        style={{ borderColor: "var(--border)", background: "rgba(9,9,11,0.85)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: "var(--primary)" }}>
            <FlaskConical size={14} className="text-white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em" }}>StrategyLab</span>
        </div>
        <nav className="hidden md:flex items-center gap-7">
          {["Simulations", "How It Works", "Pricing", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              style={{ fontSize: "13.5px", color: "var(--muted-foreground)", fontWeight: 400, textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("dashboard")}
            style={{ fontSize: "13.5px", color: "var(--muted-foreground)", fontWeight: 400 }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
          >
            Sign in
          </button>
          <button
            onClick={() => onNavigate("setup")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md transition-opacity hover:opacity-90"
            style={{ background: "var(--primary)", color: "white", fontSize: "13.5px", fontWeight: 500 }}
          >
            Start Simulation
            <ArrowRight size={13} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-8 pt-24 pb-20 md:pt-32 md:pb-28">
        {/* Grid background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%)" }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-8"
            style={{ borderColor: "rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", fontSize: "12px", color: "#93c5fd", fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            AI-Powered Strategic Decision Training
          </div>

          <h1
            className="mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: "1.05", color: "var(--foreground)" }}
          >
            Train Strategic Thinking.{" "}
            <span style={{ color: "var(--muted-foreground)" }}>Not Framework Memorization.</span>
          </h1>

          <p
            className="max-w-2xl mx-auto mb-10"
            style={{ fontSize: "1.125rem", lineHeight: "1.7", color: "var(--muted-foreground)", fontWeight: 400 }}
          >
            Practice realistic business decisions through AI-powered simulations used by aspiring PMs, consultants, founders, MBA students, and operators.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => onNavigate("setup")}
              className="flex items-center gap-2 px-6 py-3 rounded-md transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", color: "white", fontSize: "14.5px", fontWeight: 500 }}
            >
              Start Simulation
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => onNavigate("simulation")}
              className="flex items-center gap-2 px-6 py-3 rounded-md border transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontSize: "14.5px", fontWeight: 400, background: "transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.2)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
              }}
            >
              <Play size={14} />
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-4xl mx-auto px-8 py-10 grid grid-cols-3 gap-8">
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <div
                style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)", fontFamily: "'JetBrains Mono', monospace" }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: "13px", color: "var(--muted-foreground)", marginTop: "4px" }}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="px-8 py-20 max-w-5xl mx-auto">
        <div className="mb-14">
          <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Process
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)" }}>How It Works</h2>
        </div>
        <div className="space-y-0">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex gap-8 py-7 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--primary)", fontWeight: 500, minWidth: "28px", paddingTop: "3px" }}>
                {step.n}
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--foreground)", marginBottom: "6px" }}>{step.title}</div>
                <div style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.6" }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Example Scenarios */}
      <section className="px-8 py-20 border-t" style={{ borderColor: "var(--border)", background: "rgba(17,17,22,0.5)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Simulation Library
            </div>
            <div className="flex items-end justify-between">
              <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)" }}>Real Companies. Real Problems.</h2>
              <button
                onClick={() => onNavigate("library")}
                className="hidden md:flex items-center gap-1.5"
                style={{ fontSize: "13px", color: "var(--muted-foreground)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
              >
                View all simulations <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenarios.map((s, i) => (
              <div
                key={i}
                className="rounded-lg border p-5 cursor-pointer transition-all duration-200"
                style={{
                  borderColor: hoveredCard === i ? "rgba(255,255,255,0.15)" : "var(--border)",
                  background: hoveredCard === i ? "rgba(255,255,255,0.03)" : "var(--card)",
                  transform: hoveredCard === i ? "translateY(-2px)" : "translateY(0)",
                }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => onNavigate("simulation")}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.02em" }}>{s.company}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>{s.role}</div>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded text-xs"
                    style={{ background: `${s.color}18`, color: s.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                  >
                    {s.area}
                  </span>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--muted-foreground)", lineHeight: "1.5", marginBottom: "16px" }}>{s.problem}</p>
                <div className="flex items-center justify-between">
                  <span
                    className="px-2 py-0.5 rounded border text-xs"
                    style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                  >
                    {s.difficulty}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>{s.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Train */}
      <section className="px-8 py-20 max-w-5xl mx-auto">
        <div className="mb-14">
          <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Curriculum
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)" }}>What You Actually Learn</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: Target, label: "Prioritization", desc: "Rank competing initiatives with limited resources and incomplete data", color: "#3b82f6" },
            { icon: Brain, label: "Diagnosis", desc: "Identify root causes beneath surface-level metrics and symptoms", color: "#a855f7" },
            { icon: GitBranch, label: "Tradeoffs", desc: "Navigate structural tensions where every choice has real costs", color: "#f97316" },
            { icon: BarChart3, label: "Metrics", desc: "Define leading and lagging indicators that actually reflect business health", color: "#22c55e" },
            { icon: Zap, label: "Business Judgment", desc: "Make high-conviction decisions under uncertainty with imperfect information", color: "#eab308" },
            { icon: Brain, label: "Strategic Thinking", desc: "See second-order consequences and systemic effects others miss", color: "#ef4444" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
                <div className="w-9 h-9 rounded-md flex items-center justify-center mb-4" style={{ background: `${item.color}18` }}>
                  <Icon size={17} style={{ color: item.color }} />
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--foreground)", marginBottom: "6px" }}>{item.label}</div>
                <div style={{ fontSize: "13px", color: "var(--muted-foreground)", lineHeight: "1.5" }}>{item.desc}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-8 py-20 border-t" style={{ borderColor: "var(--border)", background: "rgba(17,17,22,0.5)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Testimonials
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)" }}>Used by Serious Practitioners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-lg border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
                <p style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.65", marginBottom: "20px" }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ background: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--foreground)" }}>{t.name}</div>
                    <div style={{ fontSize: "11.5px", color: "var(--muted-foreground)" }}>{t.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-24 max-w-3xl mx-auto text-center">
        <h2 style={{ fontSize: "2.5rem", fontWeight: 800, letterSpacing: "-0.04em", color: "var(--foreground)", marginBottom: "16px", lineHeight: "1.1" }}>
          Start training for real decisions.
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--muted-foreground)", marginBottom: "32px", lineHeight: "1.6" }}>
          No quiz mechanics. No gamification. Just rigorous simulations and honest feedback.
        </p>
        <button
          onClick={() => onNavigate("setup")}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md transition-opacity hover:opacity-90"
          style={{ background: "var(--primary)", color: "white", fontSize: "15px", fontWeight: 500 }}
        >
          Start Your First Simulation
          <ArrowRight size={15} />
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t px-8 py-8" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "var(--primary)" }}>
              <FlaskConical size={10} className="text-white" />
            </div>
            <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--foreground)" }}>StrategyLab</span>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Docs", "Blog"].map((item) => (
              <a key={item} href="#" style={{ fontSize: "12px", color: "var(--muted-foreground)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
              >
                {item}
              </a>
            ))}
          </div>
          <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>© 2025 StrategyLab</div>
        </div>
      </footer>
    </div>
  );
}
