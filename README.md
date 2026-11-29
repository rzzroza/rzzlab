# rzzLAB

Public crypto trading signals — BTC & top coins.

**Entry · SL · TP** + multi-factor breakdown + **live price**.

## Stack
- Next.js 15 + Tailwind
- GSAP + Motion + Lenis
- Supabase (signals)
- **Binance** public API (primary live price)
- CoinGecko (fallback)
- Vercel + rzzlab.xyz

## Live prices
1. **Binance** spot `*/USDT` — no key, cache 15s  
2. **CoinGecko** — kalau Binance gagal / pair tidak ada

Footer menampilkan sumber yang dipakai.

Opsional env:
```
COINGECKO_API_KEY=
BINANCE_API_BASE=https://data-api.binance.vision
```

## Local
```bash
npm install
cp .env.example .env.local
npm run dev
```
