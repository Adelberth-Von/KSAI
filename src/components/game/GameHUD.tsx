import { Activity, Package, Smile, Star, Wallet } from "lucide-react";
import type { BusinessMetrics } from "@/types/simulation";
import { formatRupiah, metricLabels } from "@/lib/simulation";
import { getMetricTier } from "@/utils/metric";

const icons = {
  cash: Wallet,
  stock: Package,
  customerSatisfaction: Smile,
  reputation: Star,
  operations: Activity,
};

export function GameHUD({ metrics, previous }: { metrics: BusinessMetrics; previous?: BusinessMetrics }) {
  return (
    <div className="game-hud" aria-label="HUD indikator usaha">
      {(Object.keys(metrics) as (keyof BusinessMetrics)[]).map((key) => {
        const Icon = icons[key];
        const tier = key === "cash" ? (metrics.cash < 5000000 ? "critical" : metrics.cash < 10000000 ? "low" : "good") : getMetricTier(metrics[key]);
        const delta = previous ? metrics[key] - previous[key] : 0;
        const value = key === "cash" ? formatRupiah(metrics.cash) : `${metrics[key]}/100`;
        const percent =
          key === "cash"
            ? Math.min(100, Math.round((metrics.cash / 20000000) * 100))
            : metrics[key];
        return (
          <div key={key} className={`hud-chip tier-${tier}`}>
            <div className="hud-chip-head">
              <Icon size={18} />
              <div>
                <span>{metricLabels[key]}</span>
                <strong>{value}</strong>
              </div>
              {delta !== 0 && <em className={delta > 0 ? "plus" : "minus"}>{delta > 0 ? "+" : ""}{key === "cash" ? formatRupiah(delta) : delta}</em>}
            </div>
            <div className="hud-bar" aria-hidden="true">
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
