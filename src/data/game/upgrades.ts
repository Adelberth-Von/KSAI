import type { Upgrade } from "@/game/types/game";

export const upgrades: Upgrade[] = [
  {
    id: "mini-sop",
    title: "Papan SOP Mini",
    description: "Alur kerja sederhana di dekat meja bar agar pegawai lebih konsisten.",
    cost: 900000,
    effectLabel: "Operasional +8, keluhan layanan lebih jarang.",
    unlockFlag: "upgrade_sop",
    metricBoost: { cash: -900000, stock: 0, customerSatisfaction: 2, reputation: 1, operations: 8 },
  },
  {
    id: "rak-stok",
    title: "Rak Stok Pixel",
    description: "Rak penyimpanan baru yang membuat bahan lebih rapi dan mudah dihitung.",
    cost: 750000,
    effectLabel: "Stok +10, operasional +3.",
    unlockFlag: "upgrade_stock_rack",
    metricBoost: { cash: -750000, stock: 10, customerSatisfaction: 0, reputation: 0, operations: 3 },
  },
  {
    id: "lampu-signage",
    title: "Lampu Nama Kedai",
    description: "Dekorasi kecil yang membuat kedai lebih mudah dikenali dari jalan.",
    cost: 1200000,
    effectLabel: "Reputasi +7, kepuasan +2.",
    unlockFlag: "upgrade_signage",
    metricBoost: { cash: -1200000, stock: 0, customerSatisfaction: 2, reputation: 7, operations: 0 },
  },
  {
    id: "alat-baru",
    title: "Grinder Cadangan",
    description: "Alat cadangan untuk mengurangi risiko produksi berhenti saat jam ramai.",
    cost: 1800000,
    effectLabel: "Operasional +12, risiko mesin rusak turun.",
    unlockFlag: "upgrade_grinder",
    metricBoost: { cash: -1800000, stock: 0, customerSatisfaction: 2, reputation: 2, operations: 12 },
  },
];
