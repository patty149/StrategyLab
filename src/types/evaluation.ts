// ─── Scenario ────────────────────────────────────────────────────────────────

export interface ScenarioFinancial {
  label: string;
  value: string;
  delta: string;
}

export interface ScenarioMetric {
  label: string;
  value: string;
  status: "good" | "concern" | "flat";
}

export interface ScenarioStakeholder {
  name: string;
  concern: string;
}

export interface ScenarioData {
  company: string;
  role: string;
  objective: string;
  difficulty: string;
  time: number;
  title: string;
  description: string;
  context: {
    financials: ScenarioFinancial[];
    metrics: ScenarioMetric[];
  };
  constraints: string[];
  stakeholders: ScenarioStakeholder[];
  objectives: string[];
}

// ─── Responses ───────────────────────────────────────────────────────────────

export type SectionId =
  | "diagnosis"
  | "root-causes"
  | "recommendations"
  | "metrics"
  | "tradeoffs"
  | "risks";

export type ResponseMap = Record<SectionId, string>;

// ─── Evaluation ──────────────────────────────────────────────────────────────

export type DimensionKey =
  | "Problem Framing"
  | "Root Cause Analysis"
  | "Prioritization"
  | "Metrics"
  | "Tradeoffs"
  | "Strategic Thinking"
  | "Communication";

export interface DimensionScore {
  dimension: DimensionKey;
  score: number;
  summary: string;
  strengths: string[];
  gaps: string[];
  missed: string | null;
}

export interface BlindSpots {
  ignored_stakeholders: string[];
  ignored_constraints: string[];
  ignored_metrics: string[];
  second_order_effects: string[];
}

export interface RecommendedSim {
  company: string;
  problem: string;
  area: string;
  color: string;
}

export interface ExpertPerspective {
  title: string;
  body: string;
  key_differences: string[];
}

export interface EvaluationResult {
  overall_score: number;
  overall_summary: string;
  dimension_scores: DimensionScore[];
  blind_spots: BlindSpots;
  expert_perspective: ExpertPerspective;
  recommended_next: RecommendedSim[];
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface EvaluateRequest {
  scenario: ScenarioData;
  responses: Partial<ResponseMap>;
  role: string;
}

export interface EvaluateResponse {
  success: true;
  result: EvaluationResult;
}

export interface EvaluateError {
  success: false;
  error: string;
}
