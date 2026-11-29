# rzzLAB

Public crypto trading signals — Bitcoin & top coins.

**Entry · SL · TP** berdasarkan analisis multi-faktor wajib + harga live.

> **Aturan inti:** Setiap sinyal entry **wajib** dibentuk dari 20 faktor pergerakan pasar di bawah. Tidak ada sinyal yang boleh dipublikasikan tanpa mempertimbangkan kerangka ini (bias bullish / bearish / neutral + catatan singkat per faktor yang relevan).

---

## Keputusan produk (tetap — jangan dibelokkan saat garap)

Bag ini mengunci arah supaya pembaca web dan yang mengerjakan kode **tidak salah paham**.

| Topik | Keputusan |
|-------|-----------|
| **Cakupan aset** | **MVP:** majors dulu (BTC, ETH, SOL, BNB + alt yang memang ada sinyalnya). **Target jangka panjang:** perluas ke ~top 250 crypto di feed, bertahap. Jangan paksa 250 pair kosong di MVP. |
| **Akses / login** | **100% publik.** Siapa saja bisa lihat sinyal tanpa akun. Tidak ada area member di MVP. Auth/member hanya jika diputuskan ulang nanti — bukan default. |
| **Siapa input sinyal** | **Manual oleh operator** (SQL `insert-signal.sql` atau admin sederhana nanti). Bukan fully auto entry dari bot di MVP. Arah “full multi-factor” = **setiap sinyal wajib diisi dengan kerangka 20 faktor**, bukan berarti mesin trading otomatis tanpa review. Semi-otomatis (bantuan data) boleh ditambah kemudian, tetap free-tier aware. |
| **Halaman `/method`** | **Wajib selaras README:** ringkas cara baca sinyal di atas + **daftar 20 faktor** (bukan versi lain yang bertentangan). User web dan dev baca sumber kebenaran yang sama. |
| **Strategi bisnis** | **Tidak jadi fokus README/produk teknis.** Tidak ada janji monetisasi, membership berbayar, atau alert premium di dokumen ini. Fokus: sinyal publik, jelas, multi-faktor, 0 budget. |
| **Budget** | **Rp 0** — Vercel free, Supabase free, API publik Binance/CoinGecko. |
| **Design** | Jelas, simpel, modern, profesional, **anti template AI**. |

Kalau suatu fitur bertentangan dengan tabel di atas, **tabel ini yang menang** sampai README diubah sengaja.

---

## 20 Faktor wajib (kerangka sinyal)

### On-Chain & Suplai
1. **Supply & Demand** — penawaran vs permintaan di pasar
2. **Max supply Bitcoin** — batas 21 juta koin
3. **Bitcoin halving** — pemotongan block reward tiap ~4 tahun
4. **Biaya mining & hash rate** — biaya produksi + keamanan jaringan
5. **Token burn, vesting & tokenomics** — mekanisme suplai aset non-BTC
6. **Upgrade jaringan & hard fork** — perubahan protokol yang memengaruhi nilai

### Makro & Regulasi
7. **Suku bunga bank sentral (The Fed)** — kebijakan moneter global
8. **Inflasi & kekuatan USD (DXY)** — daya beli & tekanan risk assets
9. **Regulasi, pajak & kebijakan pemerintah** — kepatuhan & akses pasar
10. **Geopolitik & krisis perbankan** — shock likuiditas & safe-haven flows

### Institusi & Likuiditas
11. **Net inflow/outflow Spot ETF & institusi** — arus dana terstruktur
12. **Adopsi korporasi & negara** — treasury, legal tender, partnership
13. **Aktivitas whale & exchange inflow/outflow** — distribusi & tekanan jual/beli besar
14. **Minting & suplai stablecoin (USDT, USDC)** — proxy likuiditas on-ramp
15. **Listing di bursa utama** — akses retail & volume baru

### Derivatif, Psikologi & Ekosistem
16. **Likuidasi leverage & open interest** — crowding & cascade risk
17. **Funding rate pasar futures** — bias long/short spekulatif
18. **Sentimen media, FOMO & FUD (Fear & Greed Index)** — ekstrem psikologi
19. **Hack, eksploitasi & kegagalan protokol** — risk event & contagion
20. **Adopsi ekosistem, pengguna aktif & TVL** — fundamental utility on-chain

### Cara dipakai di produk
- Setiap sinyal menyimpan **breakdown faktor** (bias + note + weight).
- Faktor yang tidak material untuk setup tersebut boleh ditandai **neutral** dengan alasan singkat — bukan diabaikan diam-diam.
- Entry / SL / TP harus konsisten dengan bobot faktor yang dominan (bukan chart-only).

---

## Target strategi

