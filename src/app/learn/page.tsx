"use client";

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Brain,
  Handshake,
  Megaphone,
  Package,
  Smile,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { materials } from "@/data/materials";
import { Card } from "@/components/ui";

const icons = { Activity, BookOpen, Brain, Handshake, Megaphone, Package, Smile, Star, TrendingUp, Users, Wallet };

export default function LearnPage() {
  const [openId, setOpenId] = useState(materials[0].id);

  return (
    <div className="page-shell">
      <div className="max-w-3xl">
        <p className="font-semibold text-indigo-700">Materi pembelajaran</p>
        <h1 className="mt-2 text-3xl font-bold">Materi singkat untuk memahami keputusan bisnis.</h1>
        <p className="mt-3 leading-7 text-slate-600">Pilih topik, baca ringkasannya, lalu gunakan saat bermain simulasi.</p>
      </div>
      <div className="mt-8 grid gap-4">
        {materials.map((material) => {
          const Icon = icons[material.icon as keyof typeof icons] ?? BookOpen;
          const open = openId === material.id;
          return (
            <Card key={material.id}>
              <button className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpenId(open ? "" : material.id)}>
                <span className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{material.title}</span>
                    <span className="block text-sm text-slate-600">{material.description}</span>
                  </span>
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{material.readTime}</span>
              </button>
              {open && (
                <div className="mt-5 grid gap-4 border-t border-slate-200 pt-5 md:grid-cols-2">
                  <p className="leading-7 text-slate-700 md:col-span-2">{material.content}</p>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <h3 className="font-bold">Contoh sederhana</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{material.example}</p>
                  </div>
                  <div className="rounded-2xl bg-red-50 p-4">
                    <h3 className="font-bold text-red-800">Kesalahan yang sering terjadi</h3>
                    <p className="mt-2 text-sm leading-6 text-red-700">{material.commonMistake}</p>
                  </div>
                  <div className="rounded-2xl bg-green-50 p-4 md:col-span-2">
                    <h3 className="font-bold text-green-800">Tips praktik</h3>
                    <p className="mt-2 text-sm leading-6 text-green-700">{material.practicalTip}</p>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
