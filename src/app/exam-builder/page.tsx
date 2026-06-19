import Link from "next/link";
import { curriculumOptions, paket } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";
import { ToastButton } from "@/components/soalforge/ToastButton";

const materials = [
  ["Bilangan Berpangkat", "45 soal", "Lengkap", false],
  ["Persamaan Kuadrat", "32 soal", "Cukup", false],
  ["Teorema Pythagoras", "28 soal", "Cukup", false],
  ["Bangun Ruang Sisi Datar", "12 soal", "Terbatas", true],
  ["Statistika Dasar", "50 soal", "Siap", false],
] as const;

const steps = [
  ["check", "Info Ujian", "done"],
  ["check", "Pilih Materi", "done"],
  ["3", "Komposisi", "active"],
  ["4", "Pratinjau", "pending"],
] as const;

const subjectOptions = Array.from(new Set(curriculumOptions.flatMap((item) => item.mapel.map((subject) => subject.nama))));
const classOptions = Array.from(new Set(curriculumOptions.flatMap((item) => item.kelas)));

export default function ExamBuilderPage() {
  return (
    <main className="min-h-screen pb-12">
      <section className="sf-shell pb-8">
        <p className="sf-eyebrow">Penyusun paket</p>
        <h1 className="sf-title mt-3 text-primary">Buat Paket Ujian</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-on-surface-variant">
          Susun kebutuhan ujian di kiri, lalu lihat draft paket di kanan sebelum paket A/B/C dibuat.
        </p>
      </section>

      <section className="sf-shell py-0">
        <div className="rounded-2xl border border-outline-variant bg-white/82 p-4 shadow-[0_18px_45px_rgba(32,38,58,0.06)] md:p-5">
          <div className="grid gap-3 md:grid-cols-4">
            {steps.map(([mark, label, state], index) => (
              <div
                key={label}
                className={`flex items-center gap-3 rounded-xl border p-4 ${
                  state === "active"
                    ? "border-primary bg-primary text-white"
                    : state === "done"
                      ? "border-primary/20 bg-primary-fixed text-primary"
                      : "border-outline-variant bg-surface-container-low text-on-surface-variant"
                }`}
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full font-extrabold ${
                    state === "active" ? "bg-white text-primary" : state === "done" ? "bg-primary text-white" : "bg-white text-on-surface-variant"
                  }`}
                >
                  {mark === "check" ? <MaterialIcon name="check" className="text-[20px]" /> : mark}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-75">Langkah {index + 1}</p>
                  <p className="font-bold">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sf-shell grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-8">
          <section className="sf-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="sf-tiny-label">Lembar konfigurasi</p>
                <h2 className="sf-heading mt-1 text-2xl text-on-surface">Detail Ujian</h2>
              </div>
              <span className="sf-status bg-primary-fixed text-primary">Draft tersimpan</span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <label className="sf-label">
                Nama Ujian
                <input className="sf-input h-12" defaultValue={paket.nama} />
              </label>
              <label className="sf-label">
                Jenjang
                <select className="sf-input h-12" defaultValue="SMP/MTs">
                  {curriculumOptions.map((item) => (
                    <option key={item.jenjang}>{item.jenjang}</option>
                  ))}
                </select>
              </label>
              <label className="sf-label">
                Mata Pelajaran
                <select className="sf-input h-12" defaultValue={paket.mapel}>
                  {subjectOptions.map((subject) => (
                    <option key={subject}>{subject}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="sf-label">
                  Kelas
                  <select className="sf-input h-12" defaultValue={`Kelas ${paket.kelas}`}>
                    {classOptions.map((kelas) => (
                      <option key={kelas}>Kelas {kelas}</option>
                    ))}
                  </select>
                </label>
                <label className="sf-label">
                  Semester
                  <select className="sf-input h-12" defaultValue="Genap">
                    <option>Ganjil</option>
                    <option>Genap</option>
                  </select>
                </label>
              </div>
              <label className="sf-label">
                Waktu Pengerjaan
                <div className="relative">
                  <input className="sf-input sf-input-with-unit h-12" defaultValue="90" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant">menit</span>
                </div>
              </label>
            </div>
          </section>

          <section className="sf-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="sf-tiny-label">Cakupan kurikulum</p>
                <h2 className="sf-heading mt-1 text-2xl text-on-surface">Materi yang Masuk Paket</h2>
              </div>
              <span className="sf-status bg-success/10 text-success">5 terpilih</span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {materials.map(([name, count, status, limited]) => (
                <label
                  key={name}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition hover:bg-white ${
                    limited ? "border-warning bg-amber-50/70" : "border-outline-variant bg-surface-container-low"
                  }`}
                >
                  <input checked readOnly className="mt-1 rounded border-outline-variant text-primary accent-primary" type="checkbox" />
                  <span>
                    <span className="block text-sm font-bold text-on-surface">{name}</span>
                    <span className={`mt-1 block text-xs font-bold ${limited ? "text-warning" : "text-on-surface-variant"}`}>
                      {count} - {status}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="sf-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="sf-tiny-label">Bobot paket</p>
                <h2 className="sf-heading mt-1 text-2xl text-on-surface">Distribusi Kesulitan</h2>
              </div>
              <label className="sf-label w-36">
                Total Soal
                <input className="sf-input h-11" defaultValue={paket.jumlah} />
              </label>
            </div>
            <div className="overflow-hidden rounded-2xl border border-outline-variant bg-white">
              <div className="flex h-12">
                <div className="grid place-items-center bg-secondary-container text-xs font-extrabold text-primary" style={{ width: "40%" }}>
                  40% Mudah
                </div>
                <div className="grid place-items-center bg-secondary text-xs font-extrabold text-white" style={{ width: "40%" }}>
                  40% Sedang
                </div>
                <div className="grid place-items-center bg-primary text-xs font-extrabold text-white" style={{ width: "20%" }}>
                  20% Sulit
                </div>
              </div>
              <div className="grid gap-4 border-t border-outline-variant p-4 md:grid-cols-3">
                {[
                  ["Mudah", "12 soal", "40"],
                  ["Sedang", "12 soal", "40"],
                  ["Sulit", "6 soal", "20"],
                ].map(([label, helper, value]) => (
                  <label key={label} className="sf-label">
                    {label}
                    <input className="sf-input h-10" defaultValue={value} />
                    <span className="text-xs font-semibold text-on-surface-variant">{helper}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="mt-5 flex gap-3 rounded-xl border border-warning/25 bg-amber-50 p-4 text-warning">
              <MaterialIcon name="warning" className="mt-0.5" />
              <p className="text-sm leading-6">
                Soal sulit untuk <strong>Bangun Ruang</strong> belum mencukupi. Tambahkan soal atau turunkan porsi soal sulit sebelum final.
              </p>
            </div>
          </section>
        </div>

        <aside className="sticky top-24">
          <div className="sf-document-stack rounded-2xl">
            <div className="sf-document rounded-2xl bg-white p-6">
              <p className="sf-tiny-label">Draft paket langsung</p>
              <h2 className="mt-2 text-2xl font-extrabold text-primary">{paket.nama}</h2>
              <p className="mt-1 text-sm font-semibold text-on-surface-variant">Matematika - Kelas {paket.kelas} - 90 menit</p>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  [paket.distribusi.mudah, "Mudah"],
                  [paket.distribusi.sedang, "Sedang"],
                  [paket.distribusi.sulit, "Sulit"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-outline-variant bg-surface-container-low p-3 text-center">
                    <strong className="block text-2xl text-primary">{value}</strong>
                    <span className="text-xs font-bold text-on-surface-variant">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-outline-variant bg-white p-4">
                <p className="text-sm font-bold text-on-surface">Pratinjau halaman soal</p>
                <div className="mt-4 space-y-2">
                  <div className="h-2 rounded bg-on-surface/16" />
                  <div className="h-2 w-5/6 rounded bg-on-surface/10" />
                  <div className="h-2 w-4/6 rounded bg-on-surface/10" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                  {["A", "B", "C", "D"].map((option) => (
                    <span key={option} className="rounded-lg border border-outline-variant px-3 py-2">
                      {option}. ...
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link href="/exam-preview" className="sf-btn-primary h-12 w-full">
                  <MaterialIcon name="contract" /> Rakit Paket Ujian
                </Link>
                <ToastButton message="Draft paket berhasil disimpan" className="sf-btn-secondary h-12 w-full">
                  <MaterialIcon name="save" /> Simpan Draft
                </ToastButton>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
