"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Card, ConfirmationDialog } from "@/components/ui";
import type { GameSession } from "@/game/types/game";
import { clearGameHistory, deleteHistorySession, loadGameHistory } from "@/game/storage/game-storage";

export default function HistoryPage() {
  const [items, setItems] = useState<GameSession[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteAll, setDeleteAll] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setItems(loadGameHistory()), 0);
    return () => window.clearTimeout(id);
  }, []);

  function remove(id: string) {
    deleteHistorySession(id);
    setItems(loadGameHistory());
    setDeleteId(null);
  }

  return (
    <div className="page-shell">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-semibold text-indigo-700">Riwayat Pixel Adventure</p>
          <h1 className="mt-2 text-3xl font-bold">Permainan sebelumnya</h1>
        </div>
        {items.length > 0 && <Button variant="danger" onClick={() => setDeleteAll(true)}>Hapus Semua Riwayat</Button>}
      </div>

      {items.length === 0 ? (
        <Card className="mt-8 text-center">
          <h2 className="text-2xl font-bold">Belum Ada Riwayat Simulasi</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">Mulai permainan pertamamu dan lihat bagaimana seed, keputusan, dan ending membentuk kedai.</p>
          <Link href="/business" className="btn-link-primary mt-6">Mulai Simulasi Pertama</Link>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4">
          {items.map((item) => (
            <Card key={item.sessionId}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Seed {item.seed}</p>
                  <h2 className="mt-1 text-xl font-bold">{item.businessName}</h2>
                  <p className="mt-1 text-sm text-slate-600">{item.playerName} - {item.ending?.title ?? item.status}</p>
                  <p className="mt-2 text-sm font-semibold text-indigo-700">Skor {item.finalScore ?? 0} - Gaya {item.businessStyle}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/history/${item.sessionId}`} className="btn-link-secondary">Lihat Detail</Link>
                  <Link href={`/setup?seed=${encodeURIComponent(item.seed)}`} className="btn-link-primary">Replay Seed</Link>
                  <Button variant="danger" onClick={() => setDeleteId(item.sessionId)}>Hapus</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <ConfirmationDialog open={Boolean(deleteId)} title="Hapus riwayat ini?" description="Detail permainan ini akan dihapus dari browser." confirmLabel="Hapus" danger onCancel={() => setDeleteId(null)} onConfirm={() => deleteId && remove(deleteId)} />
      <ConfirmationDialog open={deleteAll} title="Hapus semua riwayat?" description="Semua ending dan timeline yang tersimpan akan dihapus." confirmLabel="Hapus Semua" danger onCancel={() => setDeleteAll(false)} onConfirm={() => { clearGameHistory(); setItems([]); setDeleteAll(false); }} />
    </div>
  );
}
