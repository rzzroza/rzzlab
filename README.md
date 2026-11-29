# rzzLAB

Public crypto trading signals — BTC & top coins.

**Entry · SL · TP** + multi-factor breakdown + **live price (CoinGecko)**.

## Stack
- Next.js 15 + Tailwind
- GSAP + Motion + Lenis
- Supabase (signals)
- CoinGecko (live USD price, 24h change)
- Vercel + domain rzzlab.xyz

## CoinGecko
Gratis tanpa key (rate limit rendah). Cache server 60 detik.

Opsional naikkan limit:
```
COINGECKO_API_KEY=your_demo_or_pro_key
```
Set di Vercel → Environment Variables (Production + Preview).

Symbol yang sudah di-map: BTC, ETH, SOL, BNB, XRP, ADA, DOGE, AVAX, LINK, dll.  
Tambah mapping di `src/lib/coingecko.ts` kalau butuh coin baru.

## Setup
1. Connect repo ke Vercel project **rzzlab**
2. (Opsional) Supabase: jalankan `supabase/schema.sql` + `seed.sql`, isi env
3. Domain sudah di-attach: rzzlab.xyz

## Local
```bash
npm install
cp .env.example .env.local
npm run dev
```
