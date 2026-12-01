-- Template: tambah sinyal baru (Kerangka 20 Faktor Wajib rzzLAB)
-- Ganti nilai di bawah, lalu Run di Supabase SQL Editor

insert into public.signals (
  symbol,
  name,
  direction,
  entry,
  stop_loss,
  take_profit,
  risk_reward,
  confidence,
  win_rate,
  timeframe,
  status,
  summary,
  factors
) values (
  'BTC',                          -- symbol
  'Bitcoin',                      -- name
  'LONG',                         -- LONG atau SHORT
  58400,                          -- entry
  56900,                          -- stop loss
  array[60650, 62450, 64800],     -- take profit (TP1, TP2, TP3)
  2.7,                            -- risk:reward (ke target TP2)
  80,                             -- confidence 0-100
  79,                             -- win_rate 0-100
  '4H',                           -- timeframe
  'active',                       -- active | hit_tp | hit_sl | expired
  'Ringkas thesis sinyal di sini.',
  '[
    {"key": "supply_demand", "label": "Supply & Demand", "bias": "bullish", "note": "Penyerapan spot kuat", "weight": 0.85},
    {"key": "max_supply_btc", "label": "Max supply Bitcoin", "bias": "bullish", "note": "Batas 21M koin", "weight": 0.75},
    {"key": "btc_halving", "label": "Bitcoin halving", "bias": "bullish", "note": "Fase pasca halving berjalan", "weight": 0.70},
    {"key": "mining_hashrate", "label": "Biaya mining & hash rate", "bias": "bullish", "note": "Hashrate solid", "weight": 0.70},
    {"key": "tokenomics_burn", "label": "Token burn & tokenomics", "bias": "neutral", "note": "Non-applicable untuk BTC", "weight": 0.40},
    {"key": "network_upgrade", "label": "Upgrade jaringan & fork", "bias": "neutral", "note": "Jaringan stabil", "weight": 0.40},
    {"key": "fed_rates", "label": "Suku bunga The Fed", "bias": "bullish", "note": "Kebijakan melonggar", "weight": 0.75},
    {"key": "inflation_dxy", "label": "Inflasi & DXY", "bias": "neutral", "note": "DXY tertahan", "weight": 0.60},
    {"key": "regulation_gov", "label": "Regulasi & kebijakan", "bias": "bullish", "note": "Regulasi makin jelas", "weight": 0.70},
    {"key": "geopolitics_banking", "label": "Geopolitik & perbankan", "bias": "neutral", "note": "Kondisi stabil", "weight": 0.50},
    {"key": "etf_institutional", "label": "Inflow Spot ETF", "bias": "bullish", "note": "Net inflow positif", "weight": 0.90},
    {"key": "corp_adoption", "label": "Adopsi korporasi & negara", "bias": "bullish", "note": "Treasury korporasi aktif", "weight": 0.70},
    {"key": "whale_exchange_flows", "label": "Whale & bursa outflow", "bias": "bullish", "note": "Cadangan bursa turun", "weight": 0.80},
    {"key": "stablecoin_supply", "label": "Suplai stablecoin", "bias": "bullish", "note": "Minting baru naik", "weight": 0.80},
    {"key": "exchange_listing", "label": "Listing bursa utama", "bias": "neutral", "note": "Likuiditas bursa mapan", "weight": 0.40},
    {"key": "liquidations_oi", "label": "Likuidasi & Open Interest", "bias": "bullish", "note": "Leverage ter-reset", "weight": 0.75},
    {"key": "funding_rate", "label": "Funding rate futures", "bias": "bullish", "note": "Funding rate netral", "weight": 0.80},
    {"key": "sentiment_fng", "label": "Sentimen & Fear/Greed", "bias": "bullish", "note": "Sentimen terkendali", "weight": 0.70},
    {"key": "hack_exploit_risk", "label": "Risiko eksploitasi", "bias": "neutral", "note": "Tidak ada risiko protokol", "weight": 0.40},
    {"key": "ecosystem_tvl_users", "label": "Ekosistem & TVL", "bias": "bullish", "note": "Aktivitas transaksi tinggi", "weight": 0.65}
  ]'::jsonb
);
