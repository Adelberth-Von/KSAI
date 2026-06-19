export type BusinessMetrics = {
  cash: number;
  stock: number;
  customerSatisfaction: number;
  reputation: number;
  operations: number;
};

export type ChoiceImpact = BusinessMetrics;

export type RiskLevel = "low" | "medium" | "high";

export type SimulationChoice = {
  id: string;
  label: string;
  title: string;
  shortDescription: string;
  riskLevel: RiskLevel;
  impact: ChoiceImpact;
  resultExplanation: string;
  positiveImpact: string;
  negativeImpact: string;
  indirectImpact: string;
};

export type SimulationScenario = {
  id: string;
  round: number;
  category: string;
  title: string;
  description: string;
  concept: string;
  tip: string;
  choices: SimulationChoice[];
};

export type DecisionHistory = {
  scenarioId: string;
  round: number;
  scenarioTitle: string;
  selectedChoiceId: string;
  selectedChoiceTitle: string;
  metricsBefore: BusinessMetrics;
  metricsAfter: BusinessMetrics;
  impact: ChoiceImpact;
  note?: string;
  status: "positif" | "netral" | "berisiko";
};

export type SimulationStatus = "not_started" | "in_progress" | "completed" | "failed";

export type SimulationSession = {
  id: string;
  playerName: string;
  businessName: string;
  businessType: string;
  startedAt: string;
  completedAt?: string;
  currentRound: number;
  status: SimulationStatus;
  metrics: BusinessMetrics;
  decisions: DecisionHistory[];
  finalScore?: number;
  resultCategory?: string;
  managementStyle?: string;
  failureReason?: string;
};

export type LearningMaterial = {
  id: string;
  title: string;
  description: string;
  icon: string;
  readTime: string;
  content: string;
  example: string;
  commonMistake: string;
  practicalTip: string;
};
