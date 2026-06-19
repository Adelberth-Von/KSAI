"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pause, RotateCcw } from "lucide-react";
import { CharacterDialogue } from "@/components/game/CharacterDialogue";
import { GameHUD } from "@/components/game/GameHUD";
import {
  ActiveEffectPanel,
  DecisionCard,
  DecisionResult,
  ObjectivePanel,
  PauseModal,
  UpgradePanel,
  WeeklyReport,
} from "@/components/game/GamePanels";
import { PixelScene } from "@/components/game/PixelScene";
import { Button, Card, ConfirmationDialog } from "@/components/ui";
import {
  applyOutcome,
  buyUpgrade,
  finishGame,
  getCurrentScenario,
  getFailureReason,
  processDeferredEvents,
} from "@/game/engine/game-engine";
import {
  clearCurrentGameSession,
  loadCurrentSession,
  loadGameSettings,
  saveCompletedSession,
  saveCurrentSession,
  saveGameSettings,
} from "@/game/storage/game-storage";
import type { GameDecision, GameSession, GeneratedChoice } from "@/game/types/game";

export default function SimulationPage() {
  const router = useRouter();
  const [session, setSession] = useState<GameSession | null | undefined>(undefined);
  const [selectedId, setSelectedId] = useState("");
  const [confirmedChoice, setConfirmedChoice] = useState<GeneratedChoice | null>(null);
  const [latestDecision, setLatestDecision] = useState<GameDecision | null>(null);
  const [note, setNote] = useState("");
  const [weeklyNarratives, setWeeklyNarratives] = useState<string[]>([]);
  const [showWeeklyReport, setShowWeeklyReport] = useState(false);
  const [showMidEvaluation, setShowMidEvaluation] = useState(false);
  const [pauseOpen, setPauseOpen] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [settings, setSettings] = useState({ animations: true, sound: false });

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSession(loadCurrentSession());
      setSettings(loadGameSettings());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = settings.animations ? "on" : "off";
  }, [settings.animations]);

  const scenario = useMemo(() => (session ? getCurrentScenario(session) : undefined), [session]);
  const selectedChoice = scenario?.choices.find((choice) => choice.id === selectedId);

  if (session === undefined) {
    return (
      <div className="page-shell">
        <Card>Memuat game...</Card>
      </div>
    );
  }

  if (session === null) {
    router.replace("/setup");
    return null;
  }

  if (!scenario) {
    const finished = finishGame(session);
    saveCompletedSession(finished);
    clearCurrentGameSession();
    router.replace("/simulation/result");
    return null;
  }

  function persist(next: GameSession) {
    setSession(next);
    saveCurrentSession(next);
  }

  function confirmDecision() {
    if (!session || !scenario || !selectedChoice) return;
    const next = applyOutcome(session, scenario, selectedChoice, note.trim());
    const decision = next.decisions.at(-1)!;
    persist(next);
    setConfirmedChoice(selectedChoice);
    setLatestDecision(decision);
  }

  function finishOrContinue() {
    if (!session) return;
    const failureReason = getFailureReason(session.businessMetrics);
    if (failureReason || session.currentWeek >= 10) {
      const finished = finishGame(session);
      saveCompletedSession(finished);
      clearCurrentGameSession();
      router.push("/simulation/result");
      return;
    }
    const advanced = { ...session, currentWeek: session.currentWeek + 1, updatedAt: new Date().toISOString() };
    const processed = processDeferredEvents(advanced);
    persist(processed.session);
    setWeeklyNarratives(processed.narratives);
    setShowWeeklyReport(true);
    if (processed.session.currentWeek === 6) setShowMidEvaluation(true);
    setSelectedId("");
    setConfirmedChoice(null);
    setLatestDecision(null);
    setNote("");
  }

  const targetCount = session.objectives.filter((objective) => objective.completed).length;
  const previous = latestDecision?.metricsBefore;

  return (
    <div className="page-shell">
      <div className="game-frame">
        <div className="game-topbar">
          <div>
            <strong>{session.businessName}</strong>
            <span>Minggu {session.currentWeek}/10 - Target {targetCount}/{session.objectives.length}</span>
          </div>
          <div className="topbar-actions">
            <Button variant="secondary" onClick={() => setPauseOpen(true)}><Pause size={16} /> Pause</Button>
            <Button variant="danger" onClick={() => setConfirmRestart(true)}><RotateCcw size={16} /> Ulang</Button>
          </div>
        </div>

        <div className="game-main">
          <PixelScene session={session} scenario={scenario} resultMode={Boolean(confirmedChoice)} />
          <section className="game-side">
            <CharacterDialogue
              actor={scenario.actor}
              expression={confirmedChoice ? "senang" : scenario.urgency === "tinggi" ? "terkejut" : "khawatir"}
              label={`${scenario.eventType} - ${scenario.category}`}
              text={confirmedChoice && latestDecision ? latestDecision.actorReaction : scenario.description}
            />

            <Card className="scenario-card-game">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-indigo-700">{scenario.generationMetadata.modifier}</p>
              <h1 className="mt-2 text-2xl font-bold">{scenario.title}</h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Urgensi {scenario.urgency}. Kendala utama: {scenario.generationMetadata.constraintType}.
              </p>
            </Card>

            <div className="decision-stack">
              {scenario.choices.map((choice) => (
                <DecisionCard
                  key={choice.id}
                  choice={choice}
                  selected={selectedId === choice.id}
                  locked={Boolean(confirmedChoice)}
                  showImpact={Boolean(confirmedChoice)}
                  onSelect={() => setSelectedId(choice.id)}
                />
              ))}
            </div>

            {!confirmedChoice ? (
              <>
                <label className="note-field">
                  <span>Kenapa kamu memilih tindakan ini?</span>
                  <textarea maxLength={150} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Catatan opsional..." />
                  <small>{note.length}/150</small>
                </label>
                <Button disabled={!selectedChoice} onClick={confirmDecision}>Konfirmasi Keputusan</Button>
              </>
            ) : latestDecision && confirmedChoice ? (
              <DecisionResult decision={latestDecision} choice={confirmedChoice} onContinue={finishOrContinue} />
            ) : null}
          </section>
        </div>

        <GameHUD metrics={session.businessMetrics} previous={previous} />

        <div className="game-bottom">
          <ActiveEffectPanel session={session} />
          <ObjectivePanel objectives={session.objectives} />
          <UpgradePanel
            session={session}
            onBuy={(upgradeId) => {
              const next = buyUpgrade(session, upgradeId);
              persist(next);
            }}
          />
        </div>
      </div>

      {showWeeklyReport && (
        <div className="game-modal">
          <Card className="max-w-xl">
            <WeeklyReport session={session} narratives={weeklyNarratives} />
            <Button className="mt-5" onClick={() => setShowWeeklyReport(false)}>Mulai Minggu {session.currentWeek}</Button>
          </Card>
        </div>
      )}

      {showMidEvaluation && (
        <div className="game-modal">
          <Card className="max-w-xl">
            <h2 className="text-2xl font-bold">Evaluasi Tengah Permainan</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Kamu sudah melewati 5 minggu. Cek target bonus, efek aktif, dan upgrade sebelum mengambil risiko lebih besar.
            </p>
            <Button className="mt-5" onClick={() => setShowMidEvaluation(false)}>Lanjutkan</Button>
          </Card>
        </div>
      )}

      <PauseModal
        open={pauseOpen}
        animations={settings.animations}
        sound={settings.sound}
        onClose={() => setPauseOpen(false)}
        onSettings={(next) => {
          setSettings(next);
          saveGameSettings(next);
        }}
        onRestart={() => setConfirmRestart(true)}
      />

      <ConfirmationDialog
        open={confirmRestart}
        title="Mulai ulang permainan?"
        description="Progress aktif akan dihapus. Riwayat permainan yang sudah selesai tetap aman."
        confirmLabel="Mulai Ulang"
        danger
        onCancel={() => setConfirmRestart(false)}
        onConfirm={() => {
          clearCurrentGameSession();
          router.push("/setup");
        }}
      />
    </div>
  );
}
