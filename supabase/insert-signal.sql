-- Template: tambah sinyal baru
-- Ganti nilai di bawah, lalu Run di SQL Editor

insert into public.signals (
  symbol,
  name,
  direction,
  entry,
  stop_loss,
  take_profit,
  risk_reward,
  confidence,
  timeframe,
  status,
  summary,
  factors
) values (
  'BTC',                          -- symbol
  'Bitcoin',                      -- name
  'LONG',                         -- LONG atau SHORT
  92000,                          -- entry
  89500,                          -- stop loss
  array[95000, 98000, 102000],    -- take profit (TP1, TP2, TP3)
  2.5,                            -- risk:reward
  75,                             -- confidence 0-100
  '4H',                           -- timeframe
  'active',                       -- active | hit_tp | hit_sl | expired
  'Ringkas thesis sinyal di sini.',
  '[
    {"key": "technical", "label": "Technical", "bias": "bullish", "note": "Catatan teknikal", "weight": 0.85},
    {"key": "orderflow", "label": "Orderflow", "bias": "bullish", "note": "Catatan orderflow", "weight": 0.8},
    {"key": "macro", "label": "Macro", "bias": "neutral", "note": "Catatan makro", "weight": 0.6}
  ]'::jsonb
);
