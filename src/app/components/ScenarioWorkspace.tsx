import { useState, useEffect } from "react";
import { Clock, Save, Send, ChevronDown, ChevronUp, AlertTriangle, Users, Target, FlaskConical } from "lucide-react";
import { useSimulation } from "../../context/SimulationContext";
import type { SectionId } from "../../types/evaluation";
import { getSampleResponse, hasSampleResponses } from "../../data/sampleResponses";
import { ChevronLeft } from "lucide-react";

interface ScenarioWorkspaceProps {
  onNavigate: (page: string) => void;
}

const AUTOSAVE_KEY = "strategylab_draft";

const sections: { id: SectionId; label: string; placeholder: string; color: string }[] = [
  { id: "diagnosis", label: "Diagnosis", placeholder: "What is the core problem? How do you frame it? What does the data tell you — and what gaps does it leave? Don't just restate the brief. Diagnose.", color: "#3b82f6" },
  { id: "root-causes", label: "Root Causes", placeholder: "What are the 2–3 most likely structural drivers behind the stall? Be specific. Use the metrics. Avoid generic answers like 'product-market fit issues'.", color: "#a855f7" },
  { id: "recommendations", label: "Recommendations", placeholder: "What would you do? Prioritize. Explain why each action is the right bet at this moment. Show your logic, not just the answer.", color: "#22c55e" },
  { id: "metrics", label: "Metrics", placeholder: "What metrics would you set as the north star? What leading indicators? How would you know in 6 weeks if your strategy is working — before you see conversion move?", color: "#3b82f6" },
  { id: "tradeoffs", label: "Tradeoffs", placeholder: "What are you explicitly NOT doing? What are the risks of your recommended approach? What would a skeptic say — and how do you respond?", color: "#f97316" },
  { id: "risks", label: "Risks", placeholder: "What could go wrong? What assumptions in your analysis are most fragile? What information would change your recommendation?", color: "#ef4444" },
];

function useTimer(initialMinutes: number) {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(interval);
  }, [running, seconds]);

  const formatted = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const pct = (seconds / (initialMinutes * 60)) * 100;
  return { formatted, pct, toggle: () => setRunning((r) => !r), running };
}

