-- Seed initial signals (run after schema.sql)
-- Sesuai kerangka 20 faktor wajib rzzLAB (Keputusan 4A & README)
-- Idempotent dengan ON CONFLICT (id)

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
  82,
  '4H',
  'active',
  'Struktur higher-low di 4H didukung penyerapan spot ETF stabil, ekspansi suplai stablecoin, dan funding rate netral pasca-flush leverage.',
  '[
  {
    "key": "supply_demand",
    "label": "Supply & Demand",
    "bias": "bullish",
    "note": "Penyerapan spot konsisten di area $90.5k-$91k, demand order book solid",
    "weight": 0.9
  },
  {
    "key": "max_supply_btc",
    "label": "Max supply Bitcoin",
    "bias": "bullish",
    "note": "Kelangkaan terprogram 21 juta koin terus menekan circulating supply",
    "weight": 0.75
  },
  {
    "key": "btc_halving",
    "label": "Bitcoin halving",
    "bias": "bullish",
    "note": "Fase ekspansi struktural pasca-halving 2024 masih berjalan",
    "weight": 0.7
  },
  {
    "key": "mining_hashrate",
    "label": "Biaya mining & hash rate",
    "bias": "bullish",
    "note": "Hashrate stabil di level tertinggi, biaya produksi jadi base floor kuat",
    "weight": 0.7
  },
  {
    "key": "tokenomics_burn",
    "label": "Token burn & tokenomics",
    "bias": "neutral",
    "note": "Tidak ada mekanisme burn/unlock pada BTC; emisi tetap via mining",
    "weight": 0.4
  },
  {
    "key": "network_upgrade",
    "label": "Upgrade jaringan & fork",
    "bias": "neutral",
    "note": "Jaringan stabil, tidak ada hard fork atau upgrade disruptive",
    "weight": 0.4
  },
  {
    "key": "fed_rates",
    "label": "Suku bunga The Fed",
    "bias": "bullish",
    "note": "Siklus pelonggaran kebijakan moneter memberi dorongan likuiditas global",
    "weight": 0.8
  },
  {
    "key": "inflation_dxy",
    "label": "Inflasi & DXY",
    "bias": "neutral",
    "note": "DXY tertahan di area resistensi 104-105, tekanan jual aset risiko mereda",
    "weight": 0.6
  },
  {
    "key": "regulation_gov",
    "label": "Regulasi & kebijakan",
    "bias": "bullish",
    "note": "Sentimen kerangka regulasi aset kripto global semakin akomodatif",
    "weight": 0.75
  },
  {
    "key": "geopolitics_banking",
    "label": "Geopolitik & perbankan",
    "bias": "neutral",
    "note": "Tidak ada guncangan likuiditas safe-haven mendadak saat ini",
    "weight": 0.5
  },
  {
    "key": "etf_institutional",
    "label": "Inflow Spot ETF",
    "bias": "bullish",
    "note": "Net inflow ETF harian positif >$350M, akumulasi institusi berlanjut",
    "weight": 0.9
  },
  {
    "key": "corp_adoption",
    "label": "Adopsi korporasi & negara",
    "bias": "bullish",
    "note": "Ekspansi treasury cadangan korporasi publik terus mencatat pembelian baru",
    "weight": 0.7
  },
  {
    "key": "whale_exchange_flows",
    "label": "Whale & bursa outflow",
    "bias": "bullish",
    "note": "Cadangan BTC di bursa turun ke level multi-year low, akumulasi whale aktif",
    "weight": 0.85
  },
  {
    "key": "stablecoin_supply",
    "label": "Suplai stablecoin",
    "bias": "bullish",
    "note": "Minting USDT baru di Treasury mengindikasikan tambahan likuiditas on-ramp",
    "weight": 0.8
  },
  {
    "key": "exchange_listing",
    "label": "Listing bursa utama",
    "bias": "neutral",
    "note": "Aset tier-1; likuiditas terdiversifikasi penuh di seluruh bursa global",
    "weight": 0.4
  },
  {
    "key": "liquidations_oi",
    "label": "Likuidasi & Open Interest",
    "bias": "bullish",
    "note": "Leverage long spekulatif telah ter-flush, OI mulai rebuild secara organik",
    "weight": 0.8
  },
  {
    "key": "funding_rate",
    "label": "Funding rate futures",
    "bias": "bullish",
    "note": "Funding rate di 0.008% - 0.010%, netral dan jauh dari indikasi overheating",
    "weight": 0.85
  },
  {
    "key": "sentiment_fng",
    "label": "Sentimen & Fear/Greed",
    "bias": "bullish",
    "note": "Indeks Fear & Greed di angka 74 (Greed terkendali), belum euforia ekstrem",
    "weight": 0.7
  },
  {
    "key": "hack_exploit_risk",
    "label": "Risiko eksploitasi",
    "bias": "neutral",
    "note": "Protokol Bitcoin secure, tidak ada insiden risiko keamanan",
    "weight": 0.4
  },
  {
    "key": "ecosystem_tvl_users",
    "label": "Ekosistem & TVL",
    "bias": "bullish",
    "note": "Aktivitas transaksi L1 dan Lightning Network menunjukkan adopsi sehat",
    "weight": 0.65
  }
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
  72,
  '1H',
  'active',
  'Rejection kuat di area supply $3,150-$3,180. Net flow spot ETF lesu dan funding rate futures sempat elevated di atas normal.',
  '[
  {
    "key": "supply_demand",
    "label": "Supply & Demand",
    "bias": "bearish",
    "note": "Tekanan jual agresif di zona ask $3,120-$3,150, absorption buy melemah",
    "weight": 0.85
  },
  {
    "key": "max_supply_btc",
    "label": "Max supply Bitcoin",
    "bias": "neutral",
    "note": "Faktor khusus BTC; ETH non-capped",
    "weight": 0.3
  },
  {
    "key": "btc_halving",
    "label": "Bitcoin halving",
    "bias": "neutral",
    "note": "Rotasi kapital pasca-halving masih terkonsentrasi di BTC daripada ETH",
    "weight": 0.5
  },
  {
    "key": "mining_hashrate",
    "label": "Biaya mining & hash rate",
    "bias": "neutral",
    "note": "ETH PoS, tidak dipengaruhi mining cost",
    "weight": 0.3
  },
  {
    "key": "tokenomics_burn",
    "label": "Token burn & tokenomics",
    "bias": "neutral",
    "note": "Burn EIP-1559 rendah akibat fee L1 murah, suplai cenderung sedikit inflasi",
    "weight": 0.6
  },
  {
    "key": "network_upgrade",
    "label": "Upgrade jaringan & fork",
    "bias": "neutral",
    "note": "Peningkatan Pectra belum menjadi katalis harga jangka pendek",
    "weight": 0.5
  },
  {
    "key": "fed_rates",
    "label": "Suku bunga The Fed",
    "bias": "neutral",
    "note": "Suku bunga netral bagi alt beta saat ini",
    "weight": 0.5
  },
  {
    "key": "inflation_dxy",
    "label": "Inflasi & DXY",
    "bias": "bearish",
    "note": "Kekuatan USD menahan appetite pada alt berkapitalisasi besar",
    "weight": 0.65
  },
  {
    "key": "regulation_gov",
    "label": "Regulasi & kebijakan",
    "bias": "neutral",
    "note": "Status staking ETF masih belum ada kejelasan regulator",
    "weight": 0.6
  },
  {
    "key": "geopolitics_banking",
    "label": "Geopolitik & perbankan",
    "bias": "neutral",
    "note": "Kondisi perbankan stabil tanpa spillover langsung ke ETH",
    "weight": 0.4
  },
  {
    "key": "etf_institutional",
    "label": "Inflow Spot ETF",
    "bias": "bearish",
    "note": "Arus ETF spot ETH menunjukkan outflow marjinal dan minat institusi dingin",
    "weight": 0.8
  },
  {
    "key": "corp_adoption",
    "label": "Adopsi korporasi & negara",
    "bias": "neutral",
    "note": "Belum ada langkah treasury korporasi skala besar di ETH",
    "weight": 0.5
  },
  {
    "key": "whale_exchange_flows",
    "label": "Whale & bursa outflow",
    "bias": "bearish",
    "note": "Deposit whale ke bursa meningkat menjelang resistensi kunci",
    "weight": 0.75
  },
  {
    "key": "stablecoin_supply",
    "label": "Suplai stablecoin",
    "bias": "neutral",
    "note": "Pertumbuhan stablecoin di L1 ETH mendatar karena beralih ke L2",
    "weight": 0.6
  },
  {
    "key": "exchange_listing",
    "label": "Listing bursa utama",
    "bias": "neutral",
    "note": "Likuiditas bursa sudah matang dan jenuh",
    "weight": 0.3
  },
  {
    "key": "liquidations_oi",
    "label": "Likuidasi & Open Interest",
    "bias": "bearish",
    "note": "Klaster likuidasi long menumpuk di bawah support $3,000",
    "weight": 0.75
  },
  {
    "key": "funding_rate",
    "label": "Funding rate futures",
    "bias": "bearish",
    "note": "Funding rate futures sempat terlalu optimis menjelang resistensi",
    "weight": 0.7
  },
  {
    "key": "sentiment_fng",
    "label": "Sentimen & Fear/Greed",
    "bias": "bearish",
    "note": "Sentimen komunitas ETH underperformed vs BTC dan SOL",
    "weight": 0.65
  },
  {
    "key": "hack_exploit_risk",
    "label": "Risiko eksploitasi",
    "bias": "neutral",
    "note": "Core network aman; tidak ada insiden protokol",
    "weight": 0.4
  },
  {
    "key": "ecosystem_tvl_users",
    "label": "Ekosistem & TVL",
    "bias": "neutral",
    "note": "Aktivitas DeFi stabil namun fee generation L1 turun drastis ke L2",
    "weight": 0.6
  }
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
  76,
  '4H',
  'active',
  'Breakout range $176 terkonfirmasi volume spot. TVL on-chain dan pendapatan fee jaringan melesat mengungguli kompetitor L1.',
  '[
  {
    "key": "supply_demand",
    "label": "Supply & Demand",
    "bias": "bullish",
    "note": "Breakout resistensi $176 diiringi volume demand spot solid",
    "weight": 0.9
  },
  {
    "key": "max_supply_btc",
    "label": "Max supply Bitcoin",
    "bias": "neutral",
    "note": "Faktor moneter BTC, relevansi netral untuk Solana",
    "weight": 0.3
  },
  {
    "key": "btc_halving",
    "label": "Bitcoin halving",
    "bias": "bullish",
    "note": "Siklus altcoin liquidity spillover mulai mengalir ke alt performa tinggi",
    "weight": 0.65
  },
  {
    "key": "mining_hashrate",
    "label": "Biaya mining & hash rate",
    "bias": "neutral",
    "note": "Solana beroperasi dengan Proof of Stake + Proof of History",
    "weight": 0.3
  },
  {
    "key": "tokenomics_burn",
    "label": "Token burn & tokenomics",
    "bias": "bullish",
    "note": "Mekanisme 50% fee burn mengimbangi inflasi tahunan berkat volume DEX tinggi",
    "weight": 0.75
  },
  {
    "key": "network_upgrade",
    "label": "Upgrade jaringan & fork",
    "bias": "bullish",
    "note": "Prospek peluncuran Firedancer client memperkuat reliabilitas throughput",
    "weight": 0.7
  },
  {
    "key": "fed_rates",
    "label": "Suku bunga The Fed",
    "bias": "bullish",
    "note": "Risk-on beta mendapat angin segar dari ekspektasi pelonggaran moneter",
    "weight": 0.7
  },
  {
    "key": "inflation_dxy",
    "label": "Inflasi & DXY",
    "bias": "neutral",
    "note": "Tekanan inflasi global melandai",
    "weight": 0.5
  },
  {
    "key": "regulation_gov",
    "label": "Regulasi & kebijakan",
    "bias": "bullish",
    "note": "Pengajuan ETF spot Solana mulai masuk pembahasan regulator",
    "weight": 0.7
  },
  {
    "key": "geopolitics_banking",
    "label": "Geopolitik & perbankan",
    "bias": "neutral",
    "note": "Tidak ada dampak makro perbankan signifikan",
    "weight": 0.4
  },
  {
    "key": "etf_institutional",
    "label": "Inflow Spot ETF",
    "bias": "bullish",
    "note": "Minat instrumen institusional non-US dan fund OTC melonjak",
    "weight": 0.75
  },
  {
    "key": "corp_adoption",
    "label": "Adopsi korporasi & negara",
    "bias": "bullish",
    "note": "Integrasi sistem pembayaran ritel (Solana Pay) terus bertambah",
    "weight": 0.65
  },
  {
    "key": "whale_exchange_flows",
    "label": "Whale & bursa outflow",
    "bias": "bullish",
    "note": "Outflow konsisten dari bursa ke staking validator",
    "weight": 0.8
  },
  {
    "key": "stablecoin_supply",
    "label": "Suplai stablecoin",
    "bias": "bullish",
    "note": "Suplai USDC di jaringan Solana menembus rekor baru tahunan",
    "weight": 0.85
  },
  {
    "key": "exchange_listing",
    "label": "Listing bursa utama",
    "bias": "neutral",
    "note": "Tersedia luas di semua platform utama",
    "weight": 0.35
  },
  {
    "key": "liquidations_oi",
    "label": "Likuidasi & Open Interest",
    "bias": "bullish",
    "note": "Likuidasi short terpicu saat menembus $176, likuiditas di atas $190 tipis",
    "weight": 0.8
  },
  {
    "key": "funding_rate",
    "label": "Funding rate futures",
    "bias": "bullish",
    "note": "Funding rate wajar dan proporsional terhadap kenaikan harga spot",
    "weight": 0.75
  },
  {
    "key": "sentiment_fng",
    "label": "Sentimen & Fear/Greed",
    "bias": "bullish",
    "note": "Sentimen ekosistem sangat aktif dengan pangsa volume trading DEX tinggi",
    "weight": 0.8
  },
  {
    "key": "hack_exploit_risk",
    "label": "Risiko eksploitasi",
    "bias": "neutral",
    "note": "Uptime jaringan 100% stabil dalam beberapa kuartal terakhir",
    "weight": 0.6
  },
  {
    "key": "ecosystem_tvl_users",
    "label": "Ekosistem & TVL",
    "bias": "bullish",
    "note": "TVL melesat menembus $6B+ diiringi active addresses harian tertinggi",
    "weight": 0.9
  }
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
  68,
  '1D',
  'active',
  'Struktur time frame harian terjaga di atas moving average penting. Auto-burn berkala dan partisipasi Launchpool menjaga utility demand.',
  '[
  {
    "key": "supply_demand",
    "label": "Supply & Demand",
    "bias": "bullish",
    "note": "Demand konsisten didorong penguncian koin untuk program Launchpool",
    "weight": 0.8
  },
  {
    "key": "max_supply_btc",
    "label": "Max supply Bitcoin",
    "bias": "neutral",
    "note": "Metrik khusus Bitcoin",
    "weight": 0.3
  },
  {
    "key": "btc_halving",
    "label": "Bitcoin halving",
    "bias": "bullish",
    "note": "Dukungan siklus makro pasar bull memperkuat ekosistem bursa",
    "weight": 0.6
  },
  {
    "key": "mining_hashrate",
    "label": "Biaya mining & hash rate",
    "bias": "neutral",
    "note": "BNB Chain menggunakan konsensus Proof of Staked Authority (PoSA)",
    "weight": 0.3
  },
  {
    "key": "tokenomics_burn",
    "label": "Token burn & tokenomics",
    "bias": "bullish",
    "note": "Mekanisme kuartalan Auto-Burn terus memangkas suplai menuju 100M BNB",
    "weight": 0.85
  },
  {
    "key": "network_upgrade",
    "label": "Upgrade jaringan & fork",
    "bias": "neutral",
    "note": "Optimalisasi gas fee opBNB dan BSC L1 berjalan sesuai roadmap",
    "weight": 0.5
  },
  {
    "key": "fed_rates",
    "label": "Suku bunga The Fed",
    "bias": "neutral",
    "note": "Kondisi makro netral untuk token utilitas bursa",
    "weight": 0.5
  },
  {
    "key": "inflation_dxy",
    "label": "Inflasi & DXY",
    "bias": "neutral",
    "note": "Tingkat inflasi global stabil",
    "weight": 0.45
  },
  {
    "key": "regulation_gov",
    "label": "Regulasi & kebijakan",
    "bias": "neutral",
    "note": "Penyelesaian kasus regulasi historis memberi kepastian operasional",
    "weight": 0.7
  },
  {
    "key": "geopolitics_banking",
    "label": "Geopolitik & perbankan",
    "bias": "neutral",
    "note": "Tidak ada disrupsi perbankan",
    "weight": 0.4
  },
  {
    "key": "etf_institutional",
    "label": "Inflow Spot ETF",
    "bias": "neutral",
    "note": "Belum ada produk ETF spot untuk BNB",
    "weight": 0.4
  },
  {
    "key": "corp_adoption",
    "label": "Adopsi korporasi & negara",
    "bias": "neutral",
    "note": "Adopsi stabil di ekosistem platform pertukaran",
    "weight": 0.5
  },
  {
    "key": "whale_exchange_flows",
    "label": "Whale & bursa outflow",
    "bias": "bullish",
    "note": "Whale holding menunjukkan kecenderungan akumulasi di level $620-$640",
    "weight": 0.75
  },
  {
    "key": "stablecoin_supply",
    "label": "Suplai stablecoin",
    "bias": "neutral",
    "note": "Suplai FDUSD dan USDT di BNB Chain dalam rentang normal",
    "weight": 0.6
  },
  {
    "key": "exchange_listing",
    "label": "Listing bursa utama",
    "bias": "neutral",
    "note": "Aset mapan dengan likuiditas Binance primer",
    "weight": 0.4
  },
  {
    "key": "liquidations_oi",
    "label": "Likuidasi & Open Interest",
    "bias": "bullish",
    "note": "Open interest futures stabil dengan tingkat leverage rendah",
    "weight": 0.65
  },
  {
    "key": "funding_rate",
    "label": "Funding rate futures",
    "bias": "bullish",
    "note": "Funding rate berada di area netral tanpa deviasi berlebihan",
    "weight": 0.7
  },
  {
    "key": "sentiment_fng",
    "label": "Sentimen & Fear/Greed",
    "bias": "bullish",
    "note": "Dukungan pengguna ekosistem Binance tetap solid",
    "weight": 0.65
  },
  {
    "key": "hack_exploit_risk",
    "label": "Risiko eksploitasi",
    "bias": "neutral",
    "note": "Validator network BSC beroperasi aman tanpa incident report",
    "weight": 0.55
  },
  {
    "key": "ecosystem_tvl_users",
    "label": "Ekosistem & TVL",
    "bias": "bullish",
    "note": "Volume harian BSC & opBNB mempertahankan posisi 3 besar industri",
    "weight": 0.75
  }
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
