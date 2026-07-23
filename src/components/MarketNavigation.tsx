import React from 'react';
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { CategoryType, IndexCardData } from '../types';

interface MarketNavigationProps {
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  indexCards: IndexCardData[];
  onSelectAsset: (symbol: string) => void;
}

export const MarketNavigation: React.FC<MarketNavigationProps> = ({
  selectedCategory,
  onSelectCategory,
  indexCards,
  onSelectAsset,
}) => {
  const categories: CategoryType[] = [
    'US stocks',
    'World stocks',
    'Crypto',
    'Futures',
    'Forex',
    'Government bonds',
    'Corporate bonds',
    'ETFs',
    'Economy',
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 mb-12">
      {/* Category Tabs Bar */}
      <div className="flex items-center gap-4 md:gap-6 mb-8 overflow-x-auto no-scrollbar py-1">
        <h2 className="text-2xl md:text-3xl font-bold flex items-center shrink-0 text-[#131722]">
          Indices
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 ml-1 text-gray-800 stroke-[3]" />
        </h2>

        {/* Tab Pills Container */}
        <div className="flex items-center bg-[#f0f3fa] p-1 rounded-full text-sm font-semibold whitespace-nowrap border border-gray-100 shrink-0">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full transition-all duration-150 cursor-pointer text-xs md:text-sm ${
                  isActive
                    ? 'bg-[#131722] text-white shadow-xs'
                    : 'text-[#131722] hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Indices Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {indexCards.map((card) => (
          <div
            key={card.id}
            onClick={() => onSelectAsset(card.name)}
            className="flex items-center justify-between p-4 bg-[#f0f3fa] hover:bg-gray-200/70 rounded-2xl transition-all duration-200 hover:scale-[1.02] cursor-pointer group shadow-xs"
          >
            <div className="flex items-center">
              {/* Colored Index Circle Badge */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs mr-4 shrink-0 shadow-xs"
                style={{ backgroundColor: card.badgeBg }}
              >
                {card.badge}
              </div>

              <div className="flex flex-col">
                <span className="text-base md:text-lg font-bold text-[#131722] group-hover:text-blue-600 transition-colors">
                  {card.name}
                </span>
                <span className="text-xs text-gray-500 font-mono">{card.value}</span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                  card.isPositive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {card.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
