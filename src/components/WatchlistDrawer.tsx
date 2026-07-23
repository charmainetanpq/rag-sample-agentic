import React from 'react';
import { X, Star, Trash2, ArrowUpRight } from 'lucide-react';
import { MarketAsset } from '../types';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistSymbols: string[];
  allAssets: MarketAsset[];
  onSelectAsset: (symbol: string) => void;
  onRemoveWatchlist: (symbol: string) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlistSymbols,
  allAssets,
  onSelectAsset,
  onRemoveWatchlist,
}) => {
  if (!isOpen) return null;

  const savedAssets = allAssets.filter((a) => watchlistSymbols.includes(a.symbol));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col relative animate-in slide-in-from-right duration-250">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <h2 className="text-xl font-extrabold text-[#131722]">Your Watchlist</h2>
            <span className="text-xs font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
              {savedAssets.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Saved Items */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {savedAssets.length === 0 ? (
            <div className="text-center py-16 px-4 text-gray-400">
              <Star className="w-12 h-12 mx-auto mb-3 opacity-30 text-gray-400" />
              <p className="text-sm font-semibold text-gray-600">No saved markets yet</p>
              <p className="text-xs mt-1 text-gray-400">
                Click the star icon next to any stock, crypto, or index to pin it here.
              </p>
            </div>
          ) : (
            savedAssets.map((asset) => (
              <div
                key={asset.id}
                className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-[#f0f3fa] rounded-2xl transition-all group"
              >
                <div
                  onClick={() => {
                    onSelectAsset(asset.symbol);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer pr-2"
                >
                  <div className="font-bold text-sm text-[#131722] group-hover:text-blue-600 transition-colors">
                    {asset.name}
                  </div>
                  <div className="text-xs font-mono text-gray-400">{asset.symbol}</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-bold text-xs text-[#131722] font-mono">{asset.price}</div>
                    <div
                      className={`text-[11px] font-bold ${
                        asset.changePercent >= 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {asset.changePercent >= 0 ? '+' : ''}
                      {asset.changePercent}%
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveWatchlist(asset.symbol)}
                    className="p-1.5 rounded-lg text-gray-300 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove from watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-gray-100 text-xs text-center text-gray-400">
          Saved assets update in real-time.
        </div>
      </div>
    </div>
  );
};
