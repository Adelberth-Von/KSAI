import type { BusinessMetrics } from "@/types/simulation";

export type BusinessStyleId = "hemat" | "premium" | "komunitas";
export type AvatarId = "barista" | "planner" | "maker";
export type EventType =
  | "masalah"
  | "kesempatan"
  | "konsekuensi"
  | "mendadak"
  | "strategis"
  | "laporan";
export type Urgency = "rendah" | "sedang" | "tinggi";
export type StrategyType =
  | "hemat-kas"
  | "jaga-kualitas"
  | "lindungi-pelanggan"
  | "risiko-pertumbuhan"
  | "jaga-pegawai"
  | "tingkatkan-kapasitas"
  | "tunda"
  | "negosiasi"
  | "eksperimen"
  | "akar-masalah"
  | "jangka-pendek"
  | "jangka-panjang"
  | "tolak-peluang"
  | "terima-bersyarat"
  | "ubah-proses";

export type PixelExpression = "netral" | "senang" | "khawatir" | "kecewa" | "terkejut";

export type Actor = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  speakingStyle: string;
  relevantCategories: string[];
};

export type BusinessContext = {
  businessType: string;
  productType: string;
  unitName: string;
  supplierName: string;
  employeeRole: string;
  customerSegment: string;
  locationType: string;
};

export type DeferredEvent = {
  id: string;
  sourceScenarioId: string;
  triggerWeek: number;
  triggerCondition?: string;
  probability: number;
  effect: BusinessMetrics;
  narrative: string;
  resolved: boolean;
  flag?: string;
};

export type ConditionalRule = {
  metric: keyof BusinessMetrics;
  operator: "<" | ">=";
  value: number;
  impact: BusinessMetrics;
  narrative: string;
};

export type GeneratedChoice = {
  id: string;
  title: string;
  summary: string;
  strategyType: StrategyType;
  tone: "agresif" | "hati-hati" | "seimbang" | "jangka panjang";
  immediateImpact: BusinessMetrics;
  conditionalRules: ConditionalRule[];
  deferredEffect?: Omit<DeferredEvent, "id" | "sourceScenarioId" | "resolved">;
  persistentFlag?: string;
  resultNarrative: string;
  actorReaction: string;
  learningPoint: {
    concept: string;
    explanation: string;
    example: string;
    tip: string;
  };
};

export type ScenarioTemplate = {
  id: string;
  category: string;
  eventTypes: EventType[];
  actorIds: string[];
  triggerTypes: string[];
  titleTemplates: string[];
  descriptionTemplates: string[];
  constraintTypes: string[];
  strategySets: StrategyType[][];
  educationalConcepts: string[];
  tags: string[];
};

export type GeneratedScenario = {
  id: string;
  seed: string;
  signature: string;
  week: number;
  category: string;
  eventType: EventType;
  actor: Actor;
  title: string;
  description: string;
  urgency: Urgency;
  choices: GeneratedChoice[];
  generationMetadata: {
    templateId: string;
    triggerType: string;
    constraintType: string;
    modifier: string;
    businessStateTier: string;
  };
  triggeredByFlag?: string;
  createdAt: string;
};

export type GameDecision = {
  week: number;
  scenarioId: string;
  scenarioTitle: string;
  signature: string;
  selectedChoiceId: string;
  selectedChoiceTitle: string;
  strategyType: StrategyType;
  metricsBefore: BusinessMetrics;
  metricsAfter: BusinessMetrics;
  immediateImpact: BusinessMetrics;
  conditionalImpact: BusinessMetrics;
  note?: string;
  resultNarrative: string;
  actorReaction: string;
  flagsAdded: string[];
  deferredEventIds: string[];
};

export type Upgrade = {
  id: string;
  title: string;
  description: string;
  cost: number;
  effectLabel: string;
  unlockFlag: string;
  metricBoost: BusinessMetrics;
};

export type Objective = {
  id: string;
  label: string;
  completed: boolean;
  bonus?: boolean;
};

export type GameEnding = {
  id: string;
  title: string;
  description: string;
  tone: "baik" | "campuran" | "gagal";
};

export type GameSession = {
  schemaVersion: 2;
  sessionId: string;
  seed: string;
  playerName: string;
  businessName: string;
  businessType: string;
  businessStyle: BusinessStyleId;
  ownerAvatar: AvatarId;
  currentWeek: number;
  status: "in_progress" | "completed" | "failed";
  businessMetrics: BusinessMetrics;
  generatedScenarios: GeneratedScenario[];
  generatedScenarioIds: string[];
  generatedScenarioSignatures: string[];
  activeFlags: string[];
  deferredEvents: DeferredEvent[];
  decisions: GameDecision[];
  upgrades: string[];
  objectives: Objective[];
  characterRelationships: Record<string, number>;
  ending?: GameEnding;
  finalScore?: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  seenScenarioTexts: string[];
  seriousComplaints: number;
  largeOrderCompleted: boolean;
};
