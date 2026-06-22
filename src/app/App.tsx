import { useEffect, useState } from "react";
import { Landing } from "./components/Landing";
import { SimulationSetup } from "./components/SimulationSetup";
import { ScenarioWorkspace } from "./components/ScenarioWorkspace";
import { AIEvaluation } from "./components/AIEvaluation";
import { LearningDashboard } from "./components/LearningDashboard";
import { SimulationLibrary } from "./components/SimulationLibrary";
import { SimulationProvider } from "../context/SimulationContext";

type Page =
  | "landing"
  | "setup"
  | "simulation"
  | "evaluation"
  | "dashboard"
  | "library"
  | "learning"
  | "progress"
  | "settings";

export default function App() {
  const [page, setPage] = useState<Page>("landing");

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  }, []);

  const navigate = (p: string) => {
    setPage(p as Page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // navigateToEvaluation is a stable callback passed into SimulationProvider
  // so the context can trigger navigation after submit without importing navigate
  const navigateToEvaluation = () => navigate("evaluation");

  return (
    <SimulationProvider onNavigateToEvaluation={navigateToEvaluation}>
      <div style={{ minHeight: "100vh", background: "var(--background)" }}>
        {page === "landing"    && <Landing onNavigate={navigate} />}
        {page === "setup"      && <SimulationSetup onNavigate={navigate} />}
        {page === "simulation" && <ScenarioWorkspace onNavigate={navigate} />}
        {page === "evaluation" && <AIEvaluation onNavigate={navigate} />}
        {page === "dashboard"  && <LearningDashboard onNavigate={navigate} />}
        {page === "library"    && <SimulationLibrary onNavigate={navigate} />}
        {page === "learning"   && <LearningDashboard onNavigate={navigate} />}
        {page === "progress"   && <LearningDashboard onNavigate={navigate} />}
        {page === "settings"   && <LearningDashboard onNavigate={navigate} />}
      </div>
    </SimulationProvider>
  );
}
