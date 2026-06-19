"use client";

import Link from "next/link";
import type { SimulationSession } from "@/types/simulation";
import { Button, Card } from "@/components/ui";
import { formatRupiah } from "@/lib/simulation";

export function ContinueSessionCard({ session, onNew }: { session: SimulationSession; onNew: () => void }) {
  if (session.status !== "in_progress") return null;
  return (
    <Card className="border-indigo-200 bg-indigo-50">
      <p className="text-sm font-semibold text-indigo-700">Lanjutkan Simulasi</p>
      <h2 className="mt-2 text-2xl font-bold text-slate-950">{session.businessName}</h2>
      <p className="mt-2 text-slate-600">
        Ronde terakhir: {session.currentRound}/10. Kas saat ini {formatRupiah(session.metrics.cash)}.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/simulation" className="btn-link-primary">Lanjutkan</Link>
        <Button variant="secondary" onClick={onNew}>Mulai Baru</Button>
      </div>
    </Card>
  );
}

export function HistoryCard({
  session,
  onDelete,
}: {
  session: SimulationSession;
  onDelete?: () => void;
}) {
  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">{new Date(session.startedAt).toLocaleDateString("id-ID")}</p>
          <h3 className="mt-1 text-xl font-bold text-slate-950">{session.businessName}</h3>
          <p className="mt-1 text-sm text-slate-600">
            {session.playerName} - {session.status === "failed" ? "Gagal" : "Selesai"}
          </p>
          <p className="mt-3 text-sm font-semibold text-indigo-700">
            Skor {session.finalScore ?? 0} - {session.resultCategory ?? "Belum dinilai"}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/history/${session.id}`} className="btn-link-secondary">Lihat Detail</Link>
          {onDelete && (
            <Button variant="danger" onClick={onDelete}>Hapus</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
