"use client";

import Link from "next/link";
import { useState } from "react";
import { PreviewTabs } from "@/components/soalforge/PreviewTabs";
import { paket } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

export function ExamPreviewClient() {
  const [toast, setToast] = useState("");
  const [zoom, setZoom] = useState(100);
  const [version, setVersion] = useState(1);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function changeZoom(nextZoom: number) {
    setZoom(Math.min(125, Math.max(85, nextZoom)));
  }

  return (
    <main className="min-h-screen">
      <section className="sf-shell pb-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="sf-eyebrow">Pratinjau paket</p>
            <h1 className="sf-heading mt-3 text-[34px] leading-[42px] text-on-surface">Paket Ujian Berhasil Dibuat</h1>
            <p className="mt-2 text-lg leading-8 text-on-surface-variant">Periksa tampilan kertas, paket variasi, dan kunci jawaban sebelum diekspor.</p>
          </div>
          <span className="sf-status self-start bg-success/10 text-success md:self-auto">Siap cetak v{version}</span>
        </div>
      </section>

      <section className="sf-shell grid grid-cols-1 gap-8 pt-0 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="min-w-0 overflow-x-auto pb-6">
          <div style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}>
            <PreviewTabs />
          </div>
        </section>

        <aside className="flex w-full flex-col gap-6 lg:sticky lg:top-24">
          <div className="sf-panel">
            <p className="sf-tiny-label">Kontrol cetak</p>
            <h2 className="mt-1 text-xl font-extrabold text-on-surface">Paket Siap Diekspor</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="text-sm font-semibold text-on-surface-variant">Total Soal</span>
                <strong className="text-primary">{paket.jumlah} Soal</strong>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tingkat Kesulitan</p>
                <div className="flex h-2.5 overflow-hidden rounded-full bg-surface-container">
                  <span className="bg-secondary-container" style={{ width: "40%" }} />
                  <span className="bg-primary-container" style={{ width: "40%" }} />
                  <span className="bg-warning" style={{ width: "20%" }} />
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] font-bold text-on-surface-variant">
                  <span>12 Mudah</span>
                  <span>12 Sedang</span>
                  <span>6 Sulit</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface-container-low p-3">
                  <p className="text-xs font-semibold text-on-surface-variant">Variasi</p>
                  <strong className="mt-1 block text-primary">A/B/C</strong>
                </div>
                <div className="rounded-xl bg-surface-container-low p-3">
                  <p className="text-xs font-semibold text-on-surface-variant">Duplikat</p>
                  <strong className="mt-1 block text-success">0 Soal</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button className="sf-btn-primary h-12 w-full text-base" type="button" onClick={() => showToast("PDF berhasil disiapkan.")}>
              <MaterialIcon name="picture_as_pdf" /> Ekspor PDF
            </button>
            <button className="sf-btn-secondary h-12 w-full" type="button" onClick={() => showToast("DOCX berhasil disiapkan.")}>
              <MaterialIcon name="description" /> Ekspor DOCX
            </button>
            <button className="sf-btn-muted h-11 w-full" type="button" onClick={() => showToast("Paket ujian berhasil disimpan.")}>
              <MaterialIcon name="save" /> Simpan Paket
            </button>
          </div>

          <div className="sf-panel space-y-2">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Atur Paket</p>
            <button
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary"
              type="button"
              onClick={() => {
                setVersion((current) => current + 1);
                showToast("Paket disusun ulang dengan urutan soal baru.");
              }}
            >
              <MaterialIcon name="refresh" className="text-outline" />
              <span className="text-sm font-semibold">Susun Ulang Paket</span>
            </button>
            <Link href="/exam-builder" className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary">
              <MaterialIcon name="tune" className="text-outline" />
              <span className="text-sm font-semibold">Edit Komposisi</span>
            </Link>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-outline-variant bg-white/82 p-3">
            <span className="text-xs font-bold text-on-surface-variant">Zoom: {zoom}%</span>
            <div className="flex gap-2">
              <button className="rounded-lg border border-transparent p-1.5 text-on-surface-variant hover:border-outline-variant hover:bg-white hover:text-primary" type="button" onClick={() => changeZoom(zoom - 10)} aria-label="Perkecil zoom">
                <MaterialIcon name="zoom_out" className="text-sm" />
              </button>
              <button className="rounded-lg border border-transparent p-1.5 text-on-surface-variant hover:border-outline-variant hover:bg-white hover:text-primary" type="button" onClick={() => changeZoom(zoom + 10)} aria-label="Perbesar zoom">
                <MaterialIcon name="zoom_in" className="text-sm" />
              </button>
              <button className="rounded-lg border border-transparent p-1.5 text-on-surface-variant hover:border-outline-variant hover:bg-white hover:text-primary" type="button" onClick={() => changeZoom(125)} aria-label="Mode fokus">
                <MaterialIcon name="fullscreen" className="text-sm" />
              </button>
            </div>
          </div>
        </aside>
      </section>
      {toast && <div className="sf-toast">{toast}</div>}
    </main>
  );
}
