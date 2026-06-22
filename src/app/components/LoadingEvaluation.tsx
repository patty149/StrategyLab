import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const DIMENSIONS = [
  "Problem Framing",
  "Root Cause Analysis",
  "Prioritization",
  "Metrics",
  "Tradeoffs",
  "Strategic Thinking",
  "Communication",
];

const MESSAGES = [
  "Reading your response…",
  "Analysing problem framing…",
  "Evaluating root cause depth…",
  "Checking prioritisation logic…",
  "Assessing metric choices…",
  "Identifying tradeoff awareness…",
  "Reviewing strategic thinking…",
  "Generating expert perspective…",
  "Detecting blind spots…",
  "Finalising evaluation…",
];

// Cycles through status messages every 1.8 seconds
function useStatusMessage(): string {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % MESSAGES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return MESSAGES[idx];
}

export function LoadingEvaluation() {
  const statusMessage = useStatusMessage();

  return (
    <div
      style={{
        background: "var(--background)",
        minHeight: "100vh",
        color: "var(--foreground)",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header — mirrors AIEvaluation header */}
      <header
        className="border-b px-8 py-4 flex items-center justify-between"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <div />
        <div className="flex items-center gap-2">
          <Sparkles size={14} style={{ color: "var(--primary)" }} />
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--foreground)",
            }}
          >
            AI Evaluation
          </span>
        </div>
        <div />
      </header>

      <div className="max-w-5xl mx-auto px-8 py-8 w-full">
        {/* Score header skeleton */}
        <div className="flex flex-col md:flex-row gap-8 mb-10">
          {/* Score ring skeleton */}
          <div
            className="rounded-xl border p-6 flex items-center gap-6"
            style={{
              borderColor: "var(--border)",
              background: "var(--card)",
              minWidth: "280px",
            }}
          >
            {/* Spinning ring */}
            <div style={{ position: "relative", width: 100, height: 100, flexShrink: 0 }}>
              <svg
                width={100}
                height={100}
                style={{
                  animation: "spin 1.5s linear infinite",
                  transformOrigin: "50px 50px",
                }}
              >
                <style>{`@keyframes spin { from { transform: rotate(-90deg); } to { transform: rotate(270deg); } }`}</style>
                <circle
                  cx={50}
                  cy={50}
                  r={42}
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={7}
                />
                <circle
                  cx={50}
                  cy={50}
                  r={42}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth={7}
                  strokeDasharray={`${2 * Math.PI * 42 * 0.25} ${2 * Math.PI * 42 * 0.75}`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div
                style={{
                  height: 20,
                  width: "60%",
                  borderRadius: 4,
                  background: "var(--secondary)",
                  marginBottom: 10,
                }}
              />
              {/* Animated status message */}
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--muted-foreground)",
                  lineHeight: "1.5",
                  transition: "opacity 0.3s ease",
                  minHeight: "1.5em",
                }}
              >
                {statusMessage}
              </div>
            </div>
          </div>

          {/* Radar placeholder */}
          <div
            className="rounded-xl border p-4 flex-1 flex items-center justify-center"
            style={{ borderColor: "var(--border)", background: "var(--card)", minHeight: 228 }}
          >
            <SkeletonPulse width="80%" height={180} />
          </div>
        </div>

        {/* Dimension skeletons */}
        <div
          style={{
            fontSize: "11px",
            fontFamily: "'JetBrains Mono', monospace",
            color: "var(--muted-foreground)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Evaluating Dimensions
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DIMENSIONS.map((dim, i) => (
            <div
              key={dim}
              className="rounded-lg border p-4 flex items-center gap-4"
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
                opacity: 1,
                animation: `fadein 0.4s ease ${i * 0.07}s both`,
              }}
            >
              <style>{`@keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }`}</style>
              {/* Placeholder ring */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  border: "4px solid rgba(255,255,255,0.08)",
                  flexShrink: 0,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <PulseSweep />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--muted-foreground)",
                    marginBottom: 6,
                  }}
                >
                  {dim}
                </div>
                <SkeletonPulse width="55%" height={10} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Mini helpers ─────────────────────────────────────────────────────────────

function SkeletonPulse({ width, height }: { width: string | number; height: number }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 4,
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.6s ease-in-out infinite",
      }}
    >
      <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
}

function PulseSweep() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
        animation: "sweep 1.6s ease-in-out infinite",
        backgroundSize: "200% 100%",
      }}
    >
      <style>{`@keyframes sweep { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
}
