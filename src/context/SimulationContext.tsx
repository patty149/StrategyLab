import { createContext, useCallback, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";
import type {
  EvaluationResult,
  ResponseMap,
  ScenarioData,
  SectionId,
} from "../types/evaluation";

// ─── Types ────────────────────────────────────────────────────────────────────

export type EvaluationStatus = "idle" | "loading" | "success" | "error";

interface SimulationSetup {
  role: string;
  company: string;
  objective: string;
  difficulty: string;
}

interface SimulationContextValue {
  // Setup selections
  setup: SimulationSetup | null;
  setSetup: (s: SimulationSetup) => void;

  // The active scenario (injected from ScenarioWorkspace for now)
  scenario: ScenarioData | null;
  setScenario: (s: ScenarioData) => void;

  // User's written responses
  responses: Partial<ResponseMap>;
  setResponse: (section: SectionId, text: string) => void;
  clearResponses: () => void;

  // Evaluation result
  evaluationResult: EvaluationResult | null;
  evaluationStatus: EvaluationStatus;
  evaluationError: string | null;

  // Submit trigger — called from ScenarioWorkspace
  submitForEvaluation: () => Promise<void>;

  // Manual retry from the error state
  retryEvaluation: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const SimulationContext = createContext<SimulationContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface SimulationProviderProps {
  children: ReactNode;
  onNavigateToEvaluation: () => void;
}

export function SimulationProvider({
  children,
  onNavigateToEvaluation,
}: SimulationProviderProps) {
  const [setup, setSetup] = useState<SimulationSetup | null>(null);
  const [scenario, setScenario] = useState<ScenarioData | null>(null);
  const [responses, setResponses] = useState<Partial<ResponseMap>>({});
  const [evaluationResult, setEvaluationResult] =
    useState<EvaluationResult | null>(null);
  const [evaluationStatus, setEvaluationStatus] =
    useState<EvaluationStatus>("idle");
  const [evaluationError, setEvaluationError] = useState<string | null>(null);

  // Keep a stable ref to the latest scenario + responses for the retry path
  // without needing them as deps in the callback
  const latestPayload = useRef<{
    scenario: ScenarioData | null;
    responses: Partial<ResponseMap>;
    role: string;
  }>({ scenario: null, responses: {}, role: "" });

  const setResponse = useCallback((section: SectionId, text: string) => {
    setResponses((prev) => ({ ...prev, [section]: text }));
  }, []);

  const clearResponses = useCallback(() => {
    setResponses({});
    setEvaluationResult(null);
    setEvaluationStatus("idle");
    setEvaluationError(null);
  }, []);

  const callEvaluateAPI = useCallback(async () => {
    const { scenario: s, responses: r, role } = latestPayload.current;

    if (!s) {
      setEvaluationError("No scenario loaded. Please restart the simulation.");
      setEvaluationStatus("error");
      return;
    }

    setEvaluationStatus("loading");
    setEvaluationError(null);

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario: s, responses: r, role }),
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => ({}));
        throw new Error(
          (errorBody as { error?: string }).error ||
            `Server error: ${res.status}`
        );
      }

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Evaluation failed");
      }

      setEvaluationResult(data.result as EvaluationResult);
      setEvaluationStatus("success");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setEvaluationError(message);
      setEvaluationStatus("error");
    }
  }, []);

  const submitForEvaluation = useCallback(async () => {
    // Snapshot latest values into the ref before the async call
    latestPayload.current = {
      scenario,
      responses,
      role: setup?.role ?? "",
    };

    // Navigate immediately so the user sees the loading screen
    onNavigateToEvaluation();

    await callEvaluateAPI();
  }, [scenario, responses, setup, onNavigateToEvaluation, callEvaluateAPI]);

  const retryEvaluation = useCallback(async () => {
    await callEvaluateAPI();
  }, [callEvaluateAPI]);

  return (
    <SimulationContext.Provider
      value={{
        setup,
        setSetup,
        scenario,
        setScenario,
        responses,
        setResponse,
        clearResponses,
        evaluationResult,
        evaluationStatus,
        evaluationError,
        submitForEvaluation,
        retryEvaluation,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useSimulation(): SimulationContextValue {
  const ctx = useContext(SimulationContext);
  if (!ctx) {
    throw new Error("useSimulation must be used within a SimulationProvider");
  }
  return ctx;
}
