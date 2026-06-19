import Link from "next/link";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

const messyFiles = [
  ["description", "Soal_UAS_lama.docx", "24 halaman", "Belum terpetakan"],
  ["camera_alt", "foto-latihan.jpg", "Hasil kamera", "Perlu jadi soal"],
  ["file_stack", "Latihan_campuran.pdf", "36 soal", "Kunci terpisah"],
] as const;

const outcomes = [
  ["database", "Bank soal rapi", "Setiap soal punya materi, jenjang, kelas, kesulitan, tipe, dan kunci jawaban."],
  ["analytics", "Cakupan terlihat", "Guru tahu materi mana yang lengkap, kurang, atau belum punya soal."],
  ["print", "Paket siap cetak", "Paket A/B/C dan kunci jawaban siap ditinjau sebelum ekspor."],
] as const;

const demoStats = [
  ["51", "Soal tersimpan"],
  ["5", "Materi dipantau"],
  ["30", "Soal per paket"],
  ["A/B/C", "Variasi cetak"],
] as const;

const capabilities = [
  ["scanner", "Impor dari foto", "Foto soal berubah menjadi draft yang bisa diedit sebelum masuk bank soal."],
  ["upload_file", "Impor Word/PDF", "Dokumen lama tidak perlu diketik ulang satu per satu untuk demo prototype."],
  ["route", "Alur demo jelas", "Landing, Ruang Kerja, Penyusun Paket, lalu Pratinjau Paket berjalan berurutan."],
  ["folder", "Folder paket ujian", "Paket A/B/C terasa seperti dokumen sekolah, bukan panel administrasi."],
] as const;

const beforeAfter = [
  {
    title: "Sebelum SoalForge",
    tone: "text-danger",
    items: ["Soal tersebar di banyak file", "Guru copy-paste manual", "Sulit mengecek cakupan materi"],
  },
  {
    title: "Setelah SoalForge",
    tone: "text-success",
    items: ["Soal tersimpan rapi", "Cakupan materi langsung terbaca", "Paket ujian A/B/C siap ekspor"],
  },
] as const;

