-- Seed initial signals (run after schema.sql)
-- You can re-run this; it uses fixed UUIDs so it is idempotent with ON CONFLICT

insert into public.signals (
  id, symbol, name, direction, entry, stop_loss, take_profit,
  risk_reward, confidence, timeframe, status, summary, factors, created_at
) values
(
  'a1000000-0000-4000-8000-000000000001',
  'BTC',
  'Bitcoin',
  'LONG',
  91250,
  88400,
  array[94500, 97800, 102000],
  2.4,
  78,
  '4H',
  'active',
  'Struktur higher-low di 4H + funding rate netral + open interest naik tipis. Macro liquidity masih support risk-on.',
  '[
    {"key": "technical", "label": "Technical", "bias": "bullish", "note": "Break retest 90.8k, RSI 4H belum overbought", "weight": 0.9},
    {"key": "orderflow", "label": "Orderflow", "bias": "bullish", "note": "Absorption di bid 90.5-91k, delta positif", "weight": 0.85},
    {"key": "onchain", "label": "On-chain", "bias": "neutral", "note": "Exchange outflow stabil, whale accumulation sedang", "weight": 0.6},
    {"key": "liquidity", "label": "Liquidity", "bias": "bullish", "note": "Liquidity void di atas 94k masih terbuka", "weight": 0.75},
    {"key": "macro", "label": "Macro", "bias": "bullish", "note": "USD liquidity + yield curve stabil", "weight": 0.7},
    {"key": "btcd", "label": "BTC.D", "bias": "neutral", "note": "Dominance sideways, altseason belum kuat", "weight": 0.5}
  ]'::jsonb,
  now() - interval '45 minutes'
),
(
  'a1000000-0000-4000-8000-000000000002',
  'ETH',
  'Ethereum',
  'SHORT',
  3120,
  3245,
  array[2980, 2850, 2720],
  2.1,
  71,
  '1H',
  'active',
  'Rejection di supply 3.15-3.18k. Funding rate elevated. Korelasi dengan BTC lemah saat ini.',
  '[
    {"key": "technical", "label": "Technical", "bias": "bearish", "note": "Double top 1H + bearish divergence RSI", "weight": 0.85},
    {"key": "orderflow", "label": "Orderflow", "bias": "bearish", "note": "Aggressive selling di ask 3.12k+", "weight": 0.8},
    {"key": "squeeze", "label": "Squeeze", "bias": "bearish", "note": "Long liquidation cluster di bawah 3.0k", "weight": 0.7},
    {"key": "fundamental", "label": "Fundamental", "bias": "neutral", "note": "ETF flow mixed, staking yield stabil", "weight": 0.5},
    {"key": "macro", "label": "Macro", "bias": "neutral", "note": "Risk appetite sedang, bukan risk-off kuat", "weight": 0.55}
  ]'::jsonb,
  now() - interval '2 hours'
),
(
  'a1000000-0000-4000-8000-000000000003',
  'SOL',
  'Solana',
  'LONG',
  178.4,
  169.2,
  array[189, 198, 210],
  2.8,
  74,
  '4H',
  'active',
  'Breakout range + volume confirmation. On-chain activity & fee revenue masih kuat relatif ke harga.',
  '[
    {"key": "technical", "label": "Technical", "bias": "bullish", "note": "Range break 176 + retest held", "weight": 0.88},
    {"key": "onchain", "label": "On-chain", "bias": "bullish", "note": "Active addresses & tx count rising", "weight": 0.8},
    {"key": "liquidity", "label": "Liquidity", "bias": "bullish", "note": "Thin liquidity di atas 190, gap potensial", "weight": 0.7},
    {"key": "orderflow", "label": "Orderflow", "bias": "bullish", "note": "CVD rising, spot led", "weight": 0.75},
    {"key": "btcd", "label": "BTC.D", "bias": "bullish", "note": "BTC.D declining → alt favorable", "weight": 0.65}
  ]'::jsonb,
  now() - interval '3 hours'
),
(
  'a1000000-0000-4000-8000-000000000004',
  'BNB',
  'BNB',
  'LONG',
  642,
  618,
  array[675, 698, 720],
  2.2,
  66,
  '1D',
  'active',
  'Higher timeframe structure intact. Relative strength vs BTC sedang membaik.',
  '[
    {"key": "technical", "label": "Technical", "bias": "bullish", "note": "Daily higher low + MA support", "weight": 0.8},
    {"key": "fundamental", "label": "Fundamental", "bias": "bullish", "note": "Burn mechanism + chain activity", "weight": 0.7},
    {"key": "macro", "label": "Macro", "bias": "neutral", "note": "Tidak ada catalyst makro kuat", "weight": 0.5}
  ]'::jsonb,
  now() - interval '6 hours'
)
on conflict (id) do update set
  symbol = excluded.symbol,
  name = excluded.name,
  direction = excluded.direction,
  entry = excluded.entry,
  stop_loss = excluded.stop_loss,
  take_profit = excluded.take_profit,
  risk_reward = excluded.risk_reward,
  confidence = excluded.confidence,
  timeframe = excluded.timeframe,
  status = excluded.status,
  summary = excluded.summary,
  factors = excluded.factors,
  updated_at = now();
