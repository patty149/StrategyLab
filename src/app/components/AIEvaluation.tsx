import { useState } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  ArrowRight,
  ChevronLeft,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Brain,
  BookOpen,
  Eye,
  RefreshCw,
} from "lucide-react";
import { useSimulation } from "../../context/SimulationContext";
import { LoadingEvaluation } from "./LoadingEvaluation";
import type { DimensionScore, EvaluationResult } from "../../types/evaluation";

// ─── Props ────────────────────────────────────────────────────────────────────

interface AIEvaluationProps {
  onNavigate: (page: string) => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Assign a display colour based on score band — matches the design system
function scoreColor(score: number): string {
  if (score >= 75) return "#22c55e";
  if (score >= 55) return "#f97316";
  return "#ef4444";
}

function scoreLabel(score: number): string {
  if (score >= 85) return "Exceptional";
  if (score >= 70) return "Competent";
  if (score >= 55) return "Surface-level";
  if (score >= 40) return "Significant gap";
  return "Needs development";
}

// Map dimension name → colour for the detail cards (visual variety)
const DIMENSION_COLORS: Record<string, string> = {
  "Problem Framing":    "#3b82f6",
  "Root Cause Analysis":"#a855f7",
  "Prioritization":     "#22c55e",
  "Metrics":            "#3b82f6",
  "Tradeoffs":          "#f97316",
  "Strategic Thinking": "#eab308",
  "Communication":      "#22c55e",
};

// Build radar chart data from live dimension_scores
function toRadarData(dimensions: DimensionScore[]) {
  return dimensions.map((d) => ({
    // Wrap long names with \n so the PolarAngleAxis label doesn't overflow
    dimension: d.dimension.replace(" ", "\n"),
    score: d.score,
    fullMark: 100,
  }));
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ScoreRing({
  score,
  size = 100,
  strokeWidth = 7,
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
}) {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color = scoreColor(score);

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}

// ─── Error state ──────────────────────────────────────────────────────────────

function EvaluationError({
  message,
  onRetry,
  onBack,
}: {
  message: string;
  onRetry: () => void;
  onBack: () => void;
}) {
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
      <header
        className="border-b px-8 py-4 flex items-center justify-between"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-1.5"
          style={{ color: "var(--muted-foreground)", fontSize: "13px" }}
        >
          <ChevronLeft size={14} /> Back to Workspace
        </button>
        <div className="flex items-center gap-2">
          <Sparkles size={14} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "13px", fontWeight: 600 }}>AI Evaluation</span>
        </div>
        <div />
      </header>

      <div
        className="flex flex-col items-center justify-center flex-1 px-8"
        style={{ maxWidth: "480px", margin: "0 auto", textAlign: "center" }}
      >
        <div
          className="rounded-full flex items-center justify-center mb-6"
          style={{
            width: 56,
            height: 56,
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          <AlertCircle size={24} style={{ color: "#ef4444" }} />
        </div>

        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: "10px",
          }}
        >
          Evaluation failed
        </h2>

