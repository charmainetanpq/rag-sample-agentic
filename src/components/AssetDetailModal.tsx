import React, { useState } from 'react';
import { X, Star, TrendingUp, TrendingDown, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { MarketAsset } from '../types';

interface AssetDetailModalProps {
  asset: MarketAsset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (symbol: string) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1M'>('1D');
  const [tradeSuccess, setTradeSuccess] = useState(false);

  if (!asset) return null;

  const chartData = timeframe === '1D' ? asset.history1D : asset.history1M;
  const isPositive = asset.changePercent >= 0;

  const handleSimulateTrade = () => {
    setTradeSuccess(true);
    setTimeout(() => setTradeSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 md:p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start justify-between pr-8 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full">
                {asset.exchange || 'INDEX'}
              </span>
              <span className="text-xs text-gray-400 uppercase font-semibold">{asset.category}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#131722]">{asset.name}</h2>
            <div className="text-sm font-mono text-gray-400 mt-0.5">{asset.symbol}</div>
          </div>

          <button
            onClick={() => onToggleWatchlist(asset.symbol)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              isWatchlisted
                ? 'bg-amber-50 border-amber-200 text-amber-700'
                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Star className={`w-4 h-4 ${isWatchlisted ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>{isWatchlisted ? 'Saved' : 'Watchlist'}</span>
          </button>
        </div>

        {/* Live Price & Change */}
        <div className="flex items-baseline gap-3 mb-6">
          <span className="text-3xl md:text-4xl font-extrabold text-[#131722]">{asset.price}</span>
          <span
            className={`inline-flex items-center gap-1 text-sm font-bold px-3 py-1 rounded-full ${
              isPositive ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
            }`}
          >
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {isPositive ? '+' : ''}
            {asset.changePercent}%
          </span>
        </div>

        {/* Timeframe Selector & Interactive Chart */}
        <div className="bg-[#f0f3fa] rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" /> Live Price Trend
            </span>
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 text-xs font-bold">
              <button
                onClick={() => setTimeframe('1D')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  timeframe === '1D' ? 'bg-[#131722] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                1D
              </button>
              <button
                onClick={() => setTimeframe('1M')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  timeframe === '1M' ? 'bg-[#131722] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                1M
              </button>
            </div>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={isPositive ? '#10b981' : '#f43f5e'} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={isPositive ? '#10b981' : '#f43f5e'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} tickLine={false} />
                <YAxis domain={['auto', 'auto']} stroke="#9ca3af" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131722',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area
                  type="monotone"
                  dataKey="val"
                  stroke={isPositive ? '#10b981' : '#f43f5e'}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#chartGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 text-sm">
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">Market Cap</div>
            <div className="font-bold text-[#131722] font-mono mt-0.5">{asset.marketCap || 'N/A'}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">Volume (24h)</div>
            <div className="font-bold text-[#131722] font-mono mt-0.5">{asset.volume || 'N/A'}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">52-Wk High</div>
            <div className="font-bold text-[#131722] font-mono mt-0.5">{asset.high52 || 'N/A'}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">52-Wk Low</div>
            <div className="font-bold text-[#131722] font-mono mt-0.5">{asset.low52 || 'N/A'}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">P/E Ratio</div>
            <div className="font-bold text-[#131722] font-mono mt-0.5">{asset.peRatio || 'N/A'}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-400 font-medium">Exchange</div>
            <div className="font-bold text-[#131722] mt-0.5">{asset.exchange || 'Global'}</div>
          </div>
        </div>

        {/* Description */}
        {asset.description && (
          <div className="mb-6 text-xs text-gray-600 leading-relaxed bg-gray-50 p-3.5 rounded-xl border border-gray-100">
            <span className="font-bold text-gray-800">About {asset.name}: </span>
            {asset.description}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleSimulateTrade}
            className="w-full sm:w-auto flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <span>Execute Paper Trade</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {tradeSuccess && (
            <div className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl flex items-center gap-1 animate-in fade-in">
              <ShieldCheck className="w-4 h-4" /> Order simulated successfully!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
