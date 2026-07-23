import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, ArrowRight } from 'lucide-react';
import { MarketAsset } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allAssets: MarketAsset[];
  onSelectAsset: (symbol: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  allAssets,
  onSelectAsset,
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const popularSearches = ['NVIDIA', 'Bitcoin', 'Apple', 'Tesla', 'S&P 500', 'Ethereum'];

  const filteredAssets = allAssets.filter((asset) => {
    const matchesQuery =
      asset.name.toLowerCase().includes(query.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(query.toLowerCase()) ||
      asset.shortSymbol.toLowerCase().includes(query.toLowerCase());

    if (filterType === 'All') return matchesQuery;
    if (filterType === 'Stocks') return matchesQuery && (asset.type === 'stock');
    if (filterType === 'Crypto') return matchesQuery && (asset.type === 'crypto');
    if (filterType === 'Indices') return matchesQuery && (asset.type === 'index');
    return matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search markets, symbols or crypto (e.g. NVDA, BTC, Apple)..."
            className="w-full text-base font-medium outline-hidden text-[#131722] placeholder:text-gray-400"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-4 py-2 border-b border-gray-100 bg-[#f0f3fa] flex items-center gap-2 overflow-x-auto text-xs font-bold">
          {['All', 'Stocks', 'Crypto', 'Indices'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                filterType === type ? 'bg-[#131722] text-white' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-4 overflow-y-auto flex-1">
          {!query && (
            <div className="mb-4">
              <div className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Popular Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-xs font-semibold bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          <div className="space-y-1">
            <div className="text-xs font-bold text-gray-400 uppercase mb-2">
              {filteredAssets.length} Results
            </div>
            {filteredAssets.length === 0 ? (
              <div className="py-8 text-center text-sm text-gray-400">
                No matching assets found for "{query}".
              </div>
            ) : (
              filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  onClick={() => {
                    onSelectAsset(asset.symbol);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#f0f3fa] cursor-pointer transition-colors group"
                >
                  <div>
                    <div className="font-bold text-sm text-[#131722] group-hover:text-blue-600 transition-colors">
                      {asset.name}
                    </div>
                    <div className="text-xs font-mono text-gray-400">{asset.symbol}</div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-bold text-xs text-[#131722]">{asset.price}</div>
                      <div
                        className={`text-[11px] font-bold ${
                          asset.changePercent >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {asset.changePercent >= 0 ? '+' : ''}
                        {asset.changePercent}%
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