### Tujuan produk
| Target | Keterangan |
|--------|------------|
| Publik | Siapa saja bisa lihat sinyal (tanpa login) — lihat **Keputusan produk** |
| Fokus aset | MVP majors → jangka panjang ~250 pair (bertahap) |
| Output sinyal | **Entry · Stop Loss · Take Profit** (bisa multi-TP) |
| Metodologi | Wajib 20 faktor + teknikal / orderflow sebagai konfirmasi |
| Transparansi | Breakdown faktor, confidence, R:R, timeframe di setiap sinyal |
| Harga live | Entry vs pasar real-time (Binance → CoinGecko) |
| Budget | **Rp 0** — free tier only |
| Design | Jelas, simpel, modern, profesional, **anti template AI** |

### Target kualitas sinyal
- Tidak ada sinyal “entry only dari chart” tanpa konteks 20 faktor.
- Confidence score mencerminkan seberapa banyak faktor yang align.
- Status siklus: `active` → `hit_tp` / `hit_sl` / `expired`.
- Disclaimer selalu terlihat (bukan saran keuangan).

### Target teknis / infrastruktur
| Layer | Target |
|-------|--------|
| Frontend | Next.js 15 App Router, TypeScript, Tailwind |
| Animasi | GSAP, Motion, Lenis (smooth, tidak berlebihan) |
| Data sinyal | Supabase (RLS public read) + fallback mock |
| Input sinyal | Manual operator (SQL / admin nanti) |
| Harga | Binance public (utama), CoinGecko (fallback) |
| Hosting | Vercel |
| Domain | rzzlab.xyz (+ www redirect) |
| Deploy | Git push → production |

### Roadmap arah (bukan janji fitur)
1. **MVP (sekarang)** — feed sinyal + detail + live price + mock/Supabase  
2. **Data** — schema faktor lebih lengkap (20 keys), seed realistis  
3. **Ops** — input sinyal (SQL template → form admin sederhana)  
4. **Scale aset** — mapping lebih banyak symbol menuju top 250  
5. **Opsional nanti** — filter pair, riwayat closed signals (tetap publik & free-tier aware)

---

## Struktur web

### Peta halaman (URL)
```
/                     → Feed sinyal aktif (kartu: entry, SL, TP1, live price, faktor)
/signals/[id]         → Detail 1 sinyal (thesis, full factor breakdown, live vs entry)
/method               → Metodologi: cara baca + 20 faktor (mirror keputusan README)
```

### Tree repo lengkap
```
rzzlab/
├── .env.example              # Contoh env (Supabase, CoinGecko, Binance)
├── .gitignore
├── README.md                 # Dokumentasi ini — sumber kebenaran arah produk
├── package.json              # Dependensi & script npm
├── next.config.ts            # Konfigurasi Next.js
├── tsconfig.json             # TypeScript + alias @/ → src/
├── postcss.config.mjs
├── tailwind.config.ts        # Tema dark, warna signal-long/short
├── src/
│   ├── app/                  # App Router = halaman & URL
│   ├── components/           # UI reusable
│   └── lib/                  # Logika data, API, tipe
└── supabase/                 # SQL schema/seed (dijalankan di dashboard)
```

### Root — konfigurasi
| File | Fungsi |
|------|--------|
| `package.json` | Dependensi & script (`dev`, `build`, `start`) |
| `next.config.ts` | Konfigurasi Next.js |
| `tsconfig.json` | TypeScript; path `@/` mengarah ke `src/` |
| `tailwind.config.ts` | Warna base, signal-long/short, font |
| `postcss.config.mjs` | Pipeline CSS (Tailwind) |
| `.env.example` | Template env: Supabase, CoinGecko, Binance |
| `.gitignore` | Abaikan `node_modules`, `.env.local`, build output |
| `README.md` | Metodologi, keputusan produk, strategi, struktur, stack |

### `src/app/` — halaman (routing)
Nama folder = URL. Ini lapisan yang user lihat.

```
src/app/
├── layout.tsx              → kerangka semua halaman (HTML, font, global shell)
├── globals.css             → style global + utility Tailwind
├── page.tsx                → URL /           — feed sinyal aktif
├── method/
│   └── page.tsx            → URL /method     — metodologi (20 faktor)
└── signals/
    └── [id]/
        └── page.tsx        → URL /signals/:id — detail satu sinyal
```

| File | Peran |
|------|--------|
| `layout.tsx` | Dipakai semua route. Metadata, import CSS, bungkus children (+ SmoothScroll). |
| `globals.css` | Reset ringan, warna base, tipografi. |
| `page.tsx` (home) | Server: `getActiveSignals()` + `getLivePrices()` → grid `SignalCard`. |
| `method/page.tsx` | Cara baca sinyal + 20 faktor — **harus selaras** bagian Keputusan & 20 Faktor di README. |
| `signals/[id]/page.tsx` | Dynamic route: `getSignal(id)` + harga live → thesis, SL/TP, breakdown faktor. |

