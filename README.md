# BizLab - Pixel Business Adventure

BizLab adalah pixel-art narrative business simulation game untuk belajar pengelolaan UMKM. Pemain mengelola Kedai Kopi yang sedang kesulitan selama 10 minggu, menghadapi skenario prosedural, berbicara dengan karakter, membeli upgrade, menyimpan efek tertunda, dan mendapatkan ending berbeda.

## Fitur utama

- Title screen bergaya game, intro cerita, target utama, dan target bonus.
- Pixel-art business scene dengan HUD kas, stok, kepuasan pelanggan, reputasi, dan operasional.
- Karakter dialog RPG: pegawai, pemasok, pelanggan, pemilik tempat, kreator konten, mentor, dan lainnya.
- Procedural scenario generator lokal dengan seed deterministik.
- Anti-duplikasi signature dan pemeriksaan kemiripan teks sederhana.
- Outcome bersyarat berdasarkan kondisi bisnis.
- Flags, deferred events, upgrade kedai, laporan mingguan, evaluasi tengah permainan, dan multiple ending.
- LocalStorage schema version 2 untuk progress, riwayat, seed replay, tutorial, settings, dan seen signatures.
- Unit test engine dengan Vitest.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah kualitas:

```bash
npm test
npm run lint
npm run build
```

## Struktur game engine

- `src/game/types/game.ts` berisi tipe utama game session, skenario, choice, deferred event, objective, upgrade, dan ending.
- `src/game/engine/game-engine.ts` membuat session, menerapkan outcome, memproses deferred event, membeli upgrade, menghitung skor, dan memilih ending.
- `src/game/generators/scenario-generator.ts` membuat 10 skenario unik berdasarkan seed.
- `src/game/storage/game-storage.ts` menjadi satu-satunya layer localStorage untuk game baru.
- `src/data/game` berisi aktor, template skenario, strategi, modifier, upgrade, dan ending.
- `src/components/game` berisi UI pixel scene, HUD, dialog, decision card, result panel, upgrade panel, objective panel, dan ending screen.
- `src/utils` berisi seeded random, metric utility, dan text similarity.

## Cara generator bekerja

Generator memakai seeded random dari `src/utils/seeded-random.ts`. Satu seed menghasilkan susunan skenario yang sama, sedangkan seed baru menghasilkan kombinasi berbeda.

Setiap skenario dibentuk dari:

- template kategori,
- aktor,
- event type,
- trigger,
- kendala,
- modifier,
- tier kondisi bisnis,
- set strategi keputusan.

Generator menyediakan 30 template dasar, 20 trigger, 15 kendala, 12 modifier, 10 aktor, dan 15 strategi keputusan. Kombinasi akhirnya jauh lebih besar daripada daftar template.

## Anti-duplikasi

Signature skenario dibuat dari kategori, event type, aktor, trigger, kendala, set strategi, tier kondisi bisnis, dan modifier. Generator:

- menolak signature yang sudah muncul dalam session,
- menghindari signature dari riwayat lewat `bizlab_seen_scenario_signatures`,
- mencegah kategori yang sama muncul lebih dari dua kali,
- menghindari kategori yang sama berurutan jika masih ada kandidat lain,
- mengecek kemiripan teks dengan Jaccard similarity.

Generator lokal tidak diklaim tak terbatas. Jika kombinasi mulai habis, sistem tetap memilih fallback terbaik tanpa infinite loop.

## Menambah konten

- Tambah aktor di `src/data/game/actors.ts`.
- Tambah template skenario di `src/data/game/scenario-templates.ts`.
- Tambah strategi keputusan di `src/data/game/strategies.ts`.
- Tambah upgrade di `src/data/game/upgrades.ts`.
- Tambah ending di `src/data/game/endings.ts`.

## Optional AI scenario mode

Default selalu procedural lokal. Konfigurasi opsional:

```env
SCENARIO_GENERATION_MODE=procedural
```

Nilai yang disiapkan:

- `procedural`: default, tanpa API eksternal.
- `ai`: disiapkan untuk server-side generation jika endpoint dan API key tersedia.
- `hybrid`: procedural membuat struktur, AI dapat memperkaya narasi.

Arsitektur awal ada di `src/game/generators/ai-scenario-mode.ts` dan route preview `src/app/api/scenarios/route.ts`. Jangan mengekspos API key ke frontend. Jika mode AI gagal atau tidak tersedia, game tetap memakai procedural generator.

## Batasan saat ini

- Asset pixel dibuat dengan CSS, bukan sprite sheet PNG.
- Audio belum diimplementasikan; toggle suara tersedia dan default nonaktif.
- Browser console visual belum diverifikasi lewat in-app browser karena tool browser tidak tersedia di sesi ini.
