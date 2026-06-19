import Link from "next/link";
import { Coffee, Shirt, Utensils } from "lucide-react";
import { Card } from "@/components/ui";

const businesses = [
  { title: "Kedai Kopi", description: "Kelola menu, stok, pelayanan, pegawai, dan reputasi kedai.", active: true, icon: Coffee },
  { title: "Toko Pakaian", description: "Segera hadir untuk simulasi persediaan dan tren produk.", active: false, icon: Shirt },
  { title: "Usaha Katering", description: "Segera hadir untuk simulasi pesanan besar dan operasional dapur.", active: false, icon: Utensils },
];

export default function BusinessPage() {
  return (
    <div className="page-shell">
      <div className="max-w-3xl">
        <p className="font-semibold text-indigo-700">Pilih bisnis</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Mulai dari bisnis yang sederhana dan dekat dengan kehidupan sehari-hari.</h1>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {businesses.map((business) => (
          <Card key={business.title} className={!business.active ? "opacity-75" : ""}>
            <business.icon className="text-indigo-600" size={32} />
            <h2 className="mt-5 text-xl font-bold">{business.title}</h2>
            <p className="mt-2 min-h-20 text-sm leading-6 text-slate-600">{business.description}</p>
            {business.active ? (
              <Link href="/setup" className="btn-link-primary mt-5 w-full">Pilih Kedai Kopi</Link>
            ) : (
              <button disabled className="mt-5 min-h-11 w-full rounded-xl border border-slate-200 bg-slate-100 px-4 text-sm font-bold text-slate-500">
                Segera Hadir
              </button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
