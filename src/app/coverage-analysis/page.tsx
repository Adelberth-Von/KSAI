import Link from "next/link";
import { materi } from "@/data/soalforge";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

const statusStyle: Record<string, string> = {
  Lengkap: "bg-success/10 text-success",
  Cukup: "bg-primary-fixed text-primary",
  Kurang: "bg-amber-50 text-warning",
  "Belum Ada": "bg-red-50 text-danger",
};

const stats = [
  ["1", "Materi lengkap", "check_circle", "text-success"],
  ["2", "Materi cukup", "analytics", "text-primary"],
  ["1", "Materi kurang", "warning", "text-warning"],
  ["1", "Belum ada soal", "error", "text-danger"],
];

export default function CoverageAnalysisPage() {
  return (
    <main className="sf-shell">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="sf-eyebrow">Analisis cakupan materi</p>
          <h1 className="sf-page-title mt-3">Peta Cakupan Kurikulum</h1>
          <p className="sf-subtitle mt-3">Lihat materi yang sudah kuat, cukup, kurang, atau kosong sebelum paket ujian dibuat.</p>
        </div>
        <Link href="/tambah-soal" className="sf-btn-primary h-12 px-5">
          <MaterialIcon name="add" className="text-[18px]" /> Tambah Soal
        </Link>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        {stats.map(([value, label, icon, color]) => (
          <div key={label} className="sf-stat-card flex items-start gap-4 p-5">
            <span className={`grid size-11 place-items-center rounded-xl bg-surface-container-low ${color}`}>
              <MaterialIcon name={icon} />
            </span>
            <div>
              <strong className="block text-2xl text-on-surface">{value}</strong>
              <p className="mt-1 text-sm font-bold text-on-surface-variant">{label}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="sf-panel">
          <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <p className="sf-tiny-label">Peta cakupan kurikulum</p>
              <h2 className="mt-1 text-2xl font-extrabold text-on-surface">Sebaran soal per materi</h2>
            </div>
            <div className="flex gap-4 text-xs font-bold text-on-surface-variant">
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-secondary-container" /> Mudah</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-secondary" /> Sedang</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary" /> Sulit</span>
            </div>
          </div>

          <div className="space-y-4">
            {materi.map((item) => {
              const total = Math.max(item.total, 1);
              return (
                <article key={item.nama} className="rounded-xl border border-outline-variant bg-surface-container-low p-5">
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-extrabold text-on-surface">{item.nama}</h3>
                        <span className={`sf-status ${statusStyle[item.status]}`}>{item.status}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-on-surface-variant">{item.total} soal tersimpan</p>
                    </div>
                    <Link href="/tambah-soal" className="text-sm font-bold text-primary">
                      Tambah soal
                    </Link>
                  </div>
                  <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-white">
                    <span className="bg-secondary-container" style={{ width: `${(item.mudah / total) * 100}%` }} />
                    <span className="bg-secondary" style={{ width: `${(item.sedang / total) * 100}%` }} />
                    <span className="bg-primary" style={{ width: `${(item.sulit / total) * 100}%` }} />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-bold text-on-surface-variant">
                    <span>Mudah: {item.mudah}</span>
                    <span>Sedang: {item.sedang}</span>
                    <span>Sulit: {item.sulit}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-2xl border border-warning/30 bg-amber-50 shadow-[0_18px_45px_rgba(154,90,22,0.08)]">
            <div className="bg-warning px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-white/18">
                  <MaterialIcon name="lightbulb" className="text-[24px]" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/75">Rekomendasi</p>
                  <h2 className="text-xl font-extrabold">Lengkapi sebelum generate</h2>
                </div>
              </div>
            </div>
            <div className="p-6 text-[#3a2206]">
              <p className="leading-7">
                Tambahkan minimal <strong>8 soal Statistika Dasar</strong> dan <strong>5 soal Bangun Ruang</strong> agar paket 30 soal terasa seimbang.
              </p>
              <Link href="/tambah-soal" className="sf-btn-primary mt-6 w-full">
                Tambah Soal Prioritas
              </Link>
            </div>
          </div>

          <div className="sf-panel">
            <p className="sf-tiny-label">Kesiapan paket</p>
            <div className="mt-4 space-y-3">
              {[
                ["Bank soal utama", "Aman", "text-success"],
                ["Variasi sulit", "Perlu dicek", "text-warning"],
                ["Materi kosong", "1 materi", "text-danger"],
              ].map(([label, value, tone]) => (
                <div key={label} className="flex items-center justify-between border-b border-outline-variant pb-3 last:border-0 last:pb-0">
                  <span className="text-sm font-semibold text-on-surface-variant">{label}</span>
                  <strong className={`text-sm ${tone}`}>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
