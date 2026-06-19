import Link from "next/link";
import { guru, paket } from "@/data/soalforge";
import { ImportModal } from "@/components/soalforge/ImportModal";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

const priorities = [
  ["Bangun Ruang", "Kurang 5 soal sulit", "Tinggi", "text-danger", "bg-danger"],
  ["Statistika Dasar", "Belum ada soal", "Tinggi", "text-danger", "bg-danger"],
  ["Persamaan Kuadrat", "Perlu variasi sedang", "Sedang", "text-warning", "bg-warning"],
];

export default function TeacherWorkspacePage() {
  return (
    <main className="min-h-screen">
      <section className="sf-shell pb-8">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-outline-variant bg-white/72 p-8 shadow-[0_18px_55px_rgba(32,38,58,0.07)]">
          <div className="absolute right-8 top-8 hidden h-32 w-48 rotate-[-4deg] rounded-xl border border-outline-variant bg-white/70 lg:block" />
          <div className="relative max-w-3xl">
            <p className="sf-eyebrow">Ruang Kerja Guru</p>
            <h1 className="sf-heading mt-3 text-[34px] leading-[42px] text-on-surface">Halo, {guru.nama}. Mau membuat asesmen apa hari ini?</h1>
            <p className="mt-4 text-lg leading-8 text-on-surface-variant">
              Bangun paket ujian dari soal yang sudah tersimpan, cek cakupan materi, dan lanjutkan draft tanpa copy-paste manual.
            </p>
          </div>
        </div>
      </section>

      <section className="sf-shell pt-0">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Link
            href="/exam-builder"
            className="group relative min-h-[380px] overflow-hidden rounded-[1rem] border border-primary/25 bg-primary p-8 text-white shadow-[0_24px_70px_rgba(35,58,159,0.22)] transition hover:-translate-y-0.5 hover:bg-primary-container md:p-10 lg:col-span-7"
          >
            <div className="absolute -right-16 -top-16 size-56 rounded-full bg-white/10" />
            <div className="relative z-10 grid h-full gap-8 md:grid-cols-[1fr_250px] md:items-center">
              <div>
                <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <MaterialIcon name="auto_stories" className="text-[28px]" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary-fixed">Aksi utama</p>
                <h2 className="sf-heading mt-3 text-4xl leading-tight">Buat Paket Ujian</h2>
                <p className="mt-4 max-w-md leading-7 text-primary-fixed">
                  Pilih materi, atur komposisi soal, lalu hasilkan paket ujian A/B/C dengan kunci jawaban dan pratinjau siap cetak.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-primary transition group-hover:translate-x-1">
                  Mulai Buat Paket
                  <MaterialIcon name="arrow_forward" className="text-[20px]" />
                </span>
              </div>

              <div className="sf-document rounded-2xl bg-white p-4 text-on-surface shadow-2xl">
                <p className="sf-tiny-label">Draft langsung</p>
                <h3 className="mt-2 text-lg font-extrabold text-primary">{paket.nama}</h3>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    [paket.distribusi.mudah, "Mudah"],
                    [paket.distribusi.sedang, "Sedang"],
                    [paket.distribusi.sulit, "Sulit"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-lg bg-surface-container-low p-2 text-center">
                      <strong className="block text-lg text-primary">{value}</strong>
                      <span className="text-[10px] font-semibold text-on-surface-variant">{label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2">
                  <div className="h-2 rounded bg-on-surface/15" />
                  <div className="h-2 w-5/6 rounded bg-on-surface/10" />
                  <div className="h-2 w-2/3 rounded bg-on-surface/10" />
                </div>
                <p className="mt-5 rounded-lg bg-primary-fixed px-3 py-2 text-xs font-bold text-primary">30 soal siap dirakit</p>
              </div>
            </div>
          </Link>

          <div className="grid gap-8 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <ImportModal />

            <Link href="/tambah-soal" className="sf-card flex min-h-[180px] cursor-pointer flex-col p-7">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-surface-container-high text-primary">
                <MaterialIcon name="edit_note" className="text-[22px]" />
              </div>
              <h3 className="mb-2 text-xl font-bold leading-7 text-on-surface">Tambah Soal Manual</h3>
              <p className="flex-grow leading-7 text-on-surface-variant">Tulis soal baru lengkap dengan materi, kesulitan, opsi, kunci, dan pembahasan.</p>
              <div className="mt-5 flex items-center gap-1 text-sm font-bold text-primary">
                Buka Editor <MaterialIcon name="chevron_right" className="text-[18px]" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="sf-shell pt-0">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="sf-card p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="sf-tiny-label">Draft aktif</p>
                <h2 className="mt-1 text-xl font-bold leading-7 text-on-surface">Lanjutkan Paket Terakhir</h2>
              </div>
              <span className="sf-status bg-amber-50 text-warning">Draft</span>
            </div>
            <div className="grid gap-5 md:grid-cols-[88px_1fr]">
              <div className="sf-document grid aspect-[3/4] place-items-center rounded-lg bg-white text-primary">
                <MaterialIcon name="description" className="text-[28px]" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold leading-7 text-on-surface">{paket.nama}</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="list_alt" className="text-[16px]" /> 30 soal
                  </span>
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="history" className="text-[16px]" /> Diedit 2 jam lalu
                  </span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-surface-container-high">
                  <div className="h-full w-[76%] rounded-full bg-primary" />
                </div>
                <p className="mt-2 text-xs font-semibold text-on-surface-variant">76% komposisi sudah tervalidasi</p>
              </div>
            </div>
            <Link href="/exam-preview" className="sf-btn-secondary mt-7 w-full">
              Lanjutkan Pekerjaan
            </Link>
          </div>

          <div className="sf-card p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="sf-tiny-label">Prioritas cakupan</p>
                <h2 className="mt-1 text-xl font-bold leading-7 text-on-surface">Materi yang Perlu Dilengkapi</h2>
              </div>
              <Link href="/coverage-analysis" className="text-sm font-bold text-primary">
                Lihat peta
              </Link>
            </div>
            <ul className="space-y-3">
              {priorities.map(([name, note, level, tone, dot]) => (
                <li key={name} className="group rounded-xl border border-outline-variant bg-surface-container-low p-4 transition hover:border-primary/40 hover:bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className={`mt-2 size-2 shrink-0 rounded-full ${dot}`} />
                      <div>
                        <p className="font-bold text-on-surface">{name}</p>
                        <p className={`mt-1 text-sm font-semibold ${tone}`}>{note}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">{level}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-3">
                    <span className="text-xs font-semibold text-on-surface-variant">Tambahkan soal sebelum paket final dirakit</span>
                    <Link href="/tambah-soal" className="flex items-center gap-1 text-sm font-bold text-primary">
                      Tambah <MaterialIcon name="add_circle" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
