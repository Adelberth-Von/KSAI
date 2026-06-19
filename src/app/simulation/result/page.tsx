"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EndingScreen } from "@/components/game/GamePanels";
import { PixelScene } from "@/components/game/PixelScene";
import { GameHUD } from "@/components/game/GameHUD";
import { Card } from "@/components/ui";
import type { GameSession } from "@/game/types/game";
import { loadGameHistory } from "@/game/storage/game-storage";
import { formatRupiah } from "@/lib/simulation";

export default function ResultPage() {
  const [session, setSession] = useState<GameSession | null | undefined>(undefined);

  useEffect(() => {
    const id = window.setTimeout(() => setSession(loadGameHistory()[0] ?? null), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (session === undefined) {
    return <div className="page-shell"><Card>Memuat ending...</Card></div>;
  }

  if (session === null) {
    return (
      <div className="page-shell">
        <Card>
          <h1 className="text-2xl font-bold">Belum ada ending</h1>
          <Link href="/business" className="btn-link-primary mt-5">Mulai Permainan</Link>
        </Card>
      </div>
    );
  }

  return <ResultView session={session} />;
}

export function ResultView({ session }: { session: GameSession }) {
  return (
    <div className="page-shell">
      <div className="game-frame">
        <EndingScreen session={session} />
        <div className="game-main">
          <PixelScene session={session} resultMode />
          <Card>
            <h2 className="text-2xl font-bold">Timeline Keputusan</h2>
            <div className="mt-5 grid gap-3">
              {session.decisions.map((decision) => (
                <div key={`${decision.week}-${decision.selectedChoiceId}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-bold text-indigo-700">Minggu {decision.week}</p>
                  <h3 className="mt-1 font-bold">{decision.scenarioTitle}</h3>
                  <p className="mt-1 text-sm text-slate-600">Keputusan: {decision.selectedChoiceTitle}</p>
                  <p className="mt-2 text-sm text-slate-600">{decision.resultNarrative}</p>
                  {decision.note && <p className="mt-2 text-sm italic text-slate-500">Catatan: {decision.note}</p>}
                </div>
              ))}
            </div>
          </Card>
        </div>
        <GameHUD metrics={session.businessMetrics} />
        <div className="game-bottom">
          <Card>
            <h2 className="text-xl font-bold">Ringkasan</h2>
            <p className="mt-2 text-sm text-slate-600">Seed: {session.seed}</p>
            <p className="mt-2 text-sm text-slate-600">Kas akhir: {formatRupiah(session.businessMetrics.cash)}</p>
            <p className="mt-2 text-sm text-slate-600">Upgrade dimiliki: {session.upgrades.length}</p>
          </Card>
          <Card>
            <h2 className="text-xl font-bold">Target</h2>
            <div className="mt-3 grid gap-2 text-sm">
              {session.objectives.map((objective) => (
                <span key={objective.id}>{objective.completed ? "OK" : "--"} {objective.label}</span>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-xl font-bold">Aksi</h2>
            <div className="mt-4 grid gap-2">
              <Link href={`/setup?seed=${encodeURIComponent(session.seed)}`} className="btn-link-primary">Replay Seed Sama</Link>
              <Link href="/setup" className="btn-link-secondary">Seed Baru</Link>
              <Link href="/history" className="btn-link-secondary">Lihat Riwayat</Link>
              <button onClick={() => window.print()} className="btn-link-secondary">Unduh Ringkasan</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
