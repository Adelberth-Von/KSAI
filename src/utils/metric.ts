import type { BusinessMetrics } from "@/types/simulation";

export type MetricTier = "critical" | "low" | "stable" | "good" | "excellent";

export function clampMetric(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function clampMetrics(metrics: BusinessMetrics): BusinessMetrics {
  return {
    cash: Math.max(0, Math.round(metrics.cash)),
    stock: clampMetric(metrics.stock),
    customerSatisfaction: clampMetric(metrics.customerSatisfaction),
    reputation: clampMetric(metrics.reputation),
    operations: clampMetric(metrics.operations),
  };
}

export function getMetricTier(value: number): MetricTier {
  if (value <= 24) return "critical";
  if (value <= 44) return "low";
  if (value <= 69) return "stable";
  if (value <= 84) return "good";
  return "excellent";
}

export function addMetrics(left: BusinessMetrics, right: BusinessMetrics) {
  return clampMetrics({
    cash: left.cash + right.cash,
    stock: left.stock + right.stock,
    customerSatisfaction: left.customerSatisfaction + right.customerSatisfaction,
    reputation: left.reputation + right.reputation,
    operations: left.operations + right.operations,
  });
}

export function sumImpact(left: BusinessMetrics, right: BusinessMetrics): BusinessMetrics {
  return {
    cash: left.cash + right.cash,
    stock: left.stock + right.stock,
    customerSatisfaction: left.customerSatisfaction + right.customerSatisfaction,
    reputation: left.reputation + right.reputation,
    operations: left.operations + right.operations,
  };
}

export const zeroImpact: BusinessMetrics = {
  cash: 0,
  stock: 0,
  customerSatisfaction: 0,
  reputation: 0,
  operations: 0,
};
