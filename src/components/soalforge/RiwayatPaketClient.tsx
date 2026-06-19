"use client";

import Link from "next/link";
import { useState } from "react";
import { riwayatPaket } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

type PackageItem = (typeof riwayatPaket)[number];

export function RiwayatPaketClient() {
  const [items, setItems] = useState<PackageItem[]>(riwayatPaket);
  const [toast, setToast] = useState("");

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function duplicatePackage(item: PackageItem) {
    setItems((current) => [
      {
        ...item,
        nama: `${item.nama} - Salinan`,
        tanggal: "17 Juni 2026",
        status: "Draft",
      },
      ...current,
    ]);
    showToast("Paket berhasil diduplikasi sebagai draft mock.");
  }

  return (
    <main className="sf-shell">
      <header>
        <p className="sf-eyebrow">Riwayat paket</p>
        <h1 className="sf-page-title mt-3">Paket ujian yang pernah dibuat</h1>
        <p className="sf-subtitle mt-3">Buka lagi draft atau paket siap cetak dari rak dokumen SoalForge.</p>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          [items.length.toString(), "Total paket", "Rak dokumen"],
          [items.filter((item) => item.status === "Siap Cetak").length.toString(), "Siap cetak", "Final"],
          [items.filter((item) => item.status === "Draft").length.toString(), "Draft aktif", "Bisa lanjut"],
        ].map(([value, label, note]) => (
          <div key={label} className="sf-stat-card p-5">
            <p className="sf-tiny-label">{note}</p>
            <strong className="mt-2 block text-3xl text-primary">{value}</strong>
            <p className="mt-1 text-sm font-bold text-on-surface">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-5">
        {items.map((item, index) => (
          <article key={`${item.nama}-${index}`} className="sf-question-card p-5">
            <div className="grid gap-5 lg:grid-cols-[96px_minmax(0,1fr)_auto] lg:items-center">
              <div className="sf-document grid aspect-[3/4] place-items-center rounded-lg bg-white text-primary">
                <div className="text-center">
                  <MaterialIcon name="description" className="mx-auto text-[26px]" />
                  <p className="mt-2 text-[10px] font-extrabold uppercase tracking-wider">Paket {index + 1}</p>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`sf-status ${item.status === "Siap Cetak" ? "bg-success/10 text-success" : "bg-amber-50 text-warning"}`}>{item.status}</span>
                  <span className="sf-status bg-primary-fixed text-primary">{item.mapel}</span>
                  <span className="sf-status bg-surface-container text-on-surface-variant">Kelas {item.kelas}</span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold text-on-surface">{item.nama}</h2>
                <p className="mt-2 text-sm font-semibold text-on-surface-variant">
                  {item.jumlah} soal - Dibuat {item.tanggal}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/exam-preview" className="inline-flex h-11 items-center gap-2 rounded-lg border border-primary/30 bg-white px-4 text-sm font-bold text-primary transition hover:bg-primary-fixed">
                  <MaterialIcon name="visibility" className="text-[17px]" />
                  Lihat
                </Link>
                <button
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-outline-variant bg-white px-4 text-sm font-bold text-on-surface-variant transition hover:text-primary"
                  type="button"
                  onClick={() => showToast(`${item.nama} disiapkan untuk ekspor.`)}
                >
                  <MaterialIcon name="download" className="text-[17px]" />
                  Ekspor
                </button>
                <button
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-outline-variant bg-white px-4 text-sm font-bold text-on-surface-variant transition hover:text-primary"
                  type="button"
                  onClick={() => duplicatePackage(item)}
                >
                  <MaterialIcon name="content_copy" className="text-[17px]" />
                  Duplikasi
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
      {toast && <div className="sf-toast">{toast}</div>}
    </main>
  );
}
