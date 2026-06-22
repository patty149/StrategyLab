import { useState } from "react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { ArrowRight, TrendingUp, Clock, Target, ChevronRight } from "lucide-react";
import { Navigation } from "./Navigation";

interface LearningDashboardProps {
  onNavigate: (page: string) => void;
}

const skillData = [
  { skill: "Problem\nFraming", score: 72 },
  { skill: "Root\nCauses", score: 58 },
  { skill: "Prioritization", score: 81 },
  { skill: "Metrics", score: 65 },
  { skill: "Tradeoffs", score: 44 },
  { skill: "Strategic\nThinking", score: 70 },
];

const progressData = [
  { week: "W1", score: 51 },
  { week: "W2", score: 58 },
  { week: "W3", score: 60 },
  { week: "W4", score: 55 },
  { week: "W5", score: 67 },
  { week: "W6", score: 70 },
  { week: "W7", score: 68 },
  { week: "W8", score: 76 },
];

const recentSimulations = [
  {
    company: "Spotify",
    title: "Premium Conversion Stall",
    role: "Head of Product",
    score: 68,
    objective: "Monetization",
    completedAt: "2 hours ago",
    duration: "38 min",
    color: "#22c55e",
  },
  {
    company: "Uber",
    title: "Uber Black Retention Decline",
    role: "Strategy Lead",
    score: 74,
    objective: "Retention",
    completedAt: "Yesterday",
    duration: "42 min",
    color: "#3b82f6",
  },
  {
    company: "Airbnb",
    title: "Experiences Growth Plateau",
    role: "GM, Experiences",
    score: 61,
    objective: "Growth",
    completedAt: "3 days ago",
    duration: "35 min",
    color: "#f97316",
  },
  {
    company: "LinkedIn",
    title: "Feed Quality Decline",
    role: "Head of Product",
    score: 79,
    objective: "Engagement",
    completedAt: "5 days ago",
    duration: "31 min",
    color: "#a855f7",
  },
];

const recommended = [
  {
    company: "Tesla",
    title: "Robotaxi Utilization",
    difficulty: "Advanced",
    area: "Marketplace",
    reason: "Addresses your tradeoffs gap",
    color: "#ef4444",
    time: "50 min",
  },
  {
    company: "Palantir",
    title: "Enterprise ACV Expansion",
    difficulty: "Advanced",
    area: "Expansion",
    reason: "Root cause diagnosis practice",
    color: "#eab308",
    time: "55 min",
  },
  {
    company: "Stripe",
    title: "Cross-Sell Attachment",
    difficulty: "Intermediate",
    area: "Monetization",
    reason: "Builds on Spotify sim context",
    color: "#22c55e",
    time: "35 min",
  },
];

const strengthAreas = [
  { label: "Communication", score: 86, color: "#22c55e" },
  { label: "Prioritization", score: 81, color: "#22c55e" },
  { label: "Problem Framing", score: 72, color: "#f97316" },
];

const weakAreas = [
  { label: "Tradeoffs", score: 44, color: "#ef4444" },
  { label: "Root Causes", score: 58, color: "#f97316" },
  { label: "Metrics", score: 65, color: "#f97316" },
];

