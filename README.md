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