export function ScenarioWorkspace({ onNavigate }: ScenarioWorkspaceProps) {
  const {
    setup,
    scenario: contextScenario,
    responses,
    setResponse,
    evaluationStatus,
    submitForEvaluation,
  } = useSimulation();

  if (!contextScenario) {
    onNavigate("setup");
    return null;
  }

  const activeScenario = contextScenario;

  const displayCompany = setup?.company ?? activeScenario.company;
  const displayRole = setup?.role ?? activeScenario.role;
  const displayObjective = setup?.objective ?? activeScenario.objective;
  const displayDifficulty = setup?.difficulty ?? activeScenario.difficulty;

  const timer = useTimer(activeScenario.time);

  const [expandedInfo, setExpandedInfo] = useState<Record<string, boolean>>({
    financials: true,
    metrics: true,
    constraints: false,
    stakeholders: false,
    objectives: false,
  });
  const [activeSection, setActiveSection] = useState<SectionId>("diagnosis");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saveConfirmed, setSaveConfirmed] = useState(false);
  const [showSample, setShowSample] = useState<SectionId | null>(null);

  // Load saved draft on mount
  useEffect(() => {
    const saved = localStorage.getItem(AUTOSAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        Object.entries(parsed).forEach(([key, value]) => {
          if (typeof value === "string") setResponse(key as SectionId, value);
        });
      } catch {}
    }
  }, []);

  // Save responses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(responses));
  }, [responses]);

  const wordCount = Object.values(responses).join(" ").split(/\s+/).filter(Boolean).length;
  const completedSections = sections.filter((s) => (responses[s.id] || "").trim().length > 50).length;

  const toggleInfo = (key: string) => setExpandedInfo((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSubmit = async () => {
    const hasContent = sections.some((s) => (responses[s.id] || "").trim().length > 20);
    if (!hasContent) {
      setSubmitError("Write at least one section before submitting.");
      return;
    }
    setSubmitError(null);
    localStorage.removeItem(AUTOSAVE_KEY);
    const attemptKey = `${activeScenario.company.toLowerCase()}-${activeScenario.objective.toLowerCase()}`;
  const existing = JSON.parse(localStorage.getItem("strategylab_attempted") ?? "[]");
  if (!existing.includes(attemptKey)) {
    localStorage.setItem("strategylab_attempted", JSON.stringify([...existing, attemptKey]));
}
    await submitForEvaluation();
  };

  const isSubmitting = evaluationStatus === "loading";
  const hasSamples = hasSampleResponses(displayCompany, displayObjective ?? "");

  return (
    <div style={{ background: "var(--background)", minHeight: "100vh", color: "var(--foreground)", fontFamily: "'Inter', sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Top bar */}
      <header
        className="flex items-center justify-between px-6 py-3 border-b flex-shrink-0"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <div className="flex items-center gap-4">
  <button
    onClick={() => {
      if (window.confirm("Go back to setup? Your draft is auto-saved.")) {
        onNavigate("setup");
      }
    }}
    className="flex items-center gap-1 transition-colors"
    style={{ color: "var(--muted-foreground)", fontSize: "13px", background: "none", border: "none", cursor: "pointer" }}
    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
  >
    <ChevronLeft size={14} />
    Back
  </button>
  <div className="w-px h-4" style={{ background: "var(--border)" }} />
  <div className="flex items-center gap-2">
    <FlaskConical size={14} style={{ color: "var(--primary)" }} />
    <span style={{ fontSize: "13.5px", fontWeight: 600 }}>{displayCompany}</span>
    <span style={{ color: "var(--muted-foreground)", fontSize: "13px" }}>·</span>
    <span style={{ fontSize: "13px", color: "var(--muted-foreground)" }}>{activeScenario.title}</span>
  </div>
</div>
        
        <div className="flex items-center gap-5">
          {/* Section progress */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex gap-1">
              {sections.map((s, i) => (
                <div
                  key={i}
                  className="w-5 h-1 rounded-full"
                  style={{ background: (responses[s.id] || "").trim().length > 50 ? "var(--primary)" : "var(--secondary)" }}
                />
              ))}
            </div>
            <span style={{ fontSize: "11.5px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
              {completedSections}/{sections.length}
            </span>
          </div>

          {/* Timer */}
          <button
            onClick={timer.toggle}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border"
            style={{
              borderColor: timer.pct < 20 ? "rgba(239,68,68,0.4)" : "var(--border)",
              background: timer.pct < 20 ? "rgba(239,68,68,0.08)" : "transparent",
            }}
          >
            <Clock size={13} style={{ color: timer.pct < 20 ? "#ef4444" : "var(--muted-foreground)" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: timer.pct < 20 ? "#ef4444" : "var(--foreground)" }}>
              {timer.formatted}
            </span>
          </button>

          {/* Save Draft */}
          <button
            onClick={() => {
              localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(responses));
              setSaveConfirmed(true);
              setTimeout(() => setSaveConfirmed(false), 2000);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors"
            style={{
              borderColor: saveConfirmed ? "rgba(34,197,94,0.4)" : "var(--border)",
              color: saveConfirmed ? "#22c55e" : "var(--muted-foreground)",
              fontSize: "13px",
            }}
          >
            <Save size={13} />
            {saveConfirmed ? "Saved!" : "Save Draft"}
          </button>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md transition-opacity"
            style={{
              background: "var(--primary)",
              color: "white",
              fontSize: "13px",
              fontWeight: 500,
              opacity: isSubmitting ? 0.6 : 1,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            <Send size={12} />
            {isSubmitting ? "Submitting…" : "Submit"}
          </button>
        </div>
      </header>

      {/* Timer bar */}
      <div className="h-0.5 flex-shrink-0" style={{ background: "var(--secondary)" }}>
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${timer.pct}%`,
            background: timer.pct < 20 ? "#ef4444" : timer.pct < 50 ? "#f97316" : "var(--primary)",
          }}
        />
      </div>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: Scenario */}
        <div className="w-96 flex-shrink-0 overflow-y-auto border-r p-5 space-y-4" style={{ borderColor: "var(--border)" }}>

          {/* Header card */}
          <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
            <div className="flex items-center justify-between mb-3">
              <div style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "-0.02em" }}>{displayCompany}</div>
              <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", background: "var(--secondary)", padding: "2px 8px", borderRadius: "4px" }}>
                {displayDifficulty}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>{displayRole}</span>
              <span style={{ color: "var(--muted-foreground)" }}>·</span>
              <span style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>{displayObjective}</span>
            </div>
            <p style={{ fontSize: "13px", lineHeight: "1.65", color: "var(--muted-foreground)" }}>{activeScenario.description}</p>
          </div>

          {/* Business Context */}
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button className="w-full flex items-center justify-between px-4 py-3" style={{ background: "var(--card)" }} onClick={() => toggleInfo("financials")}>
              <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Business Context</span>
              {expandedInfo.financials ? <ChevronUp size={13} style={{ color: "var(--muted-foreground)" }} /> : <ChevronDown size={13} style={{ color: "var(--muted-foreground)" }} />}
            </button>
            {expandedInfo.financials && (
              <div className="border-t px-4 py-3 grid grid-cols-2 gap-3" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                {activeScenario.context.financials.map((f, i) => (
                  <div key={i}>
                    <div style={{ fontSize: "10.5px", color: "var(--muted-foreground)", marginBottom: "2px" }}>{f.label}</div>
                    <div style={{ fontSize: "15px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "var(--foreground)", letterSpacing: "-0.02em" }}>{f.value}</div>
                    <div style={{ fontSize: "10.5px", color: "var(--muted-foreground)" }}>{f.delta}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Key Metrics */}
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button className="w-full flex items-center justify-between px-4 py-3" style={{ background: "var(--card)" }} onClick={() => toggleInfo("metrics")}>
              <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Key Metrics</span>
              {expandedInfo.metrics ? <ChevronUp size={13} style={{ color: "var(--muted-foreground)" }} /> : <ChevronDown size={13} style={{ color: "var(--muted-foreground)" }} />}
            </button>
            {expandedInfo.metrics && (
              <div className="border-t px-4 py-3 space-y-3" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                {activeScenario.context.metrics.map((m, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span style={{ fontSize: "12.5px", color: "var(--muted-foreground)" }}>{m.label}</span>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, color: "var(--foreground)" }}>{m.value}</span>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.status === "good" ? "#22c55e" : m.status === "concern" ? "#f97316" : "#71717a" }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Constraints */}
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button className="w-full flex items-center justify-between px-4 py-3" style={{ background: "var(--card)" }} onClick={() => toggleInfo("constraints")}>
              <div className="flex items-center gap-2">
                <AlertTriangle size={12} style={{ color: "#f97316" }} />
                <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Constraints</span>
              </div>
              {expandedInfo.constraints ? <ChevronUp size={13} style={{ color: "var(--muted-foreground)" }} /> : <ChevronDown size={13} style={{ color: "var(--muted-foreground)" }} />}
            </button>
            {expandedInfo.constraints && (
              <div className="border-t px-4 py-3 space-y-2.5" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                {activeScenario.constraints.map((c, i) => (
                  <div key={i} className="flex gap-2.5">
                    <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: "#f97316" }} />
                    <span style={{ fontSize: "12.5px", color: "var(--muted-foreground)", lineHeight: "1.5" }}>{c}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stakeholders */}
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button className="w-full flex items-center justify-between px-4 py-3" style={{ background: "var(--card)" }} onClick={() => toggleInfo("stakeholders")}>
              <div className="flex items-center gap-2">
                <Users size={12} style={{ color: "var(--muted-foreground)" }} />
                <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Stakeholders</span>
              </div>
              {expandedInfo.stakeholders ? <ChevronUp size={13} style={{ color: "var(--muted-foreground)" }} /> : <ChevronDown size={13} style={{ color: "var(--muted-foreground)" }} />}
            </button>
            {expandedInfo.stakeholders && (
              <div className="border-t px-4 py-3 space-y-3" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                {activeScenario.stakeholders.map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: "12.5px", fontWeight: 600, color: "var(--foreground)" }}>{s.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted-foreground)", lineHeight: "1.5" }}>{s.concern}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Objectives */}
          <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
            <button className="w-full flex items-center justify-between px-4 py-3" style={{ background: "var(--card)" }} onClick={() => toggleInfo("objectives")}>
              <div className="flex items-center gap-2">
                <Target size={12} style={{ color: "var(--primary)" }} />
                <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Your Objectives</span>
              </div>
              {expandedInfo.objectives ? <ChevronUp size={13} style={{ color: "var(--muted-foreground)" }} /> : <ChevronDown size={13} style={{ color: "var(--muted-foreground)" }} />}
            </button>
            {expandedInfo.objectives && (
              <div className="border-t px-4 py-3 space-y-2.5" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                {activeScenario.objectives.map((o, i) => (
                  <div key={i} className="flex gap-2.5">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--primary)", minWidth: "16px", paddingTop: "2px" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: "12.5px", color: "var(--muted-foreground)", lineHeight: "1.5" }}>{o}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Response Editor */}
        <div className="flex-1 overflow-y-auto">

          {/* Validation error banner */}
          {submitError && (
            <div
              className="flex items-center gap-3 px-5 py-3 border-b"
              style={{ borderColor: "rgba(239,68,68,0.3)", background: "rgba(239,68,68,0.08)" }}
            >
              <AlertTriangle size={14} style={{ color: "#ef4444", flexShrink: 0 }} />
              <span style={{ fontSize: "13px", color: "#ef4444" }}>{submitError}</span>
              <button
                onClick={() => setSubmitError(null)}
                style={{ marginLeft: "auto", color: "#ef4444", fontSize: "12px", opacity: 0.7 }}
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Section tabs */}
          <div className="flex items-center gap-0 border-b px-5 sticky top-0 z-10" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
            {sections.map((s) => {
              const isDone = (responses[s.id] || "").trim().length > 50;
              const isActive = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className="flex items-center gap-1.5 px-4 py-3 border-b-2 transition-colors"
                  style={{
                    borderBottomColor: isActive ? "var(--primary)" : "transparent",
                    color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                    fontSize: "12.5px",
                    fontWeight: isActive ? 500 : 400,
                    background: "transparent",
                  }}
                >
                  {isDone && <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#22c55e" }} />}
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Active section editor */}
          {sections.map((s) => {
            if (s.id !== activeSection) return null;
            return (
              <div key={s.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-6 rounded-full" style={{ background: s.color }} />
                    <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em" }}>{s.label}</h3>
                  </div>
                  <div className="flex items-center gap-3">
  {hasSamples && (
    <button
      onClick={() => setShowSample(s.id)}
      style={{ fontSize: "12px", color: "var(--primary)", background: "none", border: "none", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace" }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      See example →
    </button>
  )}
  <span style={{ fontSize: "11.5px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)" }}>
    {(responses[s.id] || "").split(/\s+/).filter(Boolean).length} words
  </span>
</div>
                </div>
                <textarea
                  value={responses[s.id] || ""}
                  onChange={(e) => setResponse(s.id, e.target.value)}
                  placeholder={s.placeholder}
                  className="w-full rounded-lg border p-4 resize-none transition-colors focus:outline-none"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                    fontSize: "14px",
                    lineHeight: "1.7",
                    minHeight: "380px",
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                />

                <div className="flex items-center justify-between mt-4">
                  <button
                    onClick={() => {
                      const idx = sections.findIndex((x) => x.id === s.id);
                      if (idx > 0) setActiveSection(sections[idx - 1].id);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors"
                    style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontSize: "12.5px" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)"; }}
                  >
                    ← Previous
                  </button>

                  <div style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
                    {sections.findIndex((x) => x.id === s.id) + 1} / {sections.length} · {wordCount} words total
                  </div>

                  {sections.findIndex((x) => x.id === s.id) < sections.length - 1 ? (
                    <button
                      onClick={() => {
                        const idx = sections.findIndex((x) => x.id === s.id);
                        setActiveSection(sections[idx + 1].id);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors"
                      style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontSize: "12.5px" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)"; }}
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-md transition-opacity"
                      style={{
                        background: "var(--primary)",
                        color: "white",
                        fontSize: "12.5px",
                        fontWeight: 500,
                        opacity: isSubmitting ? 0.6 : 1,
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                      }}
                    >
                      <Send size={12} />
                      {isSubmitting ? "Submitting…" : "Submit Strategy"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Sample Response Modal */}
{showSample && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-6"
    style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
    onClick={() => setShowSample(null)}
  >
    <div
      className="relative rounded-xl border overflow-hidden"
      style={{ background: "var(--card)", borderColor: "var(--border)", maxWidth: "680px", width: "100%", maxHeight: "80vh", display: "flex", flexDirection: "column" }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Modal header */}
      <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0" style={{ borderColor: "var(--border)" }}>
        <div>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--foreground)" }}>
            Example Response · {sections.find(s => s.id === showSample)?.label}
          </div>
          <div style={{ fontSize: "11.5px", color: "var(--muted-foreground)", marginTop: "2px" }}>
            Spotify · Retention · Beginner · Product Manager
          </div>
        </div>
        <button
          onClick={() => setShowSample(null)}
          style={{ color: "var(--muted-foreground)", fontSize: "18px", lineHeight: 1, background: "none", border: "none", cursor: "pointer" }}
        >
          ✕
        </button>
      </div>
      {/* Modal body */}
      <div className="overflow-y-auto px-6 py-5 flex-1">
        {(() => {
          const sample = getSampleResponse(displayCompany, displayObjective ?? "", showSample);
          if (!sample) return (
            <p style={{ fontSize: "14px", color: "var(--muted-foreground)" }}>
              No sample available for this scenario yet.
            </p>
          );
          return (
            <div style={{ fontSize: "14px", lineHeight: "1.75", color: "var(--muted-foreground)", whiteSpace: "pre-wrap" }}>
              {sample}
            </div>
          );
        })()}
      </div>
      {/* Modal footer */}
      <div className="px-6 py-4 border-t flex-shrink-0" style={{ borderColor: "var(--border)", background: "rgba(0,0,0,0.2)" }}>
        <p style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>
          This is one strong approach — not the only correct answer. Use it to calibrate your own reasoning.
        </p>
      </div>
    </div>
  </div>
)}
    </div>
  );
}