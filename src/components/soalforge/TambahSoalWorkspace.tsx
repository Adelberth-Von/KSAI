"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { curriculumOptions } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

type InputMode = "manual" | "dokumen" | "foto";

type DraftQuestion = {
  jenjang: string;
  kelas: string;
  mapel: string;
  materi: string;
  kesulitan: string;
  tipe: string;
  teks: string;
  pilihan: string[];
  jawaban: string;
  pembahasan: string;
};

const defaultDraft: DraftQuestion = {
  jenjang: "SMP/MTs",
  kelas: "8",
  mapel: "Matematika",
  materi: "Statistika Dasar",
  kesulitan: "Sedang",
  tipe: "Pilihan Ganda",
  teks: "Rata-rata nilai ulangan 5 siswa adalah 80. Jika ditambah satu siswa dengan nilai 86, rata-rata barunya adalah ...",
  pilihan: ["80", "81", "82", "83"],
  jawaban: "B",
  pembahasan: "Total nilai awal 400, ditambah 86 menjadi 486, dibagi 6 siswa = 81.",
};

const importedDrafts: Record<Exclude<InputMode, "manual">, DraftQuestion> = {
  dokumen: {
    jenjang: "SMP/MTs",
    kelas: "8",
    mapel: "Matematika",
    materi: "Teorema Pythagoras",
    kesulitan: "Sedang",
    tipe: "Pilihan Ganda",
    teks: "Sebuah tangga sepanjang 13 m disandarkan pada tembok. Jika jarak kaki tangga ke tembok 5 m, tinggi ujung tangga pada tembok adalah ...",
    pilihan: ["8 m", "10 m", "12 m", "15 m"],
    jawaban: "C",
    pembahasan: "Gunakan teorema Pythagoras: tinggi = akar(13^2 - 5^2) = akar(169 - 25) = akar(144) = 12 m.",
  },
  foto: {
    jenjang: "SD/MI",
    kelas: "5",
    mapel: "Matematika",
    materi: "Pecahan",
    kesulitan: "Mudah",
    tipe: "Pilihan Ganda",
    teks: "Ibu membeli 3/4 kg gula. Sebanyak 1/4 kg gula digunakan untuk membuat kue. Sisa gula Ibu adalah ...",
    pilihan: ["1/4 kg", "1/2 kg", "2/3 kg", "1 kg"],
    jawaban: "B",
    pembahasan: "Sisa gula = 3/4 - 1/4 = 2/4 = 1/2 kg.",
  },
};

function findJenjang(name: string) {
  return curriculumOptions.find((item) => item.jenjang === name) ?? curriculumOptions[1];
}

function findMapel(jenjang: string, mapel: string) {
  const selectedJenjang = findJenjang(jenjang);
  return selectedJenjang.mapel.find((item) => item.nama === mapel) ?? selectedJenjang.mapel[0];
}

