# rzzLAB

Public crypto trading signals — BTC & top coins.

**Entry · SL · TP** dengan breakdown multi-factor:
Technical · Fundamental · On-chain · Liquidity · Orderflow · Macro · Squeeze · BTC.D

## Stack
- Next.js 15 + Tailwind
- GSAP + Motion + Lenis
- Supabase
- Vercel + domain rzzlab.xyz

## Setup final (wajib dilakukan di browser kamu)

### 1. Hubungkan GitHub → Vercel
1. Buka https://vercel.com/dashboard
2. Project **rzzlab** → Settings → Git
3. Connect Repository → pilih `rzzroza/rzzlab`
4. Kalau diminta, izinkan akses repo di GitHub (Vercel GitHub App)
5. Deploy otomatis jalan setelah connect

### 2. Supabase
1. https://supabase.com/dashboard → buat / buka project
2. SQL Editor → jalankan `supabase/schema.sql`
3. SQL Editor → jalankan `supabase/seed.sql`
4. Settings → API → copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Vercel → rzzlab → Settings → Environment Variables → tambah kedua key (Production + Preview)
6. Redeploy

### 3. Domain rzzlab.xyz
1. Vercel → rzzlab → Settings → Domains → Add `rzzlab.xyz` dan `www.rzzlab.xyz`
2. Ikuti instruksi DNS (CNAME/A record) di domain registrar kamu

### Tambah sinyal baru
Jalankan template di `supabase/insert-signal.sql` (edit nilainya dulu).

## Local dev
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Status
Kode, schema, seed, UI, data layer, dan project Vercel sudah selesai.
Tinggal 3 langkah di atas dari sisi kamu.
