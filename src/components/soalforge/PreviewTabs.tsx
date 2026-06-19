"use client";

import { useState } from "react";

const tabs = ["Paket A", "Paket B", "Paket C", "Kunci Jawaban"];

const soalPreview = [
  {
    teks: "Hasil dari 2^5 x 2^3 adalah ...",
    opsi: ["2^7", "2^8", "4^8", "4^15"],
  },
  {
    teks: "Akar-akar dari x^2 - 5x + 6 = 0 adalah ...",
    opsi: ["1 dan 6", "2 dan 3", "-2 dan -3", "3 dan 5"],
  },
  {
    teks: "Sebuah segitiga siku-siku memiliki sisi 6 cm dan 8 cm. Panjang sisi miringnya adalah ...",
    opsi: ["9 cm", "10 cm", "12 cm", "14 cm"],
  },
  {
    teks: "Volume prisma segitiga dengan luas alas 24 cm2 dan tinggi 15 cm adalah ...",
    opsi: ["240 cm3", "300 cm3", "360 cm3", "420 cm3"],
  },
];

export function PreviewTabs() {
  const [active, setActive] = useState("Paket A");
  const isKey = active === "Kunci Jawaban";

  return (
    <div>
      <div className="flex gap-1 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={`sf-folder-tab px-6 py-3 text-sm font-bold transition ${
              active === tab
                ? "relative z-10 -mb-px bg-white text-primary shadow-[0_-10px_24px_rgba(32,38,58,0.04)]"
                : "text-on-surface-variant hover:bg-white hover:text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="sf-document sf-page-shadow relative mx-auto min-h-[1120px] max-w-[820px] overflow-hidden rounded-b-xl rounded-tr-xl bg-white p-8 font-sans md:p-12">
        <div className="pointer-events-none absolute inset-x-12 top-1/2 -rotate-12 text-center text-5xl font-black uppercase tracking-wider text-primary/5">
          SoalForge
        </div>
        <div className="relative mb-8 border-b-4 border-double border-on-surface pb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-on-surface-variant">SMP Negeri 5 Nusantara</p>
          <h2 className="mt-2 text-xl font-black uppercase tracking-wide">Penilaian Akhir Semester</h2>
          <h3 className="mb-5 mt-1 font-semibold">Tahun Ajaran 2025/2026</h3>
          <div className="mx-auto grid max-w-md grid-cols-2 gap-x-8 gap-y-2 text-left text-sm">
            <div className="flex justify-between">
              <span>Mata Pelajaran</span>
              <span>:</span>
            </div>
            <div className="font-bold">Matematika</div>
            <div className="flex justify-between">
              <span>Kelas / Semester</span>
              <span>:</span>
            </div>
            <div className="font-bold">8 / Genap</div>
            <div className="flex justify-between">
              <span>Waktu Pengerjaan</span>
              <span>:</span>
            </div>
            <div className="font-bold">90 Menit</div>
          </div>
          <p className="mt-6 inline-flex rounded-full bg-primary-fixed px-4 py-2 text-sm font-extrabold text-primary">
            UAS Matematika Kelas 8 - {active}
          </p>
        </div>

        {isKey ? (
          <div className="relative grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
            {Array.from({ length: 30 }).map((_, index) => (
              <div key={index} className="flex justify-between border-b border-dashed border-outline-variant py-2">
                <span>Nomor {index + 1}</span>
                <strong>{["B", "B", "B", "C", "A", "D"][index % 6]}</strong>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative space-y-8">
            <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 text-xs italic">
              <strong>Petunjuk:</strong> Pilihlah satu jawaban yang paling tepat dengan memberi tanda silang pada huruf A, B, C, atau D.
            </div>
            {soalPreview.map((item, index) => (
              <div key={item.teks}>
                <div className="flex gap-4">
                  <span className="font-bold">{index + 1}.</span>
                  <div className="flex-1">
                    <p className="mb-4 leading-7">{item.teks}</p>
                    <div className="grid gap-y-3 md:grid-cols-2">
                      {item.opsi.map((opsi, opsiIndex) => (
                        <div key={opsi} className="flex items-start gap-2">
                          <span className="grid size-6 shrink-0 place-items-center rounded-full border border-outline text-xs">
                            {["A", "B", "C", "D"][opsiIndex]}
                          </span>
                          <span>{opsi}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="select-none opacity-40">
              <p className="flex gap-4">
                <span className="font-bold">5.</span>
                <span>Soal berikutnya ditata otomatis untuk paket {active.slice(-1)} dengan urutan berbeda.</span>
              </p>
            </div>
          </div>
        )}
        <div className="relative mt-16 border-t border-outline-variant pt-4 text-center text-[10px] font-semibold text-outline">
          Halaman 1 dari 6 - Dibuat otomatis dengan SoalForge
        </div>
      </div>
    </div>
  );
}
