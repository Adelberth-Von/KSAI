import type { Actor } from "@/game/types/game";

export const actors: Actor[] = [
  { id: "rina", name: "Rina", role: "Pegawai utama", avatar: "barista", color: "#7c3aed", speakingStyle: "praktis dan peduli", relevantCategories: ["Pegawai", "Beban kerja", "Operasional", "Pelayanan pelanggan"] },
  { id: "bima", name: "Bima", role: "Pemasok", avatar: "supplier", color: "#0f766e", speakingStyle: "langsung dan penuh angka", relevantCategories: ["Bahan baku", "Pemasok", "Stok", "Harga dan margin keuntungan"] },
  { id: "sari", name: "Sari", role: "Pelanggan tetap", avatar: "regular", color: "#db2777", speakingStyle: "hangat tetapi jujur", relevantCategories: ["Pelayanan pelanggan", "Loyalitas pelanggan", "Ulasan dan reputasi"] },
  { id: "dika", name: "Dika", role: "Pelanggan baru", avatar: "newcomer", color: "#2563eb", speakingStyle: "penasaran dan blak-blakan", relevantCategories: ["Kualitas produk", "Pelayanan pelanggan", "Media sosial"] },
  { id: "pak-aryo", name: "Pak Aryo", role: "Pemilik tempat", avatar: "landlord", color: "#92400e", speakingStyle: "formal dan hati-hati", relevantCategories: ["Biaya sewa", "Lokasi usaha", "Regulasi sederhana"] },
  { id: "maya", name: "Maya", role: "Ketua komunitas", avatar: "event", color: "#16a34a", speakingStyle: "bersemangat dan kolaboratif", relevantCategories: ["Pesanan besar", "Kerja sama", "Acara lokal"] },
  { id: "toni", name: "Toni", role: "Mitra pengiriman", avatar: "courier", color: "#ea580c", speakingStyle: "cepat dan solutif", relevantCategories: ["Pengiriman", "Digitalisasi", "Operasional"] },
  { id: "nara", name: "Nara", role: "Kompetitor", avatar: "competitor", color: "#dc2626", speakingStyle: "percaya diri", relevantCategories: ["Kompetitor", "Promosi", "Perubahan tren"] },
  { id: "luna", name: "Luna", role: "Kreator konten lokal", avatar: "creator", color: "#9333ea", speakingStyle: "ekspresif dan tren-sadar", relevantCategories: ["Media sosial", "Promosi", "Kesempatan pertumbuhan"] },
  { id: "mentor", name: "Bu Ratih", role: "Mentor bisnis", avatar: "mentor", color: "#4f46e5", speakingStyle: "tenang dan edukatif", relevantCategories: ["Keuangan", "Etika bisnis", "Strategi jangka panjang"] },
];

export const defaultBusinessContext = {
  businessType: "Kedai Kopi",
  productType: "minuman kopi",
  unitName: "gelas",
  supplierName: "Bima Beans",
  employeeRole: "barista",
  customerSegment: "mahasiswa dan pekerja sekitar",
  locationType: "ruko kecil dekat kampus",
};
