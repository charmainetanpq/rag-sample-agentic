import React from 'react';
import { ChevronRight, Star } from 'lucide-react';
import {
  MarketAsset,
  ActiveTradedStock,
  MarketCapRanking
} from '../types';

interface MainContentGridProps {
  usStocks: MarketAsset[];
  worldStocks: MarketAsset[];
  cryptoAssets: MarketAsset[];
  highestVolumeStocks: ActiveTradedStock[];
  worldBiggestCompanies: MarketCapRanking[];
  cryptoRankings: MarketCapRanking[];
  onSelectAsset: (assetOrSymbol: string) => void;
  watchlist: string[];
  onToggleWatchlist: (symbol: string, e: React.MouseEvent) => void;
  onFilterCategory?: (category: string) => void;
}

export const MainContentGrid: React.FC<MainContentGridProps> = ({
  usStocks,
  worldStocks,
  cryptoAssets,
  highestVolumeStocks,
  worldBiggestCompanies,
  cryptoRankings,
  onSelectAsset,
  watchlist,
  onToggleWatchlist,
  onFilterCategory,
}) => {
  return (
    <main className="max-w-[1200px] mx-auto px-4 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {/* ================= US STOCKS COLUMN ================= */}
        <section data-purpose="stocks-section" className="flex flex-col">
          <h3
            onClick={() => onFilterCategory?.('US stocks')}
            className="text-2xl font-bold mb-6 flex items-center justify-between cursor-pointer group hover:text-blue-600 transition-colors"
          >
            <span className="text-[#131722] group-hover:text-blue-600">US stocks</span>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
          </h3>

          <ul className="space-y-4">
            {usStocks.map((stock) => {
              const isSaved = watchlist.includes(stock.symbol);
              return (
                <li
                  key={stock.id}
                  onClick={() => onSelectAsset(stock.symbol)}
                  className="flex items-center justify-between group cursor-pointer py-1 border-b border-transparent hover:border-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => onToggleWatchlist(stock.symbol, e)}
                      className="text-gray-300 hover:text-amber-400 p-0.5 transition-colors"
                      title={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <span className="font-medium text-[#131722] group-hover:text-blue-600 transition-colors">
                      {stock.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 text-xs font-mono">{stock.symbol}</span>
                    <span className="text-xs font-semibold text-gray-700 hidden sm:inline">{stock.price}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <h4 className="text-lg font-bold mb-4 text-[#131722]">Highest volume stocks</h4>
            <ul className="space-y-3">
              {highestVolumeStocks.slice(0, 3).map((item) => (
                <li
                  key={item.symbol}
                  onClick={() => onSelectAsset(item.name)}
                  className="flex justify-between items-center text-sm cursor-pointer hover:bg-gray-50 px-2 py-1.5 rounded-lg transition-colors"
                >
                  <span className="text-gray-600 font-medium hover:text-blue-600">{item.name}</span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-gray-400 text-xs">{item.symbol}</span>
                    <span className="text-xs font-bold text-gray-700">{item.price}</span>
                  </div>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onFilterCategory?.('US stocks')}
              className="inline-block mt-4 text-blue-600 text-sm font-semibold hover:underline cursor-pointer"
            >
              See all most actively traded stocks
            </button>
          </div>
        </section>

        {/* ================= WORLD STOCKS COLUMN ================= */}
        <section data-purpose="world-stocks-section" className="flex flex-col">
          <h3
            onClick={() => onFilterCategory?.('World stocks')}
            className="text-2xl font-bold mb-6 flex items-center justify-between cursor-pointer group hover:text-blue-600 transition-colors"
          >
            <span className="text-[#131722] group-hover:text-blue-600">World stocks</span>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
          </h3>

          <ul className="space-y-4">
            {worldStocks.map((stock) => {
              const isSaved = watchlist.includes(stock.symbol);
              return (
                <li
                  key={stock.id}
                  onClick={() => onSelectAsset(stock.symbol)}
                  className="flex items-center justify-between group cursor-pointer py-1 border-b border-transparent hover:border-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => onToggleWatchlist(stock.symbol, e)}
                      className="text-gray-300 hover:text-amber-400 p-0.5 transition-colors"
                      title={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <span className="font-medium text-[#131722] group-hover:text-blue-600 transition-colors">
                      {stock.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 text-xs font-mono">{stock.symbol}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <h4 className="text-lg font-bold mb-4 text-[#131722]">World biggest companies</h4>
            <table className="w-full text-sm">
              <thead className="text-gray-400 font-normal">
                <tr>
                  <th className="text-left py-2 font-normal">Symbol</th>
                  <th className="text-right py-2 font-normal">Market cap</th>
                </tr>
              </thead>
              <tbody className="font-medium">
                {worldBiggestCompanies.slice(0, 3).map((comp) => (
                  <tr
                    key={comp.symbol}
                    onClick={() => onSelectAsset(comp.name)}
                    className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 font-semibold text-[#131722] hover:text-blue-600">{comp.name}</td>
                    <td className="text-right font-mono text-gray-600">{comp.marketCap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => onFilterCategory?.('World stocks')}
              className="inline-block mt-4 text-blue-600 text-sm font-semibold hover:underline cursor-pointer"
            >
              See all world major companies
            </button>
          </div>
        </section>

        {/* ================= CRYPTO COLUMN ================= */}
        <section data-purpose="crypto-section" className="flex flex-col">
          <h3
            onClick={() => onFilterCategory?.('Crypto')}
            className="text-2xl font-bold mb-6 flex items-center justify-between cursor-pointer group hover:text-blue-600 transition-colors"
          >
            <span className="text-[#131722] group-hover:text-blue-600">Crypto</span>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
          </h3>

          <ul className="space-y-4">
            {cryptoAssets.map((crypto) => {
              const isSaved = watchlist.includes(crypto.symbol);
              return (
                <li
                  key={crypto.id}
                  onClick={() => onSelectAsset(crypto.symbol)}
                  className="flex items-center justify-between group cursor-pointer py-1 border-b border-transparent hover:border-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => onToggleWatchlist(crypto.symbol, e)}
                      className="text-gray-300 hover:text-amber-400 p-0.5 transition-colors"
                      title={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <span className="font-medium text-[#131722] group-hover:text-blue-600 transition-colors">
                      {crypto.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 text-xs font-mono">{crypto.symbol}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <h4 className="text-lg font-bold mb-4 text-[#131722]">Crypto market cap ranking</h4>
            <ul className="space-y-3">
              {cryptoRankings.slice(0, 3).map((item) => (
                <li
                  key={item.symbol}
                  onClick={() => onSelectAsset(item.name)}
                  className="flex justify-between text-sm cursor-pointer hover:bg-gray-50 px-2 py-1.5 rounded-lg transition-colors"
                >
                  <span className="text-gray-600 font-medium hover:text-blue-600">{item.name}</span>
                  <span className="font-mono text-gray-500 font-medium">{item.marketCap}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onFilterCategory?.('Crypto')}
              className="inline-block mt-4 text-blue-600 text-sm font-semibold hover:underline cursor-pointer"
            >
              See all coins
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};
