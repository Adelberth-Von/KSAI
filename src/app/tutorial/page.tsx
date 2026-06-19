"use client";

import { useRouter } from "next/navigation";
import { actors } from "@/data/game/actors";
import { CharacterDialogue } from "@/components/game/CharacterDialogue";
import { GameHUD } from "@/components/game/GameHUD";
import { PixelScene } from "@/components/game/PixelScene";
import { Button, Card } from "@/components/ui";
import { loadCurrentSession, saveTutorialCompleted } from "@/game/storage/game-storage";
import type { GameSession } from "@/game/types/game";
import { useEffect, useState } from "react";

export default function TutorialPage() {
  const router = useRouter();
  const [session, setSession] = useState<GameSession | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setSession(loadCurrentSession()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const preview = session ?? {
    schemaVersion: 2,
    sessionId: "tutorial",
    seed: "tutorial",
    playerName: "Pemain",
    businessName: "Kopi Pixel",
    businessType: "Kedai Kopi",
    businessStyle: "komunitas",
    ownerAvatar: "barista",
    currentWeek: 1,
    status: "in_progress",
    businessMetrics: { cash: 15000000, stock: 70, customerSatisfaction: 65, reputation: 55, operations: 70 },
    generatedScenarios: [],
    generatedScenarioIds: [],
    generatedScenarioSignatures: [],
    activeFlags: [],
    deferredEvents: [],
    decisions: [],
    upgrades: [],
    objectives: [],
    characterRelationships: {},
    createdAt: "",
    updatedAt: "",
    seenScenarioTexts: [],
    seriousComplaints: 0,
    largeOrderCompleted: false,
  } satisfies GameSession;
  const mentor = actors.find((actor) => actor.id === "mentor")!;

  return (
    <div className="page-shell">
      <div className="game-frame">
        <div className="game-topbar">
          <strong>Training Mode</strong>
          <span>{preview.businessName}</span>
        </div>
        <div className="game-main">
          <PixelScene session={preview} />
          <div className="game-side">
            <CharacterDialogue
              actor={mentor}
              expression="senang"
              label="Intro"
              text="Kamu punya 10 minggu untuk menstabilkan kedai. Perhatikan HUD, dengarkan karakter, lalu pilih keputusan dengan trade-off yang paling bisa kamu tanggung."
            />
            <Card>
              <h2 className="text-xl font-bold">Latihan membaca layar</h2>
              <ol className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
                <li>1. HUD menunjukkan kas, stok, kepuasan, reputasi, dan operasional.</li>
                <li>2. Dialog karakter memberi konteks kejadian, bukan soal kuis.</li>
                <li>3. Pilihan tidak menampilkan angka sampai kamu konfirmasi.</li>
                <li>4. Beberapa keputusan menyimpan flag dan efek tertunda.</li>
              </ol>
            </Card>
          </div>
        </div>
        <GameHUD metrics={preview.businessMetrics} />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => { saveTutorialCompleted(true); router.push(session ? "/simulation" : "/setup"); }}>
            Mulai Permainan
          </Button>
          <Button variant="secondary" onClick={() => { saveTutorialCompleted(true); router.push(session ? "/simulation" : "/"); }}>
            Lewati Tutorial
          </Button>
        </div>
      </div>
    </div>
  );
}
