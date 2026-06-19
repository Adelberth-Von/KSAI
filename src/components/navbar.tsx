"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { MaterialIcon } from "@/components/soalforge/MaterialIcon";

const links = [
  { href: "/workspace", label: "Ruang Kerja" },
  { href: "/bank-soal", label: "Bank Soal" },
  { href: "/exam-builder", label: "Buat Paket" },
  { href: "/coverage-analysis", label: "Cakupan" },
  { href: "/riwayat-paket", label: "Riwayat" },
];

function isActivePath(pathname: string, href: string) {
  if (pathname === href) return true;
  if (href === "/exam-builder" && pathname === "/exam-preview") return true;
  if (href === "/bank-soal" && pathname === "/tambah-soal") return true;
  return false;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-[#fffdf9]/92 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-primary" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-white shadow-[0_10px_20px_rgba(35,58,159,0.16)]">
            <MaterialIcon name="description" className="text-[19px]" />
          </span>
          <span>SoalForge</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 px-1 py-5 text-sm font-semibold transition ${
                  active ? "border-primary text-primary" : "border-transparent text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="relative hidden items-center gap-4 md:flex">
          <button
            type="button"
            className="rounded-full p-2 text-primary transition hover:bg-surface-container"
            aria-label="Notifikasi"
            onClick={() => setNotificationsOpen((value) => !value)}
          >
            <MaterialIcon name="notifications" />
          </button>
          {notificationsOpen && (
            <div className="absolute right-28 top-12 z-50 w-80 rounded-2xl border border-outline-variant bg-white p-4 text-left shadow-[0_24px_70px_rgba(16,22,38,0.16)]">
              <p className="sf-tiny-label">Notifikasi</p>
              <div className="mt-3 space-y-3">
                {[
                  ["Cakupan Bangun Ruang perlu soal sulit", "warning", "text-warning"],
                  ["Draft UAS Matematika Kelas 8 siap ditinjau", "check_circle", "text-success"],
                  ["Impor foto tersedia di Tambah Soal", "upload_file", "text-primary"],
                ].map(([text, icon, tone]) => (
                  <div key={text} className="flex gap-3 rounded-xl bg-surface-container-low p-3 text-sm font-semibold text-on-surface-variant">
                    <MaterialIcon name={icon} className={`mt-0.5 ${tone}`} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 border-l border-outline-variant pl-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-on-surface">Bu Sari</p>
              <p className="text-xs font-semibold text-on-surface-variant">Matematika</p>
            </div>
            <span className="grid size-10 place-items-center overflow-hidden rounded-full border border-outline-variant bg-primary-fixed text-primary">
              <MaterialIcon name="person" className="text-[22px]" />
            </span>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg border border-outline-variant p-2 text-on-surface md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Buka menu navigasi"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-outline-variant bg-surface px-4 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-on-surface-variant hover:bg-surface-container hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-on-surface-variant sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-bold text-on-surface">SoalForge</p>
        <p>Bank soal rapi, cakupan jelas, paket ujian siap cetak untuk guru.</p>
      </div>
    </footer>
  );
}
