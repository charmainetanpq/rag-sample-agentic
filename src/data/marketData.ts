import { CategoryType, IndexCardData, MarketAsset, ActiveTradedStock, MarketCapRanking } from '../types';

// Helper function to generate smooth random walk chart data
function generateHistory(basePrice: number, points = 24, volatility = 0.015) {
  const data = [];
  let current = basePrice;
  const now = new Date();
  
  for (let i = points; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600 * 1000);
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const change = (Math.random() - 0.48) * volatility * current;
    current = Math.max(0.01, current + change);
    data.push({ time: timeStr, val: Number(current.toFixed(2)) });
  }
  return data;
}

export const INDEX_CARDS: IndexCardData[] = [
  // US stocks
  { id: 'sp500', badge: '500', badgeBg: '#e91e63', name: 'S&P 500', value: '5,584.20', change: '+0.82%', isPositive: true, category: 'US stocks' },
  { id: 'nasdaq100', badge: '100', badgeBg: '#00bcd4', name: 'Nasdaq 100', value: '19,742.15', change: '+1.14%', isPositive: true, category: 'US stocks' },
  { id: 'dow30', badge: '30', badgeBg: '#009688', name: 'Dow 30', value: '40,320.50', change: '+0.35%', isPositive: true, category: 'US stocks' },
  
  // World stocks
  { id: 'stoxx50', badge: '50', badgeBg: '#3f51b5', name: 'Euro Stoxx 50', value: '4,892.10', change: '+0.45%', isPositive: true, category: 'World stocks' },
  { id: 'nikkei225', badge: '225', badgeBg: '#ff9800', name: 'Nikkei 225', value: '38,120.00', change: '-0.28%', isPositive: false, category: 'World stocks' },
  { id: 'ftse100', badge: '100', badgeBg: '#9c27b0', name: 'FTSE 100', value: '8,180.40', change: '+0.12%', isPositive: true, category: 'World stocks' },

  // Crypto
  { id: 'btcdom', badge: 'BTC', badgeBg: '#f57c00', name: 'Bitcoin Index', value: '67,420.00', change: '+3.45%', isPositive: true, category: 'Crypto' },
  { id: 'ethdom', badge: 'ETH', badgeBg: '#673ab7', name: 'Ethereum Index', value: '3,480.50', change: '+2.80%', isPositive: true, category: 'Crypto' },
  { id: 'cryptocap', badge: 'TOTAL', badgeBg: '#2196f3', name: 'Total Crypto Cap', value: '2.45 TUSD', change: '+2.95%', isPositive: true, category: 'Crypto' },

  // Futures
  { id: 'gold', badge: 'GOLD', badgeBg: '#ffb300', name: 'Gold Futures', value: '2,410.80', change: '+0.60%', isPositive: true, category: 'Futures' },
  { id: 'crude', badge: 'OIL', badgeBg: '#424242', name: 'Crude Oil WTI', value: '78.25', change: '-1.15%', isPositive: false, category: 'Futures' },
  { id: 'natgas', badge: 'GAS', badgeBg: '#0288d1', name: 'Natural Gas', value: '2.14', change: '+0.85%', isPositive: true, category: 'Futures' },

  // Forex
  { id: 'eurusd', badge: 'EUR', badgeBg: '#1e88e5', name: 'EUR/USD', value: '1.0892', change: '+0.15%', isPositive: true, category: 'Forex' },
  { id: 'gbpusd', badge: 'GBP', badgeBg: '#5e35b1', name: 'GBP/USD', value: '1.2915', change: '-0.08%', isPositive: false, category: 'Forex' },
  { id: 'usdjpy', badge: 'JPY', badgeBg: '#e53935', name: 'USD/JPY', value: '156.40', change: '+0.42%', isPositive: true, category: 'Forex' },

  // Government bonds
  { id: 'us10y', badge: '10Y', badgeBg: '#2e7d32', name: 'US 10Y Yield', value: '4.24%', change: '-0.03%', isPositive: false, category: 'Government bonds' },
  { id: 'us02y', badge: '2Y', badgeBg: '#388e3c', name: 'US 2Y Yield', value: '4.48%', change: '-0.05%', isPositive: false, category: 'Government bonds' },
  { id: 'bund10', badge: 'DE10', badgeBg: '#1b5e20', name: 'German 10Y Yield', value: '2.42%', change: '+0.01%', isPositive: true, category: 'Government bonds' },

  // Corporate bonds
  { id: 'igbond', badge: 'IG', badgeBg: '#4527a0', name: 'US Corp Investment Grade', value: '104.20', change: '+0.18%', isPositive: true, category: 'Corporate bonds' },
  { id: 'hybond', badge: 'HY', badgeBg: '#ad1457', name: 'High Yield Corp Bond', value: '77.85', change: '+0.25%', isPositive: true, category: 'Corporate bonds' },
  { id: 'eucorp', badge: 'EUR', badgeBg: '#283593', name: 'Euro Corp Bond Index', value: '128.40', change: '+0.05%', isPositive: true, category: 'Corporate bonds' },

  // ETFs
  { id: 'spy', badge: 'SPY', badgeBg: '#0277bd', name: 'SPDR S&P 500 ETF', value: '557.10', change: '+0.80%', isPositive: true, category: 'ETFs' },
  { id: 'qqq', badge: 'QQQ', badgeBg: '#00838f', name: 'Invesco QQQ Trust', value: '482.30', change: '+1.12%', isPositive: true, category: 'ETFs' },
  { id: 'iwm', badge: 'IWM', badgeBg: '#00695c', name: 'iShares Russell 2000', value: '218.45', change: '+1.85%', isPositive: true, category: 'ETFs' },

  // Economy
  { id: 'cpi', badge: 'CPI', badgeBg: '#d84315', name: 'US Consumer Price Index', value: '314.12', change: '+3.00%', isPositive: true, category: 'Economy' },
  { id: 'fedrate', badge: 'FED', badgeBg: '#c62828', name: 'Federal Funds Rate', value: '5.33%', change: '0.00%', isPositive: true, category: 'Economy' },
  { id: 'unemp', badge: 'UNEMP', badgeBg: '#4e342e', name: 'US Unemployment Rate', value: '4.10%', change: '+0.10%', isPositive: false, category: 'Economy' },
];