export function TambahSoalWorkspace() {
  const [mode, setMode] = useState<InputMode>("manual");
  const [draft, setDraft] = useState<DraftQuestion>(defaultDraft);
  const [fileName, setFileName] = useState("");
  const [sourceLabel, setSourceLabel] = useState("Manual");
  const [toast, setToast] = useState("");
  const [savedCount, setSavedCount] = useState(0);

  const selectedJenjang = useMemo(() => findJenjang(draft.jenjang), [draft.jenjang]);
  const selectedMapel = useMemo(() => findMapel(draft.jenjang, draft.mapel), [draft.jenjang, draft.mapel]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  function applyDraft(nextDraft: DraftQuestion, nextMode: InputMode, nextFileName: string) {
    setMode(nextMode);
    setDraft(nextDraft);
    setFileName(nextFileName);
    setSourceLabel(nextMode === "dokumen" ? "Impor Word/PDF" : nextMode === "foto" ? "Pindai Foto" : "Manual");
  }

  function handleMode(nextMode: InputMode) {
    setMode(nextMode);
    if (nextMode === "manual") {
      setFileName("");
      setSourceLabel("Manual");
    }
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>, source: Exclude<InputMode, "manual">) {
    const file = event.target.files?.[0];
    if (!file) return;
    applyDraft(importedDrafts[source], source, file.name);
    showToast(source === "foto" ? "Foto terbaca dan soal otomatis dibuat." : "Dokumen terbaca dan soal berhasil diekstrak.");
    event.target.value = "";
  }

  function updateDraft<K extends keyof DraftQuestion>(key: K, value: DraftQuestion[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function updateJenjang(value: string) {
    const nextJenjang = findJenjang(value);
    const nextMapel = nextJenjang.mapel[0];
    setDraft((current) => ({
      ...current,
      jenjang: nextJenjang.jenjang,
      kelas: nextJenjang.kelas[0],
      mapel: nextMapel.nama,
      materi: nextMapel.materi[0],
    }));
  }

  function updateMapel(value: string) {
    const nextMapel = findMapel(draft.jenjang, value);
    setDraft((current) => ({ ...current, mapel: nextMapel.nama, materi: nextMapel.materi[0] }));
  }

  function updateChoice(index: number, value: string) {
    setDraft((current) => ({
      ...current,
      pilihan: current.pilihan.map((choice, choiceIndex) => (choiceIndex === index ? value : choice)),
    }));
  }

  function handleSubmit() {
    setSavedCount((count) => count + 1);
    showToast("Soal berhasil disimpan ke bank soal mock.");
  }

  return (
    <main className="sf-shell">
      <header className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
        <div>
          <p className="sf-eyebrow">Tambah soal</p>
          <h1 className="sf-page-title mt-3">Masukkan soal baru ke bank soal</h1>
          <p className="sf-subtitle mt-3">
            Tulis manual, impor dari Word/PDF, atau pindai foto. Untuk prototype, ekstraksi berjalan lokal dengan hasil contoh otomatis.
          </p>
        </div>
        <div className="sf-panel p-5">
          <p className="sf-tiny-label">Status sesi</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-bold text-on-surface">{sourceLabel}</span>
            <span className="sf-status bg-success/10 text-success">{savedCount} tersimpan</span>
          </div>
          {fileName && <p className="mt-2 truncate text-sm font-semibold text-on-surface-variant">File: {fileName}</p>}
        </div>
      </header>

      <section className="mt-8 grid gap-3 md:grid-cols-3">
        {[
          ["manual", "Input Manual", "Tulis soal dari awal", "edit_note"],
          ["dokumen", "Impor Word/PDF", "Ambil soal dari dokumen", "upload_file"],
          ["foto", "Pindai Foto", "Foto soal jadi draft otomatis", "camera_alt"],
        ].map(([id, title, desc, icon]) => (
          <button key={id} type="button" data-active={mode === id} className="sf-mode-tab justify-start text-left" onClick={() => handleMode(id as InputMode)}>
            <MaterialIcon name={icon} className="text-[20px]" />
            <span>
              <span className="block">{title}</span>
              <span className="block text-xs font-semibold opacity-75">{desc}</span>
            </span>
          </button>
        ))}
      </section>

      {mode !== "manual" && (
        <section className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <label className="sf-drop-zone cursor-pointer">
            <input
              className="hidden"
              type="file"
              accept={
                mode === "dokumen"
                  ? ".doc,.docx,.pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"
                  : "image/*"
              }
              capture={mode === "foto" ? "environment" : undefined}
              onChange={(event) => handleFile(event, mode)}
            />
            <span>
              <MaterialIcon name={mode === "foto" ? "visibility" : "upload_file"} className="mx-auto text-[34px] text-primary" />
              <span className="mt-4 block text-lg font-extrabold text-on-surface">
                {mode === "foto" ? "Ambil atau unggah foto soal" : "Pilih file Word, DOCX, atau PDF"}
              </span>
              <span className="mt-2 block text-sm font-semibold text-on-surface-variant">
                Setelah file dipilih, SoalForge langsung membuat draft soal yang bisa diedit.
              </span>
            </span>
          </label>
          <div className="sf-panel">
            <p className="sf-tiny-label">Hasil ekstraksi</p>
            <div className="mt-4 space-y-3">
              {[
                mode === "foto" ? "Teks pada foto dikenali" : "Struktur soal dokumen dibaca",
                "Pilihan jawaban dipetakan ke A/B/C/D",
                "Materi, tingkat kesulitan, dan pembahasan bisa diedit",
              ].map((step) => (
                <div key={step} className="flex gap-3 text-sm font-semibold text-on-surface-variant">
                  <MaterialIcon name="check_circle" className="mt-0.5 text-success" />
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_430px]">
        <form
          className="grid gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit();
          }}
        >
          <section className="sf-panel">
            <p className="sf-tiny-label">Identitas soal</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="sf-label">
                Jenjang
                <select className="sf-input h-12" value={draft.jenjang} onChange={(event) => updateJenjang(event.target.value)}>
                  {curriculumOptions.map((option) => (
                    <option key={option.jenjang}>{option.jenjang}</option>
                  ))}
                </select>
              </label>
              <label className="sf-label">
                Kelas
                <select className="sf-input h-12" value={draft.kelas} onChange={(event) => updateDraft("kelas", event.target.value)}>
                  {selectedJenjang.kelas.map((kelas) => (
                    <option key={kelas}>{kelas}</option>
                  ))}
                </select>
              </label>
              <label className="sf-label">
                Mata pelajaran
                <select className="sf-input h-12" value={draft.mapel} onChange={(event) => updateMapel(event.target.value)}>
                  {selectedJenjang.mapel.map((item) => (
                    <option key={item.nama}>{item.nama}</option>
                  ))}
                </select>
              </label>
              <label className="sf-label">
                Materi
                <select className="sf-input h-12" value={draft.materi} onChange={(event) => updateDraft("materi", event.target.value)}>
                  {selectedMapel.materi.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="sf-label">
                Tingkat kesulitan
                <select className="sf-input h-12" value={draft.kesulitan} onChange={(event) => updateDraft("kesulitan", event.target.value)}>
                  <option>Mudah</option>
                  <option>Sedang</option>
                  <option>Sulit</option>
                </select>
              </label>
              <label className="sf-label">
                Tipe soal
                <select className="sf-input h-12" value={draft.tipe} onChange={(event) => updateDraft("tipe", event.target.value)}>
                  <option>Pilihan Ganda</option>
                  <option>Benar/Salah</option>
                  <option>Isian Singkat</option>
                  <option>Uraian</option>
                </select>
              </label>
            </div>
          </section>

          <section className="sf-panel">
            <p className="sf-tiny-label">Isi soal</p>
            <label className="sf-label mt-5">
              Teks soal
              <textarea className="sf-input min-h-40" value={draft.teks} onChange={(event) => updateDraft("teks", event.target.value)} />
            </label>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {["A", "B", "C", "D"].map((opsi, index) => (
                <label key={opsi} className="sf-label">
                  Pilihan {opsi}
                  <input className="sf-input h-12" value={draft.pilihan[index]} onChange={(event) => updateChoice(index, event.target.value)} />
                </label>
              ))}
            </div>
          </section>

          <section className="sf-panel">
            <p className="sf-tiny-label">Kunci dan pembahasan</p>
            <div className="mt-5 grid gap-4 md:grid-cols-[180px_1fr]">
              <label className="sf-label">
                Kunci jawaban
                <select className="sf-input h-12" value={draft.jawaban} onChange={(event) => updateDraft("jawaban", event.target.value)}>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>D</option>
                </select>
              </label>
              <label className="sf-label">
                Pembahasan
                <input className="sf-input h-12" value={draft.pembahasan} onChange={(event) => updateDraft("pembahasan", event.target.value)} />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="sf-btn-primary px-5">
                <MaterialIcon name="save" className="text-[18px]" /> Simpan Soal
              </button>
              <button
                type="button"
                className="sf-btn-secondary px-5"
                onClick={() => {
                  setDraft(defaultDraft);
                  setFileName("");
                  setSourceLabel("Manual");
                  setMode("manual");
                  showToast("Form dikembalikan ke contoh manual.");
                }}
              >
                Bersihkan Form
              </button>
            </div>
          </section>
        </form>

        <aside className="lg:sticky lg:top-24">
          <div className="sf-document-stack rounded-2xl">
            <div className="sf-document rounded-2xl bg-white p-7">
              <div className="border-b-4 border-double border-on-surface pb-5 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-on-surface-variant">Pratinjau soal</p>
                <h2 className="mt-2 text-lg font-black uppercase">Potongan Lembar Ujian</h2>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="sf-status bg-primary-fixed text-primary">{draft.mapel}</span>
                <span className="sf-status bg-secondary-container/20 text-secondary">{draft.kesulitan}</span>
                <span className="sf-status bg-white text-on-surface-variant">{draft.tipe}</span>
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {draft.jenjang} - Kelas {draft.kelas} - {draft.materi}
              </p>
              <div className="mt-6 flex gap-4">
                <span className="font-extrabold">1.</span>
                <div className="min-w-0">
                  <p className="font-semibold leading-7 text-on-surface">{draft.teks}</p>
                  <div className="mt-5 grid gap-3 text-sm text-on-surface">
                    {draft.pilihan.map((option, index) => {
                      const letter = ["A", "B", "C", "D"][index];
                      return (
                        <span
                          key={letter}
                          className={
                            draft.jawaban === letter
                              ? "rounded-lg border border-primary bg-primary-fixed px-3 py-2 font-extrabold text-primary"
                              : "rounded-lg border border-outline-variant px-3 py-2"
                          }
                        >
                          {letter}. {option}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-low p-4 text-sm leading-6 text-on-surface-variant">
                <strong className="text-on-surface">Pembahasan:</strong> {draft.pembahasan}
              </div>
              <p className="mt-6 text-center text-[10px] font-semibold text-outline">Dibuat otomatis dengan SoalForge</p>
            </div>
          </div>
        </aside>
      </section>
      {toast && <div className="sf-toast">{toast}</div>}
    </main>
  );
}
