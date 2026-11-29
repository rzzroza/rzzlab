# rzzLAB

Public crypto trading signals — Bitcoin & top coins.

**Entry · SL · TP** berdasarkan analisis multi-faktor wajib + harga live.

> **Aturan inti:** Setiap sinyal entry **wajib** dibentuk dari 20 faktor pergerakan pasar di bawah. Tidak ada sinyal yang boleh dipublikasikan tanpa mempertimbangkan kerangka ini (bias bullish / bearish / neutral + catatan singkat per faktor yang relevan).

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
| Publik | Siapa saja bisa lihat sinyal (tanpa login wajib di MVP) |
| Fokus aset | Bitcoin + top crypto (target jangka panjang ~250 pair utama) |
| Output sinyal | **Entry · Stop Loss · Take Profit** (bisa multi-TP) |
| Metodologi | Wajib 20 faktor di atas + teknikal / orderflow sebagai konfirmasi |
| Transparansi | Setiap sinyal menampilkan breakdown faktor, confidence, R:R, timeframe |
| Harga live | Bandingkan entry vs harga pasar real-time (Binance → CoinGecko) |
| Budget | **Rp 0** — free tier only (Vercel, Supabase, public APIs) |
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
| Harga | Binance public (utama), CoinGecko (fallback) |
| Hosting | Vercel |
| Domain | rzzlab.xyz (+ www redirect) |
| Deploy | Git push → production |

### Roadmap arah (bukan janji fitur)
1. **MVP (sekarang)** — feed sinyal + detail + live price + mock/Supabase  
2. **Data** — schema faktor lebih lengkap (20 keys), seed realistis  
3. **Ops** — cara input sinyal baru (SQL template / form admin sederhana)  
4. **Scale aset** — mapping lebih banyak symbol (top 250)  
5. **Opsional nanti** — filter pair, riwayat closed signals, alert (tetap free-tier aware)

---

## Struktur web

### Peta halaman
```
/                     → Feed sinyal aktif (kartu: entry, SL, TP1, live price, faktor)
/signals/[id]         → Detail 1 sinyal (thesis, full factor breakdown, live vs entry)
/method               → Penjelasan metodologi (20 faktor + cara baca sinyal)
```

### Struktur folder (repo)
```
src/
  app/
    page.tsx                 # Home — list active signals
    layout.tsx               # Shell, font, global
    globals.css
    method/page.tsx          # Metodologi
    signals/[id]/page.tsx   # Detail sinyal
  components/
    Header.tsx
    SignalCard.tsx           # Kartu feed + live price
    FactorBadge.tsx
    SmoothScroll.tsx         # Lenis
  lib/
    types.ts                 # Signal, Factor, LivePrice
    signals.ts               # Supabase + mock
    supabase.ts
    mock-signals.ts
    binance.ts               # Harga utama
    coingecko.ts             # Fallback harga
    prices.ts                # Unified Binance → CoinGecko
    utils.ts
supabase/
  schema.sql
  seed.sql
  insert-signal.sql
```

### Alur data
```
[Supabase signals] ──┐
                     ├──► getActiveSignals() / getSignal()
[mock-signals] ──────┘              │
                                    ▼
                           UI (card / detail)
                                    │
[Binance ticker] ──┐                │
                   ├──► getLivePrices() ──► harga + %24h + vs entry
[CoinGecko] ───────┘
```

### Prinsip UI (anti template AI)
- Dark trading-desk, tipografi tegas, data-dense
- Hierarki jelas: **Entry > SL > TP**, baru thesis & faktor
- Bukan hero generik + features + pricing + CTA panjang
- Animasi halus (GSAP / Motion / Lenis), bukan dekorasi berlebihan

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

## Disclaimer
Sinyal bersifat informatif / edukatif. Bukan saran investasi. Trading crypto berisiko tinggi; selalu kelola risiko sendiri.
