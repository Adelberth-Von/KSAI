import type {
  BusinessMetrics,
  ChoiceImpact,
  DecisionHistory,
  SimulationChoice,
  SimulationSession,
} from "@/types/simulation";

export const INITIAL_METRICS: BusinessMetrics = {
  cash: 15000000,
  stock: 70,
  customerSatisfaction: 65,
  reputation: 55,
  operations: 70,
};

export const clamp = (value: number, min = 0, max = 100) =>
  Math.min(max, Math.max(min, value));

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export function applyImpact(metrics: BusinessMetrics, impact: ChoiceImpact): BusinessMetrics {
  return {
    cash: Math.max(0, metrics.cash + impact.cash),
    stock: clamp(metrics.stock + impact.stock),
    customerSatisfaction: clamp(metrics.customerSatisfaction + impact.customerSatisfaction),
    reputation: clamp(metrics.reputation + impact.reputation),
    operations: clamp(metrics.operations + impact.operations),
  };
}

export function getFailureReason(metrics: BusinessMetrics) {
  if (metrics.cash <= 0) return "Kas habis sehingga usaha tidak dapat membayar kebutuhan operasional.";
  if (metrics.reputation <= 0) return "Reputasi turun ke titik kritis sehingga kepercayaan pelanggan hilang.";
  if (metrics.operations <= 0) return "Operasional berhenti sehingga usaha tidak mampu melayani pesanan.";
  return undefined;
}

export function calculateScore(metrics: BusinessMetrics) {
  const cashScore = clamp(Math.round((metrics.cash / 20000000) * 100));
  return Math.round(
    cashScore * 0.25 +
      metrics.stock * 0.15 +
      metrics.customerSatisfaction * 0.22 +
      metrics.reputation * 0.2 +
      metrics.operations * 0.18,
  );
}

export function getResultCategory(score: number) {
  if (score >= 85) return "Pemilik Usaha Tangguh";
  if (score >= 70) return "Pengelola Stabil";
  if (score >= 55) return "Masih Perlu Penguatan";
  return "Butuh Strategi Baru";
}

export function getManagementStyle(decisions: DecisionHistory[]) {
  const risky = decisions.filter((decision) => decision.status === "berisiko").length;
  const positive = decisions.filter((decision) => decision.status === "positif").length;
  const cashMindful = decisions.filter((decision) => decision.impact.cash >= 0).length;
  if (risky >= 4) return "Berani mengambil risiko";
  if (positive >= 6) return "Seimbang dan berorientasi pelanggan";
  if (cashMindful >= 7) return "Hati-hati menjaga kas";
  return "Eksploratif dan adaptif";
}

export function getDecisionStatus(choice: SimulationChoice) {
  const total =
    choice.impact.stock +
    choice.impact.customerSatisfaction +
    choice.impact.reputation +
    choice.impact.operations +
    choice.impact.cash / 400000;
  if (choice.riskLevel === "high" || total < -7) return "berisiko" as const;
  if (total > 5) return "positif" as const;
  return "netral" as const;
}

export function createSession(playerName: string, businessName: string): SimulationSession {
  return {
    id: crypto.randomUUID(),
    playerName,
    businessName,
    businessType: "Kedai Kopi",
    startedAt: new Date().toISOString(),
    currentRound: 1,
    status: "in_progress",
    metrics: INITIAL_METRICS,
    decisions: [],
  };
}

export function finishSession(session: SimulationSession, status: "completed" | "failed") {
  const finalScore = calculateScore(session.metrics);
  return {
    ...session,
    status,
    completedAt: new Date().toISOString(),
    finalScore,
    resultCategory: getResultCategory(finalScore),
    managementStyle: getManagementStyle(session.decisions),
    failureReason: status === "failed" ? getFailureReason(session.metrics) : undefined,
  };
}

export function strongestMetric(metrics: BusinessMetrics) {
  const entries = metricEntries(metrics).filter(([key]) => key !== "cash");
  return entries.sort((a, b) => b[1] - a[1])[0];
}

export function weakestMetric(metrics: BusinessMetrics) {
  const entries = metricEntries(metrics).filter(([key]) => key !== "cash");
  return entries.sort((a, b) => a[1] - b[1])[0];
}

export function metricEntries(metrics: BusinessMetrics): [keyof BusinessMetrics, number][] {
  return Object.entries(metrics) as [keyof BusinessMetrics, number][];
}

export const metricLabels: Record<keyof BusinessMetrics, string> = {
  cash: "Kas",
  stock: "Stok",
  customerSatisfaction: "Kepuasan pelanggan",
  reputation: "Reputasi",
  operations: "Operasional",
};