        <p
          style={{
            fontSize: "13.5px",
            color: "var(--muted-foreground)",
            lineHeight: "1.6",
            marginBottom: "28px",
          }}
        >
          {message}
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md border transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
              fontSize: "13px",
            }}
          >
            <ChevronLeft size={13} /> Edit Response
          </button>
          <button
            onClick={onRetry}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md transition-opacity hover:opacity-90"
            style={{
              background: "var(--primary)",
              color: "white",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            <RefreshCw size={13} /> Retry Evaluation
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function AIEvaluation({ onNavigate }: AIEvaluationProps) {
  const {
    evaluationResult,
    evaluationStatus,
    evaluationError,
    retryEvaluation,
    setup,
    scenario,
  } = useSimulation();

  const [activeTab, setActiveTab] = useState<
    "overview" | "detail" | "blindspots" | "strategy"
  >("overview");
  const [expandedDimension, setExpandedDimension] = useState<number | null>(0);

  // ── Loading ────────────────────────────────────────────────────
  if (evaluationStatus === "loading") {
    return <LoadingEvaluation />;
  }

  // ── Error ──────────────────────────────────────────────────────
  if (evaluationStatus === "error" || (evaluationStatus !== "success" && !evaluationResult)) {
    return (
      <EvaluationError
        message={
          evaluationError ??
          "No evaluation found. Please complete a simulation first."
        }
        onRetry={retryEvaluation}
        onBack={() => onNavigate("simulation")}
      />
    );
  }

  // ── Render live data ───────────────────────────────────────────
  // At this point evaluationResult is guaranteed non-null (status === "success")
  const result = evaluationResult as EvaluationResult;

  const radarData = toRadarData(result.dimension_scores);

  const overallColor = scoreColor(result.overall_score);

  // Breadcrumb label from setup context — fallback to scenario data
  const breadcrumb =
    setup && scenario
      ? `${setup.company} · ${scenario.title}`
      : setup
      ? `${setup.company} · ${setup.objective}`
      : "Simulation";

  const tabs = [
    { id: "overview",   label: "Overview" },
    { id: "detail",     label: "Dimension Detail" },
    { id: "blindspots", label: "Blind Spots" },
    { id: "strategy",   label: "Expert Perspective" },
  ] as const;

  // Count total non-empty blind spot items for the tab badge
  const bs = result.blind_spots;
  const blindSpotCount =
    bs.ignored_stakeholders.length +
    bs.ignored_constraints.length +
    bs.ignored_metrics.length +
    bs.second_order_effects.length;

  return (
    <div
      style={{
        background: "var(--background)",
        minHeight: "100vh",
        color: "var(--foreground)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <header
        className="border-b px-8 py-4 flex items-center justify-between"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate("simulation")}
            className="flex items-center gap-1.5 transition-colors"
            style={{ color: "var(--muted-foreground)", fontSize: "13px" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
          >
            <ChevronLeft size={14} />
            {breadcrumb}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Sparkles size={14} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "13px", fontWeight: 600 }}>AI Evaluation</span>
        </div>

        <button
          onClick={() => onNavigate("setup")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-md transition-opacity hover:opacity-90"
          style={{
            background: "var(--primary)",
            color: "white",
            fontSize: "13px",
            fontWeight: 500,
          }}
        >
          New Simulation <ArrowRight size={13} />
        </button>
      </header>

      <div className="max-w-5xl mx-auto px-8 py-8">

        {/* ── Score header ── */}
        <div className="flex flex-col md:flex-row gap-8 mb-10">

          {/* Overall score card */}
          <div
            className="rounded-xl border p-6 flex items-center gap-6"
            style={{
              borderColor: "var(--border)",
              background: "var(--card)",
              minWidth: "280px",
            }}
          >
            <div style={{ position: "relative", width: 100, height: 100, flexShrink: 0 }}>
              <ScoreRing score={result.overall_score} size={100} strokeWidth={7} />
              <div
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <span
                  style={{
                    fontSize: "24px",
                    fontWeight: 800,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "var(--foreground)",
                  }}
                >
                  {result.overall_score}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    color: "var(--muted-foreground)",
                    letterSpacing: "0.05em",
                  }}
                >
                  / 100
                </span>
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  marginBottom: "4px",
                }}
              >
                Strategic Score
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--muted-foreground)",
                  lineHeight: "1.55",
                }}
              >
                {result.overall_summary}
              </div>
              <div
                className="flex items-center gap-1.5 mt-3 px-2 py-1 rounded-md w-fit"
                style={{
                  background: `${overallColor}14`,
                  border: `1px solid ${overallColor}30`,
                }}
              >
                <span
                  style={{
                    fontSize: "11.5px",
                    fontFamily: "'JetBrains Mono', monospace",
                    color: overallColor,
                  }}
                >
                  {scoreLabel(result.overall_score)}
                </span>
              </div>
            </div>
          </div>

          {/* Radar chart */}
          <div
            className="rounded-xl border p-4 flex-1"
            style={{ borderColor: "var(--border)", background: "var(--card)" }}
          >
            <ResponsiveContainer width="100%" height={228}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{
                    fontSize: 10,
                    fill: "#71717a",
                    fontFamily: "'Inter', sans-serif",
                  }}
                />
                <Radar
                  dataKey="score"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.15}
                  strokeWidth={1.5}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => [`${v}/100`, "Score"]}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div
          className="flex items-center gap-0 border-b mb-8"
          style={{ borderColor: "var(--border)" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-5 py-3 border-b-2 transition-colors flex items-center gap-2"
              style={{
                borderBottomColor:
                  activeTab === tab.id ? "var(--primary)" : "transparent",
                color:
                  activeTab === tab.id
                    ? "var(--foreground)"
                    : "var(--muted-foreground)",
                fontSize: "13.5px",
                fontWeight: activeTab === tab.id ? 500 : 400,
                background: "transparent",
              }}
            >
              {tab.label}
              {/* Badge on blind spots tab when there are items */}
              {tab.id === "blindspots" && blindSpotCount > 0 && (
                <span
                  className="rounded-full px-1.5 py-0.5"
                  style={{
                    fontSize: "10px",
                    fontFamily: "'JetBrains Mono', monospace",
                    background: "rgba(239,68,68,0.15)",
                    color: "#ef4444",
                    minWidth: "18px",
                    textAlign: "center",
                  }}
                >
                  {blindSpotCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════════════════════
            TAB: OVERVIEW — 7-card dimension grid
        ══════════════════════════════════════════════════════════ */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {result.dimension_scores.map((d, i) => {
              const color = scoreColor(d.score);
              return (
                <div
                  key={i}
                  className="rounded-lg border p-4 flex items-center gap-4 cursor-pointer transition-colors"
                  style={{ borderColor: "var(--border)", background: "var(--card)" }}
                  onClick={() => {
                    setExpandedDimension(i);
                    setActiveTab("detail");
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.borderColor =
                      "rgba(255,255,255,0.12)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.borderColor =
                      "var(--border)")
                  }
                >
                  {/* Mini score ring */}
                  <div
                    style={{
                      position: "relative",
                      width: 52,
                      height: 52,
                      flexShrink: 0,
                    }}
                  >
                    <ScoreRing score={d.score} size={52} strokeWidth={4} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          fontFamily: "'JetBrains Mono', monospace",
                          color: "var(--foreground)",
                        }}
                      >
                        {d.score}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--foreground)",
                      }}
                    >
                      {d.dimension}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color,
                        marginTop: "2px",
                      }}
                    >
                      {scoreLabel(d.score)}
                    </div>
                    {/* One-sentence summary below label */}
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--muted-foreground)",
                        marginTop: "4px",
                        lineHeight: "1.45",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {d.summary}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            TAB: DIMENSION DETAIL — accordion per dimension
        ══════════════════════════════════════════════════════════ */}
        {activeTab === "detail" && (
          <div className="space-y-3">
            {result.dimension_scores.map((d, i) => {
              const dimColor =
                DIMENSION_COLORS[d.dimension] ?? "#3b82f6";
              const isOpen = expandedDimension === i;

              return (
                <div
                  key={i}
                  className="rounded-lg border overflow-hidden"
                  style={{ borderColor: "var(--border)" }}
                >
                  {/* Accordion header */}
                  <button
                    className="w-full flex items-center justify-between p-5"
                    style={{ background: "var(--card)" }}
                    onClick={() =>
                      setExpandedDimension(isOpen ? null : i)
                    }
                  >
                    <div className="flex items-center gap-4 text-left flex-1 min-w-0">
                      <div
                        className="w-1 h-6 rounded-full flex-shrink-0"
                        style={{ background: dimColor }}
                      />
                      <div className="min-w-0">
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "var(--foreground)",
                          }}
                        >
                          {d.dimension}
                        </div>
                        <div
                          style={{
                            fontSize: "12.5px",
                            color: "var(--muted-foreground)",
                            marginTop: "2px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {d.summary}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "16px",
                          fontWeight: 700,
                          color: scoreColor(d.score),
                        }}
                      >
                        {d.score}
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "var(--muted-foreground)",
                        }}
                      >
                        {isOpen ? "↑" : "↓"}
                      </span>
                    </div>
                  </button>

                  {/* Expanded detail */}
                  {isOpen && (
                    <div
                      className="border-t p-5 space-y-5"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--background)",
                      }}
                    >
                      {/* Strengths */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp size={13} style={{ color: "#22c55e" }} />
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: 600,
                              color: "#22c55e",
                              textTransform: "uppercase",
                              letterSpacing: "0.07em",
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            Strengths
                          </span>
                        </div>
                        <div className="space-y-2">
                          {d.strengths.map((s, j) => (
                            <div key={j} className="flex gap-2.5">
                              <span
                                style={{
                                  color: "#22c55e",
                                  flexShrink: 0,
                                  marginTop: "1px",
                                }}
                              >
                                ✓
                              </span>
                              <span
                                style={{
                                  fontSize: "13.5px",
                                  color: "var(--muted-foreground)",
                                  lineHeight: "1.55",
                                }}
                              >
                                {s}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Gaps */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertCircle size={13} style={{ color: "#f97316" }} />
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: 600,
                              color: "#f97316",
                              textTransform: "uppercase",
                              letterSpacing: "0.07em",
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            Gaps
                          </span>
                        </div>
                        <div className="space-y-2">
                          {d.gaps.map((g, j) => (
                            <div key={j} className="flex gap-2.5">
                              <span
                                style={{
                                  color: "#f97316",
                                  flexShrink: 0,
                                  marginTop: "1px",
                                }}
                              >
                                →
                              </span>
                              <span
                                style={{
                                  fontSize: "13.5px",
                                  color: "var(--muted-foreground)",
                                  lineHeight: "1.55",
                                }}
                              >
                                {g}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Missed Insight — only when present */}
                      {d.missed && (
                        <div
                          className="rounded-lg border p-4"
                          style={{
                            borderColor: "rgba(239,68,68,0.2)",
                            background: "rgba(239,68,68,0.05)",
                          }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb
                              size={13}
                              style={{ color: "#ef4444" }}
                            />
                            <span
                              style={{
                                fontSize: "12px",
                                fontWeight: 600,
                                color: "#ef4444",
                                textTransform: "uppercase",
                                letterSpacing: "0.07em",
                                fontFamily: "'JetBrains Mono', monospace",
                              }}
                            >
                              Key Missed Insight
                            </span>
                          </div>
                          <p
                            style={{
                              fontSize: "13.5px",
                              color: "var(--muted-foreground)",
                              lineHeight: "1.6",
                            }}
                          >
                            {d.missed}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            TAB: BLIND SPOTS — four categories
        ══════════════════════════════════════════════════════════ */}
        {activeTab === "blindspots" && (
          <div className="space-y-4">

            {/* Intro callout */}
            <div
              className="rounded-lg border p-4 flex gap-3"
              style={{
                borderColor: "rgba(239,68,68,0.2)",
                background: "rgba(239,68,68,0.05)",
              }}
            >
              <Eye size={15} style={{ color: "#ef4444", flexShrink: 0, marginTop: "1px" }} />
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--muted-foreground)",
                  lineHeight: "1.55",
                }}
              >
                These are elements that were explicitly present in the scenario brief — stakeholders, constraints, metrics — that your response showed no sign of having considered. They are not style points. They are strategic omissions.
              </p>
            </div>

            {/* Category: Ignored Stakeholders */}
            {bs.ignored_stakeholders.length > 0 && (
              <BlindSpotCategory
                label="Ignored Stakeholders"
                items={bs.ignored_stakeholders}
                color="#a855f7"
                icon="👤"
              />
            )}

            {/* Category: Ignored Constraints */}
            {bs.ignored_constraints.length > 0 && (
              <BlindSpotCategory
                label="Ignored Constraints"
                items={bs.ignored_constraints}
                color="#f97316"
                icon="⛔"
              />
            )}

            {/* Category: Ignored Metrics */}
            {bs.ignored_metrics.length > 0 && (
              <BlindSpotCategory
                label="Metrics Not Referenced"
                items={bs.ignored_metrics}
                color="#3b82f6"
                icon="📊"
              />
            )}

            {/* Category: Second-order Effects */}
            {bs.second_order_effects.length > 0 && (
              <BlindSpotCategory
                label="Second-order Effects Not Considered"
                items={bs.second_order_effects}
                color="#eab308"
                icon="🔗"
              />
            )}

            {/* All clear — no blind spots */}
            {blindSpotCount === 0 && (
              <div
                className="rounded-xl border p-10 flex flex-col items-center justify-center text-center"
                style={{ borderColor: "var(--border)", background: "var(--card)" }}
              >
                <div
                  className="rounded-full flex items-center justify-center mb-4"
                  style={{
                    width: 48,
                    height: 48,
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    fontSize: "20px",
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#22c55e",
                    marginBottom: "6px",
                  }}
                >
                  No blind spots detected
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--muted-foreground)",
                    lineHeight: "1.5",
                  }}
                >
                  Your response addressed all stakeholders, constraints, and metrics surfaced in the brief.
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            TAB: EXPERT PERSPECTIVE
        ══════════════════════════════════════════════════════════ */}
        {activeTab === "strategy" && (
          <div className="space-y-5">

            {/* Expert perspective body */}
            <div
              className="rounded-xl border p-6"
              style={{
                borderColor: "rgba(59,130,246,0.2)",
                background: "rgba(59,130,246,0.05)",
              }}
            >
              <div className="flex items-center gap-2 mb-5">
                <Brain size={15} style={{ color: "var(--primary)" }} />
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {result.expert_perspective.title}
                </span>
              </div>

              <p
                style={{
                  fontSize: "14.5px",
                  color: "var(--muted-foreground)",
                  lineHeight: "1.75",
                  marginBottom: "24px",
                }}
              >
                {result.expert_perspective.body}
              </p>

              {/* Key differences */}
              <div
                className="rounded-lg border p-4"
                style={{
                  borderColor: "rgba(59,130,246,0.15)",
                  background: "rgba(59,130,246,0.05)",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "var(--primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "12px",
                  }}
                >
                  Key Structural Differences
                </div>
                <div className="space-y-3">
                  {result.expert_perspective.key_differences.map(
                    (diff, i) => (
                      <div key={i} className="flex gap-3">
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "11px",
                            color: "var(--primary)",
                            flexShrink: 0,
                            paddingTop: "2px",
                            minWidth: "20px",
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          style={{
                            fontSize: "13.5px",
                            color: "var(--muted-foreground)",
                            lineHeight: "1.55",
                          }}
                        >
                          {diff}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Recommended next simulations */}
            <div
              className="rounded-xl border p-6"
              style={{ borderColor: "var(--border)", background: "var(--card)" }}
            >
              <div className="flex items-center gap-2 mb-5">
                <BookOpen
                  size={15}
                  style={{ color: "var(--muted-foreground)" }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--muted-foreground)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  Recommended Next Simulations
                </span>
              </div>

              <div className="space-y-3">
                {result.recommended_next.map((sim, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3.5 rounded-lg border cursor-pointer transition-all"
                    style={{
                      borderColor: "var(--border)",
                      background: "transparent",
                    }}
                    onClick={() => onNavigate("setup")}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background =
                        "rgba(255,255,255,0.03)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background =
                        "transparent")
                    }
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: "13.5px",
                          fontWeight: 600,
                          color: "var(--foreground)",
                        }}
                      >
                        {sim.company}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "var(--muted-foreground)",
                          marginTop: "2px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {sim.problem}
                      </div>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded text-xs flex-shrink-0 ml-4"
                      style={{
                        background: `${sim.color}18`,
                        color: sim.color,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "11px",
                      }}
                    >
                      {sim.area}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Blind spot category card ─────────────────────────────────────────────────

function BlindSpotCategory({
  label,
  items,
  color,
  icon,
}: {
  label: string;
  items: string[];
  color: string;
  icon: string;
}) {
  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Category header */}
      <div
        className="flex items-center gap-3 px-5 py-3"
        style={{ background: "var(--card)", borderBottom: "1px solid var(--border)" }}
      >
        <span style={{ fontSize: "14px" }}>{icon}</span>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {label}
        </span>
        <span
          className="rounded-full px-1.5 py-0.5 ml-auto"
          style={{
            fontSize: "10px",
            fontFamily: "'JetBrains Mono', monospace",
            background: `${color}18`,
            color,
          }}
        >
          {items.length}
        </span>
      </div>

      {/* Items */}
      <div
        className="divide-y"
        style={{ background: "var(--background)" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="flex gap-3 px-5 py-3.5"
            style={{ borderColor: "var(--border)" }}
          >
            <div
              className="w-1 rounded-full flex-shrink-0 mt-1"
              style={{ background: color, minHeight: "16px", width: "3px" }}
            />
            <span
              style={{
                fontSize: "13.5px",
                color: "var(--muted-foreground)",
                lineHeight: "1.55",
              }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
