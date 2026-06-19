import type { GameEnding } from "@/game/types/game";

export const endings: GameEnding[] = [
  {
    id: "kedai-bersinar",
    title: "Kedai Kembali Bersinar",
    description: "Kedai bertahan dengan kas, reputasi, dan pelanggan yang cukup kuat. Warga sekitar mulai melihat kedai sebagai tempat yang stabil dan bisa dipercaya.",
    tone: "baik",
  },
  {
    id: "bertahan-tipis",
    title: "Bertahan Tipis",
    description: "Kedai berhasil melewati 10 minggu, tetapi beberapa indikator masih perlu diperbaiki. Perjalanan belum sempurna, namun usaha punya dasar untuk lanjut.",
    tone: "campuran",
  },
  {
    id: "ramai-tapi-rapuh",
    title: "Ramai tapi Rapuh",
    description: "Pendapatan sempat naik, tetapi tekanan operasional dan pelanggan membuat kedai perlu menata ulang strategi.",
    tone: "campuran",
  },
  {
    id: "belajar-dari-krisis",
    title: "Belajar dari Krisis",
    description: "Usaha belum berhasil bertahan, tetapi keputusan yang dibuat menunjukkan area penting yang perlu dipelajari sebelum mencoba lagi.",
    tone: "gagal",
  },
];
