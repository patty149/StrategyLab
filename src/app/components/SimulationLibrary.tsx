import { useState } from "react";
import { Search, Clock, Filter } from "lucide-react";
import { Navigation } from "./Navigation";

interface SimulationLibraryProps {
  onNavigate: (page: string) => void;
}

const allSimulations = [
  { id: 1, company: "Spotify", title: "Premium Conversion Stall", role: "Head of Product", difficulty: "Advanced", objective: "Monetization", industry: "Entertainment", time: "40 min", color: "#22c55e", completed: true, score: 68 },
  { id: 2, company: "Airbnb", title: "Experiences Growth Plateau", role: "GM, Experiences", difficulty: "Intermediate", objective: "Growth", industry: "Marketplace", time: "35 min", color: "#f97316", completed: true, score: 61 },
  { id: 3, company: "Uber", title: "Uber Black Retention Decline", role: "Strategy Lead", difficulty: "Advanced", objective: "Retention", industry: "Mobility", time: "45 min", color: "#3b82f6", completed: true, score: 74 },
  { id: 4, company: "Tesla", title: "Robotaxi Utilization Gap", role: "Product Manager", difficulty: "Advanced", objective: "Marketplace", industry: "Automotive", time: "50 min", color: "#ef4444", completed: false, score: null },
  { id: 5, company: "LinkedIn", title: "Feed Quality Decline", role: "Head of Product", difficulty: "Intermediate", objective: "Engagement", industry: "Social", time: "35 min", color: "#a855f7", completed: true, score: 79 },
  { id: 6, company: "Palantir", title: "Enterprise ACV Expansion", role: "Founder", difficulty: "Advanced", objective: "Expansion", industry: "Enterprise Software", time: "55 min", color: "#eab308", completed: false, score: null },
  { id: 7, company: "Stripe", title: "SMB Acquisition Slowdown", role: "Strategy Lead", difficulty: "Intermediate", objective: "Growth", industry: "Fintech", time: "35 min", color: "#22c55e", completed: false, score: null },
  { id: 8, company: "Spotify", title: "Creator Monetization Trust Gap", role: "GM, Creator Platform", difficulty: "Advanced", objective: "Trust", industry: "Entertainment", time: "45 min", color: "#22c55e", completed: false, score: null },
  { id: 9, company: "Airbnb", title: "Host Retention Decline", role: "Head of Product", difficulty: "Intermediate", objective: "Retention", industry: "Marketplace", time: "40 min", color: "#f97316", completed: false, score: null },
  { id: 10, company: "Uber", title: "Surge Pricing Trust Erosion", role: "Head of Product", difficulty: "Beginner", objective: "Trust", industry: "Mobility", time: "25 min", color: "#3b82f6", completed: false, score: null },
  { id: 11, company: "Tesla", title: "FSD Subscription Pricing", role: "Product Manager", difficulty: "Advanced", objective: "Monetization", industry: "Automotive", time: "45 min", color: "#ef4444", completed: false, score: null },
  { id: 12, company: "LinkedIn", title: "Premium Retention at 12 Months", role: "Head of Product", difficulty: "Intermediate", objective: "Retention", industry: "Social", time: "30 min", color: "#a855f7", completed: false, score: null },
  { id: 13, company: "Stripe", title: "App Marketplace Platform Play", role: "GM, Ecosystem", difficulty: "Advanced", objective: "Expansion", industry: "Fintech", time: "50 min", color: "#22c55e", completed: false, score: null },
  { id: 14, company: "Palantir", title: "AIP Pricing Architecture", role: "Strategy Lead", difficulty: "Advanced", objective: "Monetization", industry: "Enterprise Software", time: "45 min", color: "#eab308", completed: false, score: null },
  { id: 15, company: "Uber", title: "Uber Freight Unit Economics", role: "GM, Freight", difficulty: "Advanced", objective: "Marketplace", industry: "Mobility", time: "50 min", color: "#3b82f6", completed: false, score: null },
  { id: 16, company: "Airbnb", title: "Corporate Travel Expansion", role: "Founder", difficulty: "Advanced", objective: "Expansion", industry: "Marketplace", time: "45 min", color: "#f97316", completed: false, score: null },
  { id: 17, company: "Spotify", title: "Southeast Asia Market Entry", role: "GM, APAC", difficulty: "Intermediate", objective: "Expansion", industry: "Entertainment", time: "40 min", color: "#22c55e", completed: false, score: null },
  { id: 18, company: "Tesla", title: "Gigafactory Site Selection", role: "Founder", difficulty: "Intermediate", objective: "Expansion", industry: "Automotive", time: "35 min", color: "#ef4444", completed: false, score: null },
];

const companies = ["All", "Spotify", "Airbnb", "Uber", "Tesla", "LinkedIn", "Stripe", "Palantir"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];
const objectives = ["All", "Growth", "Retention", "Monetization", "Marketplace", "Trust", "Expansion", "Engagement"];

