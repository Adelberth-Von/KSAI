import type { ScenarioTemplate } from "@/game/types/game";

const baseStrategies: ScenarioTemplate["strategySets"] = [
  ["hemat-kas", "jaga-kualitas", "negosiasi"],
  ["lindungi-pelanggan", "akar-masalah", "jangka-pendek"],
  ["risiko-pertumbuhan", "terima-bersyarat", "tolak-peluang"],
  ["eksperimen", "jangka-panjang", "tunda"],
  ["jaga-pegawai", "ubah-proses", "tingkatkan-kapasitas"],
];

const templateSeed = [
  ["keuangan-arus-kas", "Keuangan", ["mentor"], ["masalah", "strategis"]],
  ["harga-margin", "Harga dan margin keuntungan", ["bima", "mentor"], ["masalah"]],
  ["bahan-baku-kualitas", "Bahan baku", ["bima"], ["masalah", "konsekuensi"]],
  ["pemasok-kontrak", "Pemasok", ["bima"], ["kesempatan", "strategis"]],
  ["stok-terbatas", "Stok", ["rina", "bima"], ["masalah", "mendadak"]],
  ["pelayanan-antrean", "Pelayanan pelanggan", ["rina", "sari"], ["masalah"]],
  ["ulasan-reputasi", "Ulasan dan reputasi", ["sari", "dika", "luna"], ["masalah", "konsekuensi"]],
  ["pegawai-motivasi", "Pegawai", ["rina"], ["masalah", "strategis"]],
  ["beban-kerja", "Beban kerja", ["rina"], ["masalah", "mendadak"]],
  ["peralatan-panas", "Peralatan", ["rina"], ["mendadak", "masalah"]],
  ["operasional-sop", "Operasional", ["rina", "mentor"], ["strategis", "masalah"]],
  ["kompetitor-promo", "Kompetitor", ["nara", "sari"], ["masalah"]],
  ["promosi-lokal", "Promosi", ["luna", "mentor"], ["kesempatan"]],
  ["media-sosial-viral", "Media sosial", ["luna", "dika"], ["kesempatan", "mendadak"]],
  ["pesanan-besar", "Pesanan besar", ["maya"], ["kesempatan", "strategis"]],
  ["tren-menu", "Perubahan tren", ["luna", "dika"], ["kesempatan", "masalah"]],
  ["cuaca-musim", "Cuaca dan musim", ["toni", "sari"], ["mendadak"]],
  ["lokasi-sepi", "Lokasi usaha", ["pak-aryo", "mentor"], ["masalah"]],
  ["sewa-naik", "Biaya sewa", ["pak-aryo"], ["strategis", "masalah"]],
  ["digitalisasi-preorder", "Digitalisasi", ["toni", "mentor"], ["kesempatan", "strategis"]],
  ["pengiriman-lambat", "Pengiriman", ["toni"], ["masalah", "mendadak"]],
  ["kerja-sama-komunitas", "Kerja sama", ["maya"], ["kesempatan"]],
  ["acara-lokal", "Acara lokal", ["maya", "luna"], ["kesempatan", "mendadak"]],
  ["pertumbuhan-cabang", "Kesempatan pertumbuhan", ["mentor", "luna"], ["strategis", "kesempatan"]],
  ["etika-transparansi", "Etika bisnis", ["mentor", "sari"], ["strategis", "masalah"]],
  ["kualitas-konsistensi", "Kualitas produk", ["dika", "sari"], ["masalah", "konsekuensi"]],
  ["loyalitas-member", "Loyalitas pelanggan", ["sari"], ["kesempatan", "strategis"]],
  ["krisis-kecil", "Krisis kecil", ["rina", "toni"], ["mendadak"]],
  ["kejadian-mendadak", "Kejadian mendadak", ["rina", "pak-aryo"], ["mendadak"]],
  ["regulasi-sederhana", "Regulasi sederhana", ["pak-aryo", "mentor"], ["strategis", "masalah"]],
] as const;

export const scenarioTemplates: ScenarioTemplate[] = templateSeed.map(
  ([id, category, actorIds, eventTypes], index) => ({
    id,
    category,
    eventTypes: [...eventTypes],
    actorIds: [...actorIds],
    triggerTypes: ["pemicu utama", "tekanan mingguan", "sinyal pelanggan"],
    titleTemplates: [
      `${category} Menguji Kedai`,
      `Minggu Sulit: ${category}`,
      `Dilema ${category}`,
    ],
    descriptionTemplates: [
      "{actor} datang membawa kabar tentang {trigger}. Dengan kondisi {constraint}, kedai perlu memilih langkah yang tidak merusak keseimbangan usaha.",
      "Di {location}, tanda-tanda {trigger} mulai terasa. {actor} meminta keputusan cepat karena {constraint}.",
      "Kedai menghadapi situasi {trigger}. Pilihan minggu ini akan memengaruhi kas, pelanggan, dan operasional.",
    ],
    constraintTypes: ["kas terbatas", "stok tidak stabil", "operasional padat"],
    strategySets: [
      baseStrategies[index % baseStrategies.length],
      baseStrategies[(index + 1) % baseStrategies.length],
      baseStrategies[(index + 2) % baseStrategies.length],
    ],
    educationalConcepts: [category, "Pengambilan keputusan", "Manajemen risiko"],
    tags: [category.toLowerCase(), id],
  }),
);