`[id]` = segmen dinamis. Contoh: `/signals/btc-long-001` → `params.id = "btc-long-001"`.

### `src/components/` — UI reusable
Hanya tampilan; logika bisnis ada di `lib/`.

```
src/components/
├── Header.tsx           → navigasi (logo, link Signals / Method)
├── SignalCard.tsx       → kartu feed: entry, SL, TP, live price, badge faktor
├── FactorBadge.tsx      → chip bias bullish / bearish / neutral
└── SmoothScroll.tsx     → init Lenis (smooth scroll)
```

| Komponen | Keterangan |
|----------|------------|
| `Header` | Link antar halaman |
| `SignalCard` | Client component (Motion); props: `signal`, `live?`, `index` |
| `FactorBadge` | Warna sesuai bias faktor |
| `SmoothScroll` | Lenis di root layout |

### `src/lib/` — logika & data
```
src/lib/
├── types.ts             → Signal, Factor, LivePrice, Direction, FactorKey
├── utils.ts             → cn(), formatPrice(), formatTimeAgo()
├── signals.ts           → getActiveSignals(), getSignal() — Supabase atau mock
├── supabase.ts          → client Supabase, mapRowToSignal, isSupabaseConfigured
├── mock-signals.ts      → data contoh jika DB belum terhubung
├── binance.ts           → harga spot Binance (sumber utama)
├── coingecko.ts         → harga CoinGecko (fallback)
└── prices.ts            → getLivePrices() = Binance dulu, gap diisi CoinGecko
```

| File | Peran |
|------|--------|
| `types.ts` | Kontrak data TypeScript |
| `signals.ts` | Satu pintu ambil sinyal; fallback mock otomatis |
| `supabase.ts` | `createClient` + mapper baris DB → `Signal` |
| `mock-signals.ts` | Array sinyal demo (BTC, ETH, SOL, BNB, …) |
| `binance.ts` | `GET /api/v3/ticker/24hr` untuk pair `*USDT` |
| `coingecko.ts` | Fallback + map symbol → coin id |
| `prices.ts` | API tunggal yang dipanggil halaman |
| `utils.ts` | Format angka & waktu untuk UI |

### `supabase/` — database (bukan runtime Next)
Dijalankan manual di **SQL Editor** Supabase dashboard.

```
supabase/
├── schema.sql           → CREATE TABLE signals + index + RLS public SELECT
├── seed.sql             → data awal contoh
└── insert-signal.sql    → template INSERT sinyal baru (input operator)
```

### Alur data (runtime)
```
[Supabase table: signals] ──┐
                            ├──► getActiveSignals() / getSignal()
[mock-signals.ts] ──────────┘              │
                                           ▼
                                  UI (card / detail)
                                           ▲
[Binance ticker 24hr] ──┐                  │
                        ├──► getLivePrices() ──► price + %24h + vs entry
[CoinGecko simple/price]┘
```

**Home `/`:**
1. `getActiveSignals()`  
2. `getLivePrices(symbols)`  
3. Render `SignalCard` per sinyal  

**Detail `/signals/[id]`:**
1. `getSignal(id)`  
2. `getLivePrices([symbol])`  
3. Tampil entry / SL / TP / thesis / faktor / % vs entry  

### Prinsip UI (anti template AI)
- Dark trading-desk, tipografi tegas, data-dense
- Hierarki jelas: **Entry > SL > TP**, baru thesis & faktor
- Bukan hero generik + features + pricing + CTA panjang
- Animasi halus (GSAP / Motion / Lenis), bukan dekorasi berlebihan

### Belum ada di repo (sengaja, selaras keputusan produk)
- `src/app/api/` — belum perlu; fetch server-side di page
- Admin UI — input masih SQL; form admin = roadmap ops
- Auth / member pages — **tidak** di MVP (publik full)

---

## Stack
- Next.js 15 + Tailwind
- GSAP + Motion + Lenis
- Supabase (penyimpanan sinyal)
- **Binance** public API (harga live utama)
- CoinGecko (fallback harga)
- Vercel + domain **rzzlab.xyz**

## Live prices
1. **Binance** spot `*/USDT` — tanpa API key, cache ~15s
2. **CoinGecko** — jika Binance gagal / pair tidak tersedia

Footer menampilkan sumber harga yang dipakai.

Opsional env:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
COINGECKO_API_KEY=
BINANCE_API_BASE=https://data-api.binance.vision
```

## Local
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Setup singkat production
1. Connect GitHub repo `rzzroza/rzzlab` ke Vercel project **rzzlab**
2. (Opsional) Supabase: jalankan `schema.sql` + `seed.sql`, isi 2 env di Vercel, redeploy
3. Domain: `rzzlab.xyz` + `www` sudah di-attach ke project

## Disclaimer
Sinyal bersifat informatif / edukatif. Bukan saran investasi. Trading crypto berisiko tinggi; selalu kelola risiko sendiri.
