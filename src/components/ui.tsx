import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { BusinessMetrics, ChoiceImpact, RiskLevel, SimulationChoice } from "@/types/simulation";
import { formatRupiah, metricLabels } from "@/lib/simulation";
import { Activity, AlertTriangle, Check, Package, Smile, Star, Wallet } from "lucide-react";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" }) {
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-300 disabled:bg-indigo-300",
    secondary: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus:ring-slate-200 disabled:text-slate-400",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-200 disabled:bg-red-300",
  };
  return (
    <button
      {...props}
      className={`min-h-11 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-4 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

const metricIcons = {
  cash: Wallet,
  stock: Package,
  customerSatisfaction: Smile,
  reputation: Star,
  operations: Activity,
};

export function MetricCard({
  metricKey,
  value,
  previous,
}: {
  metricKey: keyof BusinessMetrics;
  value: number;
  previous?: number;
}) {
  const Icon = metricIcons[metricKey];
  const isCash = metricKey === "cash";
  const display = isCash ? formatRupiah(value) : `${value}/100`;
  const percent = isCash ? Math.min(100, Math.round((value / 20000000) * 100)) : value;
  const delta = previous === undefined ? 0 : value - previous;
  const critical = !isCash && value < 25;
  const healthy = !isCash && value > 80;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{metricLabels[metricKey]}</p>
          <p className="mt-1 text-lg font-bold text-slate-950">{display}</p>
        </div>
        <span className={`rounded-xl p-2 ${critical ? "bg-red-100 text-red-700" : healthy ? "bg-green-100 text-green-700" : "bg-indigo-50 text-indigo-700"}`}>
          <Icon size={19} />
        </span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div
          className={`h-2 rounded-full transition-all ${critical ? "bg-red-600" : healthy ? "bg-green-600" : "bg-indigo-600"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="mt-3 flex min-h-5 items-center justify-between text-xs">
        <span className={critical ? "font-medium text-red-700" : healthy ? "font-medium text-green-700" : "text-slate-500"}>
          {critical ? "Kritis" : healthy ? "Sehat" : "Stabil"}
        </span>
        {previous !== undefined && delta !== 0 && (
          <span className={delta > 0 ? "font-semibold text-green-700" : "font-semibold text-red-700"}>
            {delta > 0 ? "+" : ""}
            {isCash ? formatRupiah(delta) : delta}
          </span>
        )}
      </div>
    </Card>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const map = {
    low: "bg-green-100 text-green-700 ring-green-200",
    medium: "bg-amber-100 text-amber-800 ring-amber-200",
    high: "bg-red-100 text-red-700 ring-red-200",
  };
  const label = { low: "Risiko rendah", medium: "Risiko sedang", high: "Risiko tinggi" };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${map[level]}`}>{label[level]}</span>;
}

export function ImpactBadge({ label, value, cash = false }: { label: string; value: number; cash?: boolean }) {
  if (value === 0) return null;
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${value > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
      {label}: {value > 0 ? "+" : ""}
      {cash ? formatRupiah(value) : value}
    </span>
  );
}

export function ChoiceCard({
  choice,
  selected,
  disabled,
  showImpact,
  onSelect,
}: {
  choice: SimulationChoice;
  selected: boolean;
  disabled?: boolean;
  showImpact?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className={`w-full rounded-2xl border p-4 text-left transition focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-default ${
        selected ? "border-indigo-500 bg-indigo-50 shadow-sm" : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-100 font-bold text-slate-800">{choice.label}</span>
          <div>
            <h3 className="font-semibold text-slate-950">{choice.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{choice.shortDescription}</p>
          </div>
        </div>
        {selected && <Check className="shrink-0 text-indigo-600" size={20} />}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RiskBadge level={choice.riskLevel} />
        {showImpact && (
          <>
            <ImpactBadge label="Kas" value={choice.impact.cash} cash />
            <ImpactBadge label="Stok" value={choice.impact.stock} />
            <ImpactBadge label="Kepuasan" value={choice.impact.customerSatisfaction} />
            <ImpactBadge label="Reputasi" value={choice.impact.reputation} />
            <ImpactBadge label="Operasional" value={choice.impact.operations} />
          </>
        )}
      </div>
    </button>
  );
}

export function MetricsGrid({ metrics, previous }: { metrics: BusinessMetrics; previous?: BusinessMetrics }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
      {(Object.keys(metrics) as (keyof BusinessMetrics)[]).map((key) => (
        <MetricCard key={key} metricKey={key} value={metrics[key]} previous={previous?.[key]} />
      ))}
    </div>
  );
}

export function ImpactList({ impact }: { impact: ChoiceImpact }) {
  return (
    <div className="flex flex-wrap gap-2">
      <ImpactBadge label="Kas" value={impact.cash} cash />
      <ImpactBadge label="Stok" value={impact.stock} />
      <ImpactBadge label="Kepuasan" value={impact.customerSatisfaction} />
      <ImpactBadge label="Reputasi" value={impact.reputation} />
      <ImpactBadge label="Operasional" value={impact.operations} />
    </div>
  );
}

export function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "warning" | "success" }) {
  const styles = {
    info: "border-indigo-200 bg-indigo-50 text-indigo-950",
    warning: "border-amber-200 bg-amber-50 text-amber-950",
    success: "border-green-200 bg-green-50 text-green-950",
  };
  return (
    <div className={`flex gap-3 rounded-2xl border p-4 text-sm leading-6 ${styles[tone]}`}>
      <AlertTriangle className="mt-0.5 shrink-0" size={18} />
      <div>{children}</div>
    </div>
  );
}

export function ConfirmationDialog({
  open,
  title,
  description,
  confirmLabel = "Konfirmasi",
  cancelLabel = "Batal",
  danger,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <Card className="w-full max-w-md">
        <h2 id="dialog-title" className="text-xl font-bold">{title}</h2>
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </Card>
    </div>
  );
}
