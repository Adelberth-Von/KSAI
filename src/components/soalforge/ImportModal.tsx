"use client";

import { useState, type ChangeEvent } from "react";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

export function ImportModal() {
  const [open, setOpen] = useState(false);
  const [fileName, setFileName] = useState("");
  const [source, setSource] = useState<"dokumen" | "foto">("dokumen");
  const [saved, setSaved] = useState(false);

  function handleFile(event: ChangeEvent<HTMLInputElement>, nextSource: "dokumen" | "foto") {
    const file = event.target.files?.[0];
    if (!file) return;
    setSource(nextSource);
    setFileName(file.name);
    setSaved(false);
    event.target.value = "";
  }

  function closeModal() {
    setOpen(false);
    setSaved(false);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="sf-card relative flex h-full min-h-[180px] w-full cursor-pointer flex-col overflow-hidden p-7 text-left">
        <span className="absolute right-5 top-5 rounded-full bg-surface-container-low px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">
          DOCX/PDF
        </span>
        <span className="mb-5 flex size-11 items-center justify-center rounded-xl bg-surface-container-high text-primary">
          <MaterialIcon name="upload_file" />
        </span>
        <span className="mb-2 block text-xl font-bold leading-7 text-on-surface">Impor Soal Lama</span>
        <span className="block flex-grow leading-7 text-on-surface-variant">Masukkan soal dari dokumen lama ke bank soal pribadi.</span>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
          Cari Dokumen <MaterialIcon name="chevron_right" className="text-[18px]" />
        </span>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="sf-eyebrow">Impor soal</p>
                <h2 className="sf-heading text-2xl text-on-surface">Unggah dokumen atau foto soal</h2>
              </div>
              <button type="button" onClick={closeModal} className="rounded-lg border border-outline-variant p-2 text-on-surface-variant">
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="sf-drop-zone min-h-44 cursor-pointer">
                <input
                  className="hidden"
                  type="file"
                  accept=".doc,.docx,.pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"
                  onChange={(event) => handleFile(event, "dokumen")}
                />
                <span>
                  <MaterialIcon name="upload_file" className="mx-auto text-[30px] text-primary" />
                  <span className="mt-3 block font-extrabold text-on-surface">Impor Word/PDF</span>
                  <span className="mt-1 block text-sm font-semibold text-on-surface-variant">Ambil soal lama dari dokumen.</span>
                </span>
              </label>
              <label className="sf-drop-zone min-h-44 cursor-pointer">
                <input className="hidden" type="file" accept="image/*" capture="environment" onChange={(event) => handleFile(event, "foto")} />
                <span>
                  <MaterialIcon name="visibility" className="mx-auto text-[30px] text-primary" />
                  <span className="mt-3 block font-extrabold text-on-surface">Pindai Foto</span>
                  <span className="mt-1 block text-sm font-semibold text-on-surface-variant">Foto soal dibuat jadi draft.</span>
                </span>
              </label>
            </div>

            <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-low p-5">
              <div className="flex items-start gap-3">
                <MaterialIcon name={fileName ? "check_circle" : "warning"} className={fileName ? "mt-1 text-success" : "mt-1 text-warning"} />
                <div>
                  <p className="font-extrabold text-on-surface">{fileName ? "Hasil ekstraksi siap ditinjau" : "Belum ada file dipilih"}</p>
                  <p className="mt-1 text-sm font-semibold text-on-surface-variant">
                    {fileName
                      ? `${fileName} diproses sebagai ${source === "foto" ? "scan foto" : "dokumen soal"}. Prototype menyiapkan 4 soal pilihan ganda mock.`
                      : "Pilih Word/PDF atau foto untuk melihat contoh hasil impor."}
                  </p>
                </div>
              </div>
              {fileName && (
                <div className="mt-4 grid gap-2 text-sm font-semibold text-on-surface-variant">
                  <span>1. Soal dan opsi jawaban terdeteksi</span>
                  <span>2. Materi dan kesulitan dipetakan otomatis</span>
                  <span>3. Draft siap dikoreksi di halaman Tambah Soal</span>
                </div>
              )}
            </div>

            {saved && <div className="mt-4 rounded-lg border border-success/20 bg-success/10 p-3 text-sm font-bold text-success">Soal berhasil dimasukkan ke bank soal mock.</div>}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={!fileName}
                onClick={() => setSaved(true)}
                className="sf-btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-55"
              >
                Masukkan ke Bank Soal
              </button>
              <button type="button" onClick={closeModal} className="sf-btn-secondary flex-1">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