export const US_STOCKS: MarketAsset[] = [
  {
    id: 'nvda',
    name: 'NVIDIA',
    symbol: 'NASDAQ:NVDA',
    shortSymbol: 'NVDA',
    price: '$128.50',
    numericPrice: 128.50,
    changePercent: 3.24,
    marketCap: '3.16 TUSD',
    volume: '54.2 M',
    high52: '$140.76',
    low52: '$39.23',
    peRatio: '72.4',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(128.50, 24, 0.012),
    history1M: generateHistory(128.50, 30, 0.025),
    description: 'NVIDIA Corporation designs graphics processing units (GPUs) for the gaming and professional markets, as well as system on a chip units (SoCs) for mobile computing and automotive.'
  },
  {
    id: 'aapl',
    name: 'Apple',
    symbol: 'NASDAQ:AAPL',
    shortSymbol: 'AAPL',
    price: '$224.30',
    numericPrice: 224.30,
    changePercent: 0.85,
    marketCap: '3.44 TUSD',
    volume: '48.1 M',
    high52: '$237.23',
    low52: '$164.08',
    peRatio: '34.2',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(224.30, 24, 0.008),
    history1M: generateHistory(224.30, 30, 0.018),
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories, and sells a variety of related services.'
  },
  {
    id: 'amzn',
    name: 'Amazon',
    symbol: 'NASDAQ:AMZN',
    shortSymbol: 'AMZN',
    price: '$186.10',
    numericPrice: 186.10,
    changePercent: 1.42,
    marketCap: '1.93 TUSD',
    volume: '32.6 M',
    high52: '$201.20',
    low52: '$118.35',
    peRatio: '51.8',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(186.10, 24, 0.01),
    history1M: generateHistory(186.10, 30, 0.02),
    description: 'Amazon.com, Inc. focuses on e-commerce, cloud computing (AWS), online advertising, digital streaming, and artificial intelligence.'
  },
  {
    id: 'googl',
    name: 'Alphabet',
    symbol: 'NASDAQ:GOOGL',
    shortSymbol: 'GOOGL',
    price: '$182.40',
    numericPrice: 182.40,
    changePercent: -0.45,
    marketCap: '2.26 TUSD',
    volume: '21.4 M',
    high52: '$191.75',
    low52: '$120.21',
    peRatio: '27.1',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(182.40, 24, 0.009),
    history1M: generateHistory(182.40, 30, 0.015),
    description: 'Alphabet Inc. offers various products and platforms including Google Search, YouTube, Android, Google Play, Chrome, and Google Cloud.'
  },
  {
    id: 'tsla',
    name: 'Tesla',
    symbol: 'NASDAQ:TSLA',
    shortSymbol: 'TSLA',
    price: '$251.20',
    numericPrice: 251.20,
    changePercent: 4.80,
    marketCap: '798.5 BUSD',
    volume: '82.9 M',
    high52: '$271.00',
    low52: '$138.80',
    peRatio: '68.5',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(251.20, 24, 0.02),
    history1M: generateHistory(251.20, 30, 0.035),
    description: 'Tesla, Inc. designs, develops, manufactures, sells, and leases electric vehicles, energy generation and storage systems, and offers services related to its products.'
  },
  {
    id: 'msft',
    name: 'Microsoft',
    symbol: 'NASDAQ:MSFT',
    shortSymbol: 'MSFT',
    price: '$442.80',
    numericPrice: 442.80,
    changePercent: 0.62,
    marketCap: '3.29 TUSD',
    volume: '18.7 M',
    high52: '$468.35',
    low52: '$309.45',
    peRatio: '37.8',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'US stocks',
    history1D: generateHistory(442.80, 24, 0.007),
    history1M: generateHistory(442.80, 30, 0.014),
    description: 'Microsoft Corporation develops and supports software, services, devices and solutions including Windows, Azure, Office 365, Copilot, and Xbox.'
  }
];

