export const guru = {
  nama: "Bu Sari",
  sekolah: "SMP Negeri 5 Nusantara",
  mapel: "Matematika",
  kelas: "8",
};

export const curriculumOptions = [
  {
    jenjang: "SD/MI",
    kelas: ["1", "2", "3", "4", "5", "6"],
    mapel: [
      { nama: "Matematika", materi: ["Bilangan Cacah", "Pecahan", "Pengukuran", "Bangun Datar", "Data Sederhana"] },
      { nama: "Bahasa Indonesia", materi: ["Teks Narasi", "Ide Pokok", "Kalimat Efektif", "Puisi Anak"] },
      { nama: "IPAS", materi: ["Makhluk Hidup", "Energi", "Bumi dan Alam", "Lingkungan"] },
      { nama: "Pendidikan Pancasila", materi: ["Pancasila", "Hak dan Kewajiban", "Musyawarah"] },
      { nama: "Bahasa Inggris", materi: ["Greetings", "Numbers", "Things at School", "Daily Activities"] },
    ],
  },
  {
    jenjang: "SMP/MTs",
    kelas: ["7", "8", "9"],
    mapel: [
      { nama: "Matematika", materi: ["Bilangan Berpangkat", "Persamaan Kuadrat", "Teorema Pythagoras", "Bangun Ruang", "Statistika Dasar"] },
      { nama: "IPA", materi: ["Gerak dan Gaya", "Sistem Pencernaan", "Getaran dan Gelombang", "Listrik Statis"] },
      { nama: "IPS", materi: ["Interaksi Sosial", "Kerajaan Nusantara", "Kegiatan Ekonomi", "Peta dan Wilayah"] },
      { nama: "Bahasa Indonesia", materi: ["Teks Berita", "Teks Eksplanasi", "Cerpen", "Pidato Persuasif"] },
      { nama: "Bahasa Inggris", materi: ["Descriptive Text", "Procedure Text", "Recount Text", "Expression"] },
      { nama: "Informatika", materi: ["Berpikir Komputasional", "Algoritma", "Data", "Dampak Sosial Informatika"] },
    ],
  },
  {
    jenjang: "SMA/MA",
    kelas: ["10", "11", "12"],
    mapel: [
      { nama: "Matematika", materi: ["Fungsi", "Trigonometri", "Statistika", "Peluang", "Kalkulus Dasar"] },
      { nama: "Fisika", materi: ["Kinematika", "Dinamika", "Gelombang", "Listrik Dinamis"] },
      { nama: "Kimia", materi: ["Struktur Atom", "Ikatan Kimia", "Stoikiometri", "Asam Basa"] },
      { nama: "Biologi", materi: ["Sel", "Genetika", "Ekosistem", "Sistem Organ"] },
      { nama: "Ekonomi", materi: ["Permintaan Penawaran", "Inflasi", "Akuntansi Dasar", "Pasar Modal"] },
      { nama: "Sejarah", materi: ["Pergerakan Nasional", "Revolusi Industri", "Orde Baru", "Sejarah Dunia"] },
    ],
  },
  {
    jenjang: "SMK/MAK",
    kelas: ["10", "11", "12"],
    mapel: [
      { nama: "Matematika", materi: ["Fungsi Linear", "Statistika Terapan", "Trigonometri", "Program Linear"] },
      { nama: "Bahasa Indonesia", materi: ["Teks Laporan", "Proposal", "Surat Lamaran", "Presentasi"] },
      { nama: "Bahasa Inggris", materi: ["Job Interview", "Manual Text", "Business Email", "Report Text"] },
      { nama: "Kejuruan RPL", materi: ["Algoritma", "Basis Data", "Pemrograman Web", "Pengujian Aplikasi"] },
      { nama: "Akuntansi Dasar", materi: ["Jurnal Umum", "Buku Besar", "Neraca Saldo", "Laporan Keuangan"] },
      { nama: "Teknik Otomotif", materi: ["Sistem Mesin", "Kelistrikan", "Transmisi", "Perawatan Berkala"] },
    ],
  },
];

export const materi = [
  { nama: "Bilangan Berpangkat", total: 18, mudah: 8, sedang: 7, sulit: 3, status: "Lengkap" },
  { nama: "Persamaan Kuadrat", total: 14, mudah: 5, sedang: 6, sulit: 3, status: "Cukup" },
  { nama: "Teorema Pythagoras", total: 12, mudah: 4, sedang: 5, sulit: 3, status: "Cukup" },
  { nama: "Bangun Ruang", total: 7, mudah: 2, sedang: 4, sulit: 1, status: "Kurang" },
  { nama: "Statistika Dasar", total: 0, mudah: 0, sedang: 0, sulit: 0, status: "Belum Ada" },
];

export const soal = [
  {
    id: "SF-001",
    mapel: "Matematika",
    kelas: "8",
    materi: "Bilangan Berpangkat",
    kesulitan: "Mudah",
    teks: "Hasil dari 2^5 x 2^3 adalah ...",
    jawaban: "2^8",
  },
  {
    id: "SF-002",
    mapel: "Matematika",
    kelas: "8",
    materi: "Persamaan Kuadrat",
    kesulitan: "Sedang",
    teks: "Akar-akar dari x^2 - 5x + 6 = 0 adalah ...",
    jawaban: "2 dan 3",
  },
  {
    id: "SF-003",
    mapel: "Matematika",
    kelas: "8",
    materi: "Teorema Pythagoras",
    kesulitan: "Sedang",
    teks: "Sebuah segitiga siku-siku memiliki sisi siku-siku 6 cm dan 8 cm. Panjang sisi miringnya adalah ...",
    jawaban: "10 cm",
  },
  {
    id: "SF-004",
    mapel: "Matematika",
    kelas: "8",
    materi: "Bangun Ruang",
    kesulitan: "Sulit",
    teks: "Volume prisma segitiga dengan luas alas 24 cm2 dan tinggi 15 cm adalah ...",
    jawaban: "360 cm3",
  },
];

export const paket = {
  nama: "UAS Matematika Kelas 8",
  mapel: "Matematika",
  kelas: "8",
  jumlah: 30,
  distribusi: { mudah: 12, sedang: 12, sulit: 6 },
};

export const riwayatPaket = [
  { nama: "UAS Matematika Kelas 8", mapel: "Matematika", kelas: "8", jumlah: 30, tanggal: "15 Juni 2026", status: "Siap Cetak" },
  { nama: "Latihan Pythagoras", mapel: "Matematika", kelas: "8", jumlah: 20, tanggal: "10 Juni 2026", status: "Draft" },
  { nama: "Kuis Bilangan Berpangkat", mapel: "Matematika", kelas: "8", jumlah: 15, tanggal: "2 Juni 2026", status: "Siap Cetak" },
];
