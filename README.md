# rzzLAB

Public crypto trading signals — BTC & top coins.

**Entry · SL · TP** dengan breakdown multi-factor:
Technical · Fundamental · On-chain · Liquidity · Orderflow · Macro · Squeeze · BTC.D

## Stack
- Next.js 15 (App Router)
- Tailwind CSS
- GSAP + Motion + Lenis
- Supabase
- Deploy: Vercel
- Domain: rzzlab.xyz

## Setup Supabase (wajib untuk data live)

1. Buat project baru di [supabase.com](https://supabase.com) (free tier).
2. Buka **SQL Editor** → New query.
3. Paste isi file `supabase/schema.sql` → Run.
4. Paste isi file `supabase/seed.sql` → Run (isi data awal).
5. Ambil credentials:
   - Project Settings → API
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Di Vercel project **rzzlab**:
   - Settings → Environment Variables
   - Tambah kedua variable di atas (Production + Preview)
   - Redeploy

Kalau env belum diisi, site otomatis pakai mock data (tetap jalan).

## Development lokal
```bash
npm install
cp .env.example .env.local   # isi Supabase keys
npm run dev
```

## Status
MVP siap pakai. Data layer sudah support Supabase + fallback mock.