export function SimulationLibrary({ onNavigate }: SimulationLibraryProps) {
  const [search, setSearch] = useState("");
  const [filterCompany, setFilterCompany] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [filterObjective, setFilterObjective] = useState("All");
  const [showCompleted, setShowCompleted] = useState<"all" | "completed" | "new">("all");

  const filtered = allSimulations.filter((s) => {
    const matchesSearch = search === "" || s.company.toLowerCase().includes(search.toLowerCase()) || s.title.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = filterCompany === "All" || s.company === filterCompany;
    const matchesDiff = filterDifficulty === "All" || s.difficulty === filterDifficulty;
    const matchesObj = filterObjective === "All" || s.objective === filterObjective;
    const matchesStatus = showCompleted === "all" || (showCompleted === "completed" ? s.completed : !s.completed);
    return matchesSearch && matchesCompany && matchesDiff && matchesObj && matchesStatus;
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--background)", fontFamily: "'Inter', sans-serif" }}>
      <Navigation currentPage="library" onNavigate={onNavigate} />

      <main className="flex-1 overflow-y-auto" style={{ minWidth: 0 }}>
        {/* Header */}
        <div className="px-8 py-6 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--foreground)", marginBottom: "4px" }}>
                Simulation Library
              </h1>
              <p style={{ fontSize: "13.5px", color: "var(--muted-foreground)" }}>
                {allSimulations.length} simulations across 7 companies and 6 decision areas.
              </p>
            </div>
            <button
              onClick={() => onNavigate("setup")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-md transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", color: "white", fontSize: "13.5px", fontWeight: 500 }}
            >
              Custom Simulation
            </button>
          </div>

          {/* Search + Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search simulations…"
                className="w-full rounded-md border pl-9 pr-3 py-2 focus:outline-none transition-colors"
                style={{
                  background: "var(--secondary)",
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                  fontSize: "13px",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={13} style={{ color: "var(--muted-foreground)" }} />
              {[
                { label: "Company", value: filterCompany, options: companies, onChange: setFilterCompany },
                { label: "Difficulty", value: filterDifficulty, options: difficulties, onChange: setFilterDifficulty },
                { label: "Objective", value: filterObjective, options: objectives, onChange: setFilterObjective },
              ].map((f) => (
                <select
                  key={f.label}
                  value={f.value}
                  onChange={(e) => f.onChange(e.target.value)}
                  className="rounded-md border px-2.5 py-1.5 focus:outline-none"
                  style={{
                    background: "var(--secondary)",
                    borderColor: "var(--border)",
                    color: f.value !== "All" ? "var(--foreground)" : "var(--muted-foreground)",
                    fontSize: "12.5px",
                    cursor: "pointer",
                  }}
                >
                  {f.options.map((o) => (
                    <option key={o} value={o}>{o === "All" ? f.label : o}</option>
                  ))}
                </select>
              ))}

              {/* Status toggle */}
              <div className="flex rounded-md border overflow-hidden" style={{ borderColor: "var(--border)" }}>
                {(["all", "new", "completed"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setShowCompleted(s)}
                    className="px-3 py-1.5 transition-colors"
                    style={{
                      background: showCompleted === s ? "var(--primary)" : "var(--secondary)",
                      color: showCompleted === s ? "white" : "var(--muted-foreground)",
                      fontSize: "12px",
                    }}
                  >
                    {s === "all" ? "All" : s === "new" ? "New" : "Done"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="px-8 py-6">
          <div style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", marginBottom: "16px" }}>
            {filtered.length} simulation{filtered.length !== 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((sim) => (
              <div
                key={sim.id}
                className="rounded-lg border p-5 cursor-pointer transition-all relative"
                style={{ borderColor: "var(--border)", background: "var(--card)" }}
                onClick={() => onNavigate("simulation")}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.14)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLDivElement).style.background = "var(--card)";
                }}
              >
                {sim.completed && sim.score !== null && (
                  <div
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: `${sim.color}18`, border: `1px solid ${sim.color}40` }}
                  >
                    <span style={{ fontSize: "10px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: sim.color }}>{sim.score}</span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--foreground)" }}>{sim.company}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginTop: "2px" }}>{sim.role}</div>
                  </div>
                </div>

                <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--foreground)", marginBottom: "4px" }}>{sim.title}</p>
                <p style={{ fontSize: "12px", color: "var(--muted-foreground)", marginBottom: "16px" }}>{sim.industry}</p>

                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-2 py-0.5 rounded text-xs"
                    style={{ background: `${sim.color}15`, color: sim.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                  >
                    {sim.objective}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded border text-xs"
                    style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                  >
                    {sim.difficulty}
                  </span>
                  <div className="flex items-center gap-1 ml-auto">
                    <Clock size={10} style={{ color: "var(--muted-foreground)" }} />
                    <span style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)" }}>{sim.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-lg border flex flex-col items-center justify-center py-16 text-center" style={{ borderColor: "var(--border)", borderStyle: "dashed" }}>
              <div style={{ fontSize: "14px", color: "var(--muted-foreground)", marginBottom: "8px" }}>No simulations match your filters</div>
              <button
                onClick={() => { setSearch(""); setFilterCompany("All"); setFilterDifficulty("All"); setFilterObjective("All"); setShowCompleted("all"); }}
                style={{ fontSize: "13px", color: "var(--primary)" }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