export const WORLD_STOCKS: MarketAsset[] = [
  {
    id: 'msft_world',
    name: 'Microsoft',
    symbol: 'NASDAQ:MSFT',
    shortSymbol: 'MSFT',
    price: '$442.80',
    numericPrice: 442.80,
    changePercent: 0.62,
    marketCap: '3.29 TUSD',
    volume: '18.7 M',
    high52: '$468.35',
    low52: '$309.45',
    peRatio: '37.8',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'World stocks',
    history1D: generateHistory(442.80, 24, 0.007),
    history1M: generateHistory(442.80, 30, 0.014),
    description: 'Global technological conglomerate leader in software, hardware, and enterprise cloud solutions.'
  },
  {
    id: 'saudi_aramco',
    name: 'Saudi Aramco',
    symbol: 'TADAWUL:2222',
    shortSymbol: '2222',
    price: '27.45 SAR',
    numericPrice: 27.45,
    changePercent: 0.18,
    marketCap: '1.77 TUSD',
    volume: '12.3 M',
    high52: '34.20 SAR',
    low52: '26.80 SAR',
    peRatio: '15.2',
    exchange: 'TADAWUL',
    type: 'stock',
    category: 'World stocks',
    history1D: generateHistory(27.45, 24, 0.005),
    history1M: generateHistory(27.45, 30, 0.01),
    description: 'Saudi Arabian Oil Group, publicly known as Saudi Aramco, is a state-owned petroleum and natural gas company.'
  },
  {
    id: 'tsmc',
    name: 'TSMC',
    symbol: 'TWSE:2330',
    shortSymbol: '2330',
    price: '1,040.00 TWD',
    numericPrice: 1040,
    changePercent: 2.46,
    marketCap: '840 BUSD',
    volume: '34.5 M',
    high52: '1,080 TWD',
    low52: '550 TWD',
    peRatio: '28.4',
    exchange: 'TWSE',
    type: 'stock',
    category: 'World stocks',
    history1D: generateHistory(1040, 24, 0.015),
    history1M: generateHistory(1040, 30, 0.028),
    description: 'Taiwan Semiconductor Manufacturing Company is the world premier semiconductor foundry powering Apple, NVIDIA, and AMD chips.'
  },
  {
    id: 'lvmh',
    name: 'LVMH Moët Hennessy',
    symbol: 'EURONEXT:MC',
    shortSymbol: 'MC',
    price: '685.20 EUR',
    numericPrice: 685.20,
    changePercent: -0.92,
    marketCap: '345 BUSD',
    volume: '1.2 M',
    high52: '880 EUR',
    low52: '650 EUR',
    peRatio: '22.1',
    exchange: 'EURONEXT',
    type: 'stock',
    category: 'World stocks',
    history1D: generateHistory(685.20, 24, 0.008),
    history1M: generateHistory(685.20, 30, 0.018),
    description: 'French multinational luxury goods conglomerate owning Louis Vuitton, Dior, Tiffany & Co., Hennessy and Moët.'
  },
  {
    id: 'asml',
    name: 'ASML Holding',
    symbol: 'NASDAQ:ASML',
    shortSymbol: 'ASML',
    price: '$920.50',
    numericPrice: 920.50,
    changePercent: 1.85,
    marketCap: '368 BUSD',
    volume: '2.8 M',
    high52: '$1,056.30',
    low52: '$580.00',
    peRatio: '42.6',
    exchange: 'NASDAQ',
    type: 'stock',
    category: 'World stocks',
    history1D: generateHistory(920.50, 24, 0.016),
    history1M: generateHistory(920.50, 30, 0.022),
    description: 'Dutch company providing extreme ultraviolet (EUV) lithography systems for the global semiconductor industry.'
  }
];

