import Link from "next/link";
import type { GameDecision, GameSession, GeneratedChoice, Objective } from "@/game/types/game";
import type { BusinessMetrics } from "@/types/simulation";
import { upgrades } from "@/data/game/upgrades";
import { formatRupiah, metricLabels } from "@/lib/simulation";
import { Button, Card, ImpactList } from "@/components/ui";

export function ObjectivePanel({ objectives }: { objectives: Objective[] }) {
  return (
    <div className="pixel-panel">
      <h3>Target</h3>
      <div className="objective-list">
        {objectives.map((objective) => (
          <span key={objective.id} className={objective.completed ? "done" : ""}>
            {objective.completed ? "OK" : "--"} {objective.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ActiveEffectPanel({ session }: { session: GameSession }) {
  return (
    <div className="pixel-panel">
      <h3>Efek Aktif</h3>
      <div className="tag-list">
        {session.activeFlags.length === 0 ? <span>Belum ada efek.</span> : session.activeFlags.map((flag) => <span key={flag}>{flag.replaceAll("_", " ")}</span>)}
      </div>
    </div>
  );
}

export function DecisionCard({
  choice,
  selected,
  locked,
  showImpact,
  onSelect,
}: {
  choice: GeneratedChoice;
  selected: boolean;
  locked: boolean;
  showImpact: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      disabled={locked}
      className={`game-choice ${selected ? "selected" : ""}`}
      onClick={onSelect}
    >
      <span className="choice-tone">{choice.tone}</span>
      <strong>{choice.title}</strong>
      <span>{choice.summary}</span>
      {showImpact && <ImpactList impact={choice.immediateImpact} />}
    </button>
  );
}

export function DecisionResult({
  decision,
  choice,
  onContinue,
}: {
  decision: GameDecision;
  choice: GeneratedChoice;
  onContinue: () => void;
}) {
  return (
    <div className="result-panel">
      <h3>Reaksi dan Konsekuensi</h3>
      <p>{decision.actorReaction}</p>
      <p>{decision.resultNarrative}</p>
      <div className="result-grid">
        <div>
          <strong>Dampak langsung</strong>
          <ImpactList impact={decision.immediateImpact} />
        </div>
        <div>
          <strong>Dampak bersyarat</strong>
          <ImpactList impact={decision.conditionalImpact} />
          {Object.values(decision.conditionalImpact).every((value) => value === 0) && <span className="muted">Tidak ada perubahan tambahan.</span>}
        </div>
      </div>
      {decision.flagsAdded.length > 0 && <p className="effect-new">Efek baru: {decision.flagsAdded.map((flag) => flag.replaceAll("_", " ")).join(", ")}</p>}
      <div className="lesson-card">
        <strong>Pelajaran Bisnis: {choice.learningPoint.concept}</strong>
        <p>{choice.learningPoint.explanation}</p>
        <p>Contoh: {choice.learningPoint.example}</p>
        <p>Tips: {choice.learningPoint.tip}</p>
        <Link href="/learn">Pelajari lebih lanjut</Link>
      </div>
      <Button onClick={onContinue}>Lanjut</Button>
    </div>
  );
}

export function UpgradePanel({ session, onBuy }: { session: GameSession; onBuy: (upgradeId: string) => void }) {
  return (
    <div className="pixel-panel">
      <h3>Upgrade Kedai</h3>
      <div className="upgrade-grid">
        {upgrades.map((upgrade) => {
          const owned = session.upgrades.includes(upgrade.id);
          return (
            <button
              key={upgrade.id}
              type="button"
              disabled={owned || session.businessMetrics.cash < upgrade.cost}
              onClick={() => onBuy(upgrade.id)}
              className="upgrade-card"
            >
              <strong>{owned ? "Dimiliki: " : ""}{upgrade.title}</strong>
              <span>{upgrade.description}</span>
              <em>{formatRupiah(upgrade.cost)} - {upgrade.effectLabel}</em>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function WeeklyReport({ session, narratives }: { session: GameSession; narratives: string[] }) {
  const latest = session.decisions.at(-1);
  return (
    <div className="pixel-panel">
      <h3>Laporan Akhir Minggu</h3>
      {latest && <p>Keputusan utama: <strong>{latest.selectedChoiceTitle}</strong>.</p>}
      {narratives.map((narrative) => <p key={narrative}>{narrative}</p>)}
      <p>Kas saat ini {formatRupiah(session.businessMetrics.cash)}. Target selesai: {session.objectives.filter((item) => item.completed).length}/{session.objectives.length}.</p>
    </div>
  );
}

export function EndingScreen({ session }: { session: GameSession }) {
  return (
    <div className={`ending-screen tone-${session.ending?.tone ?? "campuran"}`}>
      <h1>{session.ending?.title ?? "Simulasi Selesai"}</h1>
      <p>{session.ending?.description}</p>
      <div className="ending-score">Skor akhir {session.finalScore ?? 0}</div>
      <div className="ending-metrics">
        {(Object.keys(session.businessMetrics) as (keyof BusinessMetrics)[]).map((key) => (
          <span key={key}>{metricLabels[key]}: {key === "cash" ? formatRupiah(session.businessMetrics.cash) : session.businessMetrics[key]}</span>
        ))}
      </div>
    </div>
  );
}

export function PauseModal({
  open,
  animations,
  sound,
  onClose,
  onSettings,
  onRestart,
}: {
  open: boolean;
  animations: boolean;
  sound: boolean;
  onClose: () => void;
  onSettings: (settings: { animations: boolean; sound: boolean }) => void;
  onRestart: () => void;
}) {
  if (!open) return null;
  return (
    <div className="game-modal" role="dialog" aria-modal="true">
      <Card className="max-w-md">
        <h2 className="text-2xl font-bold">Pause</h2>
        <label className="mt-5 flex items-center gap-3">
          <input type="checkbox" checked={animations} onChange={(event) => onSettings({ animations: event.target.checked, sound })} />
          Animasi
        </label>
        <label className="mt-3 flex items-center gap-3">
          <input type="checkbox" checked={sound} onChange={(event) => onSettings({ animations, sound: event.target.checked })} />
          Suara
        </label>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={onClose}>Lanjut</Button>
          <Button variant="danger" onClick={onRestart}>Mulai Ulang</Button>
        </div>
      </Card>
    </div>
  );
}
