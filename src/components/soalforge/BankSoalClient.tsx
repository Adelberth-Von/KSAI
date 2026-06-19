"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { curriculumOptions, soal as initialSoal } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

type Question = (typeof initialSoal)[number] & {
  jenjang: string;
  tipe: string;
};

const initialQuestions: Question[] = initialSoal.map((item) => ({
  ...item,
  jenjang: "SMP/MTs",
  tipe: "Pilihan Ganda",
}));

const difficultyClass: Record<string, string> = {
  Mudah: "bg-success/10 text-success",
  Sedang: "bg-secondary-container/20 text-secondary",
  Sulit: "bg-amber-50 text-warning",
};

export function BankSoalClient() {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [search, setSearch] = useState("");
  const [jenjang, setJenjang] = useState("");
  const [mapel, setMapel] = useState("");
  const [kelas, setKelas] = useState("");
  const [materiFilter, setMateriFilter] = useState("");
  const [kesulitan, setKesulitan] = useState("");
  const [detail, setDetail] = useState<Question | null>(null);
  const [editing, setEditing] = useState<Question | null>(null);
  const [toast, setToast] = useState("");

  const subjectOptions = useMemo(() => {
    const subjects = curriculumOptions.flatMap((item) => item.mapel.map((subject) => subject.nama));
    return Array.from(new Set(subjects));
  }, []);

  const materialOptions = useMemo(() => {
    const materials = curriculumOptions.flatMap((item) => item.mapel.flatMap((subject) => subject.materi));
    return Array.from(new Set(materials));
  }, []);

  const classOptions = useMemo(() => {
    if (!jenjang) return Array.from(new Set(curriculumOptions.flatMap((item) => item.kelas)));
    return curriculumOptions.find((item) => item.jenjang === jenjang)?.kelas ?? [];
  }, [jenjang]);

  const filteredQuestions = questions.filter((item) => {
    const haystack = `${item.teks} ${item.materi} ${item.mapel} ${item.kelas} ${item.kesulitan}`.toLowerCase();
    return (
      haystack.includes(search.toLowerCase()) &&
      (!jenjang || item.jenjang === jenjang) &&
      (!mapel || item.mapel === mapel) &&
      (!kelas || item.kelas === kelas) &&
      (!materiFilter || item.materi === materiFilter) &&
      (!kesulitan || item.kesulitan === kesulitan)
    );
  });

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function deleteQuestion(id: string) {
    setQuestions((items) => items.filter((item) => item.id !== id));
    showToast("Soal dihapus dari bank soal mock.");
  }

  function saveEdit() {
    if (!editing) return;
    setQuestions((items) => items.map((item) => (item.id === editing.id ? editing : item)));
    setEditing(null);
    showToast("Perubahan soal tersimpan.");
  }

  return (
    <main className="sf-shell">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="sf-eyebrow">Bank soal</p>
          <h1 className="sf-page-title mt-3">Arsip Soal Lintas Jenjang</h1>
          <p className="sf-subtitle mt-3">Cari, filter, detail, edit, dan hapus soal dari arsip mock tanpa backend.</p>
        </div>
        <Link href="/tambah-soal" className="sf-btn-primary h-12 px-5">
          <MaterialIcon name="add" className="text-[18px]" /> Tambah Soal
        </Link>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          [questions.length.toString(), "Total soal", "Arsip aktif"],
          [new Set(questions.map((item) => item.materi)).size.toString(), "Materi", "Terpetakan"],
          [filteredQuestions.length.toString(), "Hasil filter", "Tampil"],
          ["1", "Perlu dilengkapi", "Prioritas"],
        ].map(([value, label, note]) => (
          <div key={label} className="sf-stat-card p-5">
            <p className="sf-tiny-label">{note}</p>
            <strong className="mt-2 block text-3xl text-primary">{value}</strong>
            <p className="mt-1 text-sm font-bold text-on-surface">{label}</p>
          </div>
        ))}
      </section>

      <section className="sf-panel mt-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="sf-tiny-label">Laci arsip</p>
            <h2 className="text-lg font-extrabold text-on-surface">Filter dokumen soal</h2>
          </div>
          <button
            type="button"
            className="rounded-full bg-surface-container-low px-3 py-1 text-xs font-bold text-on-surface-variant transition hover:text-primary"
            onClick={() => {
              setSearch("");
              setJenjang("");
              setMapel("");
              setKelas("");
              setMateriFilter("");
              setKesulitan("");
            }}
          >
            Reset filter
          </button>
        </div>
        <div className="grid gap-3 xl:grid-cols-[1.35fr_repeat(5,1fr)]">
          <label className="relative">
            <MaterialIcon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant" />
            <input className="sf-input sf-input-with-icon h-12" placeholder="Cari teks soal atau materi" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <select className="sf-input h-12" value={jenjang} onChange={(event) => setJenjang(event.target.value)}>
            <option value="">Semua jenjang</option>
            {curriculumOptions.map((item) => (
              <option key={item.jenjang}>{item.jenjang}</option>
            ))}
          </select>
          <select className="sf-input h-12" value={mapel} onChange={(event) => setMapel(event.target.value)}>
            <option value="">Semua mapel</option>
            {subjectOptions.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
          <select className="sf-input h-12" value={kelas} onChange={(event) => setKelas(event.target.value)}>
            <option value="">Semua kelas</option>
            {classOptions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select className="sf-input h-12" value={materiFilter} onChange={(event) => setMateriFilter(event.target.value)}>
            <option value="">Semua materi</option>
            {materialOptions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select className="sf-input h-12" value={kesulitan} onChange={(event) => setKesulitan(event.target.value)}>
            <option value="">Semua kesulitan</option>
            <option>Mudah</option>
            <option>Sedang</option>
            <option>Sulit</option>
          </select>
        </div>
      </section>

      <section className="mt-6 grid gap-4">
        {filteredQuestions.map((item, index) => (
          <article key={item.id} className="sf-question-card p-5 transition hover:border-primary/50 hover:shadow-[0_16px_45px_rgba(35,58,159,0.1)]">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sf-status bg-primary-fixed text-primary">{item.mapel}</span>
                  <span className="sf-status bg-surface-container text-on-surface-variant">{item.jenjang} - Kelas {item.kelas}</span>
                  <span className={`sf-status ${difficultyClass[item.kesulitan] ?? "bg-surface-container text-on-surface-variant"}`}>{item.kesulitan}</span>
                  <span className="sf-status bg-white text-on-surface-variant">{item.tipe}</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold text-on-surface-variant">
                  <span className="rounded-full bg-surface-container-low px-3 py-1">ID: {item.id}</span>
                  <span className="rounded-full bg-surface-container-low px-3 py-1">Materi: {item.materi}</span>
                  <span className="rounded-full bg-surface-container-low px-3 py-1">Paket kandidat #{index + 1}</span>
                </div>
                <h2 className="mt-4 max-w-4xl text-lg font-extrabold leading-7 text-on-surface">{item.teks}</h2>
                <p className="mt-2 text-sm font-semibold text-on-surface-variant">Kunci jawaban: {item.jawaban}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-white px-4 text-sm font-bold text-primary transition hover:bg-primary-fixed" type="button" onClick={() => setDetail(item)}>
                  <MaterialIcon name="visibility" className="text-[16px]" /> Detail
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-white px-4 text-sm font-bold text-primary transition hover:bg-primary-fixed" type="button" onClick={() => setEditing(item)}>
                  <MaterialIcon name="edit" className="text-[16px]" /> Edit
                </button>
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-danger/30 bg-white px-4 text-sm font-bold text-danger transition hover:bg-red-50" type="button" onClick={() => deleteQuestion(item.id)}>
                  <MaterialIcon name="delete" className="text-[16px]" /> Hapus
                </button>
              </div>
            </div>
          </article>
        ))}
        {filteredQuestions.length === 0 && (
          <div className="sf-panel text-center">
            <p className="font-extrabold text-on-surface">Tidak ada soal yang cocok.</p>
            <p className="mt-2 text-sm font-semibold text-on-surface-variant">Coba reset filter atau tambah soal baru.</p>
          </div>
        )}
      </section>

      {detail && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="sf-eyebrow">Detail soal</p>
                <h2 className="sf-heading mt-1 text-2xl text-on-surface">{detail.id}</h2>
              </div>
              <button type="button" onClick={() => setDetail(null)} className="rounded-lg border border-outline-variant p-2 text-on-surface-variant" aria-label="Tutup detail">
                <MaterialIcon name="close" />
              </button>
            </div>
            <div className="mt-5 rounded-xl border border-outline-variant bg-surface-container-low p-5">
              <p className="text-sm font-bold text-on-surface-variant">{detail.mapel} - {detail.materi} - {detail.kesulitan}</p>
              <p className="mt-4 text-lg font-extrabold leading-8 text-on-surface">{detail.teks}</p>
              <p className="mt-4 font-bold text-primary">Kunci: {detail.jawaban}</p>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="sf-eyebrow">Edit soal</p>
                <h2 className="sf-heading mt-1 text-2xl text-on-surface">{editing.id}</h2>
              </div>
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-outline-variant p-2 text-on-surface-variant" aria-label="Tutup edit">
                <MaterialIcon name="close" />
              </button>
            </div>
            <div className="mt-5 grid gap-4">
              <label className="sf-label">
                Teks soal
                <textarea className="sf-input min-h-32" value={editing.teks} onChange={(event) => setEditing({ ...editing, teks: event.target.value })} />
              </label>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="sf-label">
                  Materi
                  <input className="sf-input h-12" value={editing.materi} onChange={(event) => setEditing({ ...editing, materi: event.target.value })} />
                </label>
                <label className="sf-label">
                  Kesulitan
                  <select className="sf-input h-12" value={editing.kesulitan} onChange={(event) => setEditing({ ...editing, kesulitan: event.target.value })}>
                    <option>Mudah</option>
                    <option>Sedang</option>
                    <option>Sulit</option>
                  </select>
                </label>
                <label className="sf-label">
                  Kunci
                  <input className="sf-input h-12" value={editing.jawaban} onChange={(event) => setEditing({ ...editing, jawaban: event.target.value })} />
                </label>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" className="sf-btn-primary flex-1" onClick={saveEdit}>
                Simpan Perubahan
              </button>
              <button type="button" className="sf-btn-secondary flex-1" onClick={() => setEditing(null)}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="sf-toast">{toast}</div>}
    </main>
  );
}