export const CRYPTO_ASSETS: MarketAsset[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'CRYPTO:BTCUSD',
    shortSymbol: 'BTCUSD',
    price: '$67,420.00',
    numericPrice: 67420,
    changePercent: 3.45,
    marketCap: '1.32 TUSD',
    volume: '$28.4 B',
    high52: '$73,750.07',
    low52: '$28,900.00',
    exchange: 'CRYPTO',
    type: 'crypto',
    category: 'Crypto',
    history1D: generateHistory(67420, 24, 0.025),
    history1M: generateHistory(67420, 30, 0.04),
    description: 'Bitcoin is the first decentralized digital currency, enabling peer-to-peer transfers across a global trustless network.'
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'CRYPTO:ETHUSD',
    shortSymbol: 'ETHUSD',
    price: '$3,480.50',
    numericPrice: 3480.50,
    changePercent: 2.80,
    marketCap: '232.2 BUSD',
    volume: '$16.2 B',
    high52: '$4,093.88',
    low52: '$1,520.10',
    exchange: 'CRYPTO',
    type: 'crypto',
    category: 'Crypto',
    history1D: generateHistory(3480.50, 24, 0.022),
    history1M: generateHistory(3480.50, 30, 0.038),
    description: 'Ethereum is a decentralized global software platform powered by smart contracts and proof-of-stake consensus.'
  },
  {
    id: 'usdt',
    name: 'Tether',
    symbol: 'CRYPTO:USDTUSD',
    shortSymbol: 'USDTUSD',
    price: '$1.00',
    numericPrice: 1.00,
    changePercent: 0.01,
    marketCap: '118.1 BUSD',
    volume: '$45.8 B',
    high52: '$1.002',
    low52: '$0.998',
    exchange: 'CRYPTO',
    type: 'crypto',
    category: 'Crypto',
    history1D: generateHistory(1.00, 24, 0.001),
    history1M: generateHistory(1.00, 30, 0.001),
    description: 'Tether (USDT) is a USD-pegged stablecoin used extensively for liquidity across cryptocurrency exchanges.'
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'CRYPTO:SOLUSD',
    shortSymbol: 'SOLUSD',
    price: '$184.60',
    numericPrice: 184.60,
    changePercent: 6.12,
    marketCap: '85.4 BUSD',
    volume: '$4.9 B',
    high52: '$210.18',
    low52: '$21.50',
    exchange: 'CRYPTO',
    type: 'crypto',
    category: 'Crypto',
    history1D: generateHistory(184.60, 24, 0.03),
    history1M: generateHistory(184.60, 30, 0.05),
    description: 'Solana is a high-throughput blockchain built for decentralized applications and high-frequency crypto trading.'
  }
];

export const HIGHEST_VOLUME_STOCKS: ActiveTradedStock[] = [
  { name: 'Micron Technology', symbol: 'MU', volume: '62.4 M', price: '$112.40', changePercent: 4.15 },
  { name: 'NVIDIA Corporation', symbol: 'NVDA', volume: '54.2 M', price: '$128.50', changePercent: 3.24 },
  { name: 'Advanced Micro Devices', symbol: 'AMD', volume: '49.8 M', price: '$152.80', changePercent: 2.10 },
  { name: 'Palantir Technologies', symbol: 'PLTR', volume: '44.1 M', price: '$28.30', changePercent: -1.20 },
  { name: 'Apple Inc.', symbol: 'AAPL', volume: '48.1 M', price: '$224.30', changePercent: 0.85 },
];

export const WORLD_BIGGEST_COMPANIES: MarketCapRanking[] = [
  { name: 'NVIDIA', symbol: 'NVDA', marketCap: '5.13 TUSD', price: '$128.50', changePercent: 3.24 },
  { name: 'Apple Inc.', symbol: 'AAPL', marketCap: '4.79 TUSD', price: '$224.30', changePercent: 0.85 },
  { name: 'Microsoft Corp.', symbol: 'MSFT', marketCap: '3.82 TUSD', price: '$442.80', changePercent: 0.62 },
  { name: 'Alphabet Inc.', symbol: 'GOOGL', marketCap: '2.26 TUSD', price: '$182.40', changePercent: -0.45 },
  { name: 'Amazon.com Inc.', symbol: 'AMZN', marketCap: '1.93 TUSD', price: '$186.10', changePercent: 1.42 },
];

export const CRYPTO_MARKET_CAP_RANKING: MarketCapRanking[] = [
  { name: 'Bitcoin', symbol: 'BTC', marketCap: '1.32 T', price: '$67,420.00', changePercent: 3.45 },
  { name: 'Ethereum', symbol: 'ETH', marketCap: '232.2 B', price: '$3,480.50', changePercent: 2.80 },
  { name: 'Tether', symbol: 'USDT', marketCap: '118.1 B', price: '$1.00', changePercent: 0.01 },
  { name: 'BNB', symbol: 'BNB', marketCap: '88.5 B', price: '$582.10', changePercent: 1.15 },
  { name: 'Solana', symbol: 'SOL', marketCap: '85.4 B', price: '$184.60', changePercent: 6.12 },
];
