"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui";
import { ResultView } from "@/app/simulation/result/page";
import type { GameSession } from "@/game/types/game";
import { loadGameHistory } from "@/game/storage/game-storage";

export default function HistoryDetailPage() {
  const params = useParams<{ id: string }>();
  const [session, setSession] = useState<GameSession | null | undefined>(undefined);

  useEffect(() => {
    const id = window.setTimeout(() => setSession(loadGameHistory().find((item) => item.sessionId === params.id) ?? null), 0);
    return () => window.clearTimeout(id);
  }, [params.id]);

  if (session === undefined) return <div className="page-shell"><Card>Memuat riwayat...</Card></div>;
  if (session === null) {
    return (
      <div className="page-shell">
        <Card>
          <h1 className="text-2xl font-bold">Riwayat tidak ditemukan</h1>
          <Link href="/history" className="btn-link-primary mt-5">Kembali ke Riwayat</Link>
        </Card>
      </div>
    );
  }
  return <ResultView session={session} />;
}
