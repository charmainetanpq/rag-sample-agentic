export type CategoryType = 
  | 'US stocks'
  | 'World stocks'
  | 'Crypto'
  | 'Futures'
  | 'Forex'
  | 'Government bonds'
  | 'Corporate bonds'
  | 'ETFs'
  | 'Economy';

export interface IndexCardData {
  id: string;
  badge: string; // e.g. "500", "100", "30"
  badgeBg: string; // hex or tailwind class e.g. "#e91e63"
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
  category: CategoryType;
}

export interface MarketAsset {
  id: string;
  name: string;
  symbol: string; // e.g., "NASDAQ:NVDA", "CRYPTO:BTCUSD"
  shortSymbol: string; // "NVDA", "BTC"
  price: string;
  numericPrice: number;
  changePercent: number;
  marketCap?: string;
  volume?: string;
  high52?: string;
  low52?: string;
  peRatio?: string;
  exchange?: string;
  type: 'stock' | 'crypto' | 'index' | 'forex' | 'futures' | 'bond' | 'etf';
  category: CategoryType;
  history1D: { time: string; val: number }[];
  history1M: { time: string; val: number }[];
  description?: string;
}

export interface ActiveTradedStock {
  name: string;
  symbol: string;
  volume: string;
  price: string;
  changePercent: number;
}

export interface MarketCapRanking {
  name: string;
  symbol: string;
  marketCap: string;
  price: string;
  changePercent: number;
}