export function LearningDashboard({ onNavigate }: LearningDashboardProps) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--background)", fontFamily: "'Inter', sans-serif" }}>
      <Navigation currentPage="dashboard" onNavigate={onNavigate} />

      <main className="flex-1 overflow-y-auto" style={{ minWidth: 0 }}>
        {/* Header */}
        <div className="px-8 py-6 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)", marginBottom: "4px" }}>
                Good afternoon, Alex.
              </h1>
              <p style={{ fontSize: "13.5px", color: "var(--muted-foreground)" }}>
                You've completed 4 simulations this week. Your tradeoff reasoning needs the most work.
              </p>
            </div>
            <button
              onClick={() => onNavigate("setup")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-md transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", color: "white", fontSize: "13.5px", fontWeight: 500 }}
            >
              New Simulation <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="px-8 py-6 space-y-6">

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Simulations Completed", value: "14", delta: "+4 this week", color: "#3b82f6" },
              { label: "Avg. Score", value: "68", delta: "+8 vs. last week", color: "#22c55e" },
              { label: "Time Practiced", value: "9.4h", delta: "This month", color: "#a855f7" },
              { label: "Best Dimension", value: "Comm.", delta: "86 / 100", color: "#f97316" },
            ].map((stat, i) => (
              <div key={i} className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
                <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "-0.03em", color: "var(--foreground)" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "11.5px", color: stat.color, marginTop: "4px" }}>{stat.delta}</div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Progress line chart */}
            <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
              <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "16px" }}>
                Score Trend · 8 Weeks
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={progressData}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 10, fill: "#71717a", fontFamily: "'JetBrains Mono', monospace" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[40, 100]}
                    tick={{ fontSize: 10, fill: "#71717a", fontFamily: "'JetBrains Mono', monospace" }}
                    axisLine={false}
                    tickLine={false}
                    width={28}
                  />
                  <Tooltip
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "6px", fontSize: "12px" }}
                    formatter={(v: number) => [`${v}/100`, "Score"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", r: 3 }}
                    activeDot={{ r: 5, fill: "#3b82f6" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Skill radar */}
            <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
              <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "8px" }}>
                Skill Breakdown
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={skillData}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "#71717a", fontFamily: "'Inter', sans-serif" }} />
                  <Radar dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} strokeWidth={1.5} />
                  <Tooltip
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "6px", fontSize: "12px" }}
                    formatter={(v: number) => [`${v}/100`, "Score"]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Strengths and Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={13} style={{ color: "#22c55e" }} />
                <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "#22c55e", textTransform: "uppercase", letterSpacing: "0.07em" }}>Strength Areas</span>
              </div>
              <div className="space-y-3">
                {strengthAreas.map((s, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span style={{ fontSize: "13px", color: "var(--foreground)" }}>{s.label}</span>
                      <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: s.color, fontWeight: 600 }}>{s.score}</span>
                    </div>
                    <div className="w-full h-1 rounded-full" style={{ background: "var(--secondary)" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
              <div className="flex items-center gap-2 mb-4">
                <Target size={13} style={{ color: "#ef4444" }} />
                <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.07em" }}>Focus Areas</span>
              </div>
              <div className="space-y-3">
                {weakAreas.map((s, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span style={{ fontSize: "13px", color: "var(--foreground)" }}>{s.label}</span>
                      <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: s.color, fontWeight: 600 }}>{s.score}</span>
                    </div>
                    <div className="w-full h-1 rounded-full" style={{ background: "var(--secondary)" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Simulations */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
                Recent Simulations
              </div>
              <button
                onClick={() => onNavigate("library")}
                className="flex items-center gap-1"
                style={{ fontSize: "12.5px", color: "var(--muted-foreground)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
              >
                View all <ChevronRight size={13} />
              </button>
            </div>
            <div className="space-y-2.5">
              {recentSimulations.map((sim, i) => (
                <div
                  key={i}
                  className="rounded-lg border p-4 flex items-center gap-4 cursor-pointer transition-all"
                  style={{ borderColor: "var(--border)", background: "var(--card)" }}
                  onClick={() => onNavigate("evaluation")}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.12)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"}
                >
                  <div
                    className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                    style={{ background: `${sim.color}20`, color: sim.color, fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {sim.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--foreground)" }}>{sim.company} · {sim.title}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>{sim.role} · {sim.objective}</div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <div style={{ fontSize: "18px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: sim.score >= 70 ? "#22c55e" : sim.score >= 55 ? "#f97316" : "#ef4444" }}>
                        {sim.score}
                      </div>
                      <div style={{ fontSize: "10px", color: "var(--muted-foreground)" }}>/ 100</div>
                    </div>
                    <div className="text-right hidden md:block">
                      <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>{sim.completedAt}</div>
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <Clock size={10} style={{ color: "var(--muted-foreground)" }} />
                        <span style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>{sim.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended */}
          <div>
            <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "16px" }}>
              Recommended Next
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommended.map((sim, i) => (
                <div
                  key={i}
                  className="rounded-lg border p-4 cursor-pointer transition-all"
                  style={{ borderColor: "var(--border)", background: "var(--card)" }}
                  onClick={() => onNavigate("setup")}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.12)";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLDivElement).style.background = "var(--card)";
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--foreground)" }}>{sim.company}</div>
                      <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>{sim.title}</div>
                    </div>
                    <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: sim.color, background: `${sim.color}15`, padding: "2px 8px", borderRadius: "4px" }}>
                      {sim.area}
                    </span>
                  </div>
                  <div className="rounded-md px-2.5 py-1.5 mb-3" style={{ background: "rgba(59,130,246,0.08)" }}>
                    <span style={{ fontSize: "12px", color: "#93c5fd" }}>→ {sim.reason}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", border: "1px solid var(--border)", padding: "2px 6px", borderRadius: "4px" }}>
                      {sim.difficulty}
                    </span>
                    <span style={{ fontSize: "11.5px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)" }}>{sim.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