export default function LandingPage() {
  return (
    <main className="overflow-hidden">
      <section className="sf-shell grid min-h-[calc(100vh-64px)] items-center gap-14 pb-16 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/82 px-4 py-2 text-sm font-extrabold text-primary shadow-[0_12px_28px_rgba(32,38,58,0.06)]">
            <MaterialIcon name="school" className="text-[18px]" />
            Ruang kerja asesmen digital untuk guru
          </div>

          <h1 className="sf-title max-w-3xl">
            Soal Lama Jadi Paket Ujian <span className="text-primary">Siap Cetak</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-on-surface-variant">
            SoalForge membantu guru mengubah dokumen lama, PDF, dan foto soal menjadi bank soal terstruktur, peta cakupan materi, serta paket ujian yang siap ditinjau untuk lomba.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/workspace" className="sf-btn-primary h-12 px-6 text-base">
              Jalankan Demo Utama
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </Link>
            <Link href="/exam-builder" className="sf-btn-secondary h-12 px-6">
              Lihat Penyusun Paket
            </Link>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {demoStats.map(([value, label]) => (
              <div key={label} className="sf-stat-card p-4">
                <strong className="block text-2xl text-primary">{value}</strong>
                <span className="mt-1 block text-xs font-extrabold text-on-surface-variant">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-16 top-10 hidden h-56 w-56 rounded-full bg-warning/10 blur-3xl lg:block" />
          <div className="absolute -left-12 bottom-20 hidden h-64 w-64 rounded-full bg-primary/10 blur-3xl lg:block" />

          <div className="sf-desk-card p-4 md:p-6">
            <div className="relative z-10">
              <div className="flex flex-col gap-3 border-b border-outline-variant pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="sf-tiny-label">Meja kerja ujian</p>
                  <h2 className="mt-1 text-2xl font-black text-on-surface">Dari arsip berantakan ke paket final</h2>
                </div>
                <span className="self-start rounded-full bg-primary-fixed px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary sm:self-auto">
                  Demo prototype
                </span>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
                <div className="space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">Input lama</p>
                  {messyFiles.map(([icon, file, meta, status], index) => (
                    <div key={file} className="sf-paper-strip p-4" style={{ transform: `rotate(${index === 1 ? 1.2 : index === 2 ? -0.8 : 0}deg)` }}>
                      <div className="flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-fixed text-primary">
                          <MaterialIcon name={icon} className="text-[20px]" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-black text-on-surface">{file}</p>
                          <p className="mt-1 text-xs font-bold text-on-surface-variant">{meta}</p>
                          <p className="mt-2 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-warning">{status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="sf-document-stack rounded-2xl">
                  <div className="sf-document rounded-2xl bg-white p-5">
                    <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
                      <div>
                        <p className="sf-tiny-label">Paket UAS</p>
                        <h3 className="mt-1 text-xl font-black text-primary">Matematika Kelas 8</h3>
                      </div>
                      <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-black text-success">Siap cetak</span>
                    </div>

                    <div className="sf-rail my-6 grid grid-cols-3 gap-3 text-center">
                      {[
                        ["database", "Bank Soal"],
                        ["analytics", "Cakupan"],
                        ["print", "Paket A/B/C"],
                      ].map(([icon, label]) => (
                        <div key={label} className="sf-rail-step px-3 py-3">
                          <MaterialIcon name={icon} className="mx-auto text-[20px] text-primary" />
                          <p className="mt-1 text-[11px] font-black text-on-surface">{label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-primary p-4 text-white">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-black">Komposisi paket</p>
                        <p className="text-xs font-bold text-primary-fixed">30 soal</p>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {[
                          ["12", "Mudah"],
                          ["12", "Sedang"],
                          ["6", "Sulit"],
                        ].map(([value, label]) => (
                          <div key={label} className="rounded-xl bg-white/14 p-3 text-center">
                            <strong className="block text-2xl">{value}</strong>
                            <span className="text-xs font-bold text-primary-fixed">{label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-white/20">
                        <span className="bg-white" style={{ width: "40%" }} />
                        <span className="bg-secondary-container" style={{ width: "40%" }} />
                        <span className="bg-warning" style={{ width: "20%" }} />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {[
                        ["Bilangan Berpangkat", "Lengkap", "check_circle", "text-success"],
                        ["Bangun Ruang", "Butuh soal sulit", "warning", "text-warning"],
                      ].map(([name, status, icon, tone]) => (
                        <div key={name} className="rounded-xl border border-outline-variant bg-surface-container-low p-3">
                          <div className="flex items-center gap-2">
                            <MaterialIcon name={icon} className={tone} />
                            <p className="text-sm font-black text-on-surface">{name}</p>
                          </div>
                          <p className="mt-1 text-xs font-bold text-on-surface-variant">{status}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-outline-variant bg-white/70 py-20">
        <div className="sf-container">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.2fr] lg:items-center">
            <div>
              <p className="sf-eyebrow">Transformasi kerja guru</p>
              <h2 className="sf-heading mt-3 text-4xl leading-tight text-on-surface">Bukan panel administrasi. Ini meja kerja digital untuk menyusun asesmen.</h2>
              <p className="mt-4 max-w-xl leading-8 text-on-surface-variant">
                Setiap elemen dibuat mengikuti benda yang guru kenal: arsip soal, lembar ujian, folder paket, peta cakupan, dan dokumen siap cetak.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {beforeAfter.map((group) => (
                <div key={group.title} className="sf-card p-6">
                  <p className={`sf-tiny-label ${group.tone}`}>{group.title}</p>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-bold text-on-surface-variant">
                        <span className={`mt-1 grid size-5 place-items-center rounded-full ${group.tone === "text-success" ? "bg-success/10 text-success" : "bg-red-50 text-danger"}`}>
                          <MaterialIcon name={group.tone === "text-success" ? "check" : "close"} className="text-[12px]" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {outcomes.map(([icon, title, desc]) => (
              <div key={title} className="sf-card p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-primary-fixed text-primary">
                  <MaterialIcon name={icon} className="text-[22px]" />
                </span>
                <h3 className="mt-6 text-xl font-black text-on-surface">{title}</h3>
                <p className="mt-3 leading-7 text-on-surface-variant">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sf-shell">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(([icon, title, desc]) => (
            <div key={title} className="sf-card p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-surface-container-low text-primary">
                  <MaterialIcon name={icon} className="text-[22px]" />
                </span>
                <span className="h-2 w-14 rounded-full bg-primary-fixed" />
              </div>
              <h3 className="text-lg font-black text-on-surface">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sf-shell pt-0">
        <div className="sf-tape overflow-hidden rounded-[1.5rem] border border-primary/20 bg-primary p-10 text-white shadow-[0_28px_80px_rgba(35,58,159,0.24)] md:p-14">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-primary-fixed">Alur utama demo</p>
              <h2 className="sf-heading mt-4 max-w-3xl text-4xl leading-tight">
                Landing Page ke Ruang Kerja ke Penyusun Paket ke Pratinjau Paket.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-primary-fixed">
                Ceritanya singkat dan mudah ditangkap: dari tumpukan soal lama menjadi paket ujian sekolah yang rapi dan siap dicetak.
              </p>
            </div>
            <Link href="/workspace" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-black text-primary transition hover:-translate-y-0.5">
              Mulai dari Ruang Kerja
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
