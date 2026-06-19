"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card } from "@/components/ui";
import { businessStyles, createGameSession, ownerAvatars } from "@/game/engine/game-engine";
import type { AvatarId, BusinessStyleId } from "@/game/types/game";
import { loadSeenScenarioSignatures, saveCurrentSession } from "@/game/storage/game-storage";

export default function SetupPage() {
  const router = useRouter();
  const [replaySeed, setReplaySeed] = useState<string | undefined>(undefined);
  const [playerName, setPlayerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [ownerAvatar, setOwnerAvatar] = useState<AvatarId>("barista");
  const [businessStyle, setBusinessStyle] = useState<BusinessStyleId>("komunitas");
  const [error, setError] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setReplaySeed(new URLSearchParams(window.location.search).get("seed") ?? undefined);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!playerName.trim() || !businessName.trim()) {
      setError("Nama pemain dan nama usaha perlu diisi dulu.");
      return;
    }
    const session = createGameSession({
      playerName: playerName.trim(),
      businessName: businessName.trim(),
      ownerAvatar,
      businessStyle,
      seed: replaySeed,
      seenSignatures: replaySeed ? [] : loadSeenScenarioSignatures().slice(-120),
    });
    saveCurrentSession(session);
    router.push("/tutorial");
  }

  return (
    <div className="page-shell">
      <Card className="setup-game-card">
        <p className="font-semibold text-indigo-700">Persiapan Pemilik</p>
        <h1 className="mt-2 text-3xl font-bold">Siapkan kedai sebelum minggu pertama dimulai.</h1>
        {replaySeed && <p className="mt-3 rounded-xl bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700">Replay seed: {replaySeed}</p>}
        <form className="mt-8 grid gap-6" onSubmit={submit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="font-medium">Nama pemain</span>
              <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-4 focus:ring-indigo-100" value={playerName} onChange={(event) => setPlayerName(event.target.value)} placeholder="Contoh: Rani" />
            </label>
            <label className="grid gap-2">
              <span className="font-medium">Nama usaha</span>
              <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-4 focus:ring-indigo-100" value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="Contoh: Kopi Pagi Cerah" />
            </label>
          </div>

          <fieldset>
            <legend className="font-bold">Pilih avatar pemilik</legend>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {ownerAvatars.map((avatar) => (
                <button type="button" key={avatar.id} onClick={() => setOwnerAvatar(avatar.id)} className={`setup-choice ${ownerAvatar === avatar.id ? "selected" : ""}`}>
                  <span className="mini-avatar" />
                  <strong>{avatar.title}</strong>
                  <small>{avatar.description}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-bold">Pilih gaya awal bisnis</legend>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {(Object.entries(businessStyles) as [BusinessStyleId, (typeof businessStyles)[BusinessStyleId]][]).map(([id, style]) => (
                <button type="button" key={id} onClick={() => setBusinessStyle(id)} className={`setup-choice ${businessStyle === id ? "selected" : ""}`}>
                  <strong>{style.title}</strong>
                  <small>{style.description}</small>
                </button>
              ))}
            </div>
          </fieldset>

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
          <Button type="submit">Lanjut ke Intro Cerita</Button>
        </form>
      </Card>
    </div>
  );
}
