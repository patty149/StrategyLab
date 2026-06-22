import { useState } from "react";
import {
  LayoutDashboard,
  Zap,
  BookOpen,
  TrendingUp,
  Settings,
  ChevronRight,
  FlaskConical,
} from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "library", label: "Simulations", icon: Zap },
  { id: "learning", label: "Learning", icon: BookOpen },
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <aside className="w-56 min-h-screen flex flex-col border-r" style={{ borderColor: "var(--border)", background: "var(--sidebar)" }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: "var(--primary)" }}>
          <FlaskConical size={14} className="text-white" />
        </div>
        <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em", color: "var(--foreground)" }}>
          StrategyLab
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-2 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-left transition-colors"
              style={{
                background: isActive ? "var(--secondary)" : "transparent",
                color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                fontSize: "13.5px",
                fontWeight: isActive ? 500 : 400,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
                }
              }}
            >
              <Icon size={15} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-md cursor-pointer transition-colors hover:bg-white/5">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold" style={{ background: "var(--primary)", color: "white" }}>
            AK
          </div>
          <div className="flex-1 min-w-0">
            <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--foreground)" }}>Alex Kim</div>
            <div style={{ fontSize: "11px", color: "var(--muted-foreground)" }}>PM @ Stripe</div>
          </div>
          <ChevronRight size={13} style={{ color: "var(--muted-foreground)" }} />
        </div>
      </div>
    </aside>
  );
}
