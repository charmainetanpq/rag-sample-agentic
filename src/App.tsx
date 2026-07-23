import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarketNavigation } from './components/MarketNavigation';
import { MainContentGrid } from './components/MainContentGrid';
import { AssetDetailModal } from './components/AssetDetailModal';
import { SearchModal } from './components/SearchModal';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { Footer } from './components/Footer';

import { CategoryType, MarketAsset } from './types';
import {
  INDEX_CARDS,
  US_STOCKS,
  WORLD_STOCKS,
  CRYPTO_ASSETS,
  HIGHEST_VOLUME_STOCKS,
  WORLD_BIGGEST_COMPANIES,
  CRYPTO_MARKET_CAP_RANKING,
} from './data/marketData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('US stocks');
  const [selectedRegion, setSelectedRegion] = useState<string>('Markets, everywhere');
  
  // Watchlist state with localStorage persistence
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tv_watchlist');
      return saved ? JSON.parse(saved) : ['NASDAQ:NVDA', 'CRYPTO:BTCUSD', 'NASDAQ:AAPL'];
    } catch {
      return ['NASDAQ:NVDA', 'CRYPTO:BTCUSD', 'NASDAQ:AAPL'];
    }
  });

  useEffect(() => {
    localStorage.setItem('tv_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // Modals state
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  // Live market assets state to simulate ticking market prices
  const [usStocks, setUsStocks] = useState<MarketAsset[]>(US_STOCKS);
  const [worldStocks, setWorldStocks] = useState<MarketAsset[]>(WORLD_STOCKS);
  const [cryptoAssets, setCryptoAssets] = useState<MarketAsset[]>(CRYPTO_ASSETS);

  // Combined asset list for lookup and global search
  const allAssets = useMemo(() => {
    return [...usStocks, ...worldStocks, ...cryptoAssets];
  }, [usStocks, worldStocks, cryptoAssets]);

  // Simulate subtle real-time price updates every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const randomizePrice = (asset: MarketAsset): MarketAsset => {
        if (Math.random() > 0.4) return asset; // Only update some assets randomly
        const delta = (Math.random() - 0.49) * 0.005; // -0.25% to +0.25%
        const newPriceNum = Math.max(0.01, asset.numericPrice * (1 + delta));
        const newChange = Number((asset.changePercent + delta * 50).toFixed(2));
        
        let formattedPrice = asset.price;
        if (asset.price.startsWith('$')) {
          formattedPrice = `$${newPriceNum.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        } else if (asset.price.endsWith('SAR')) {
          formattedPrice = `${newPriceNum.toFixed(2)} SAR`;
        } else if (asset.price.endsWith('EUR')) {
          formattedPrice = `${newPriceNum.toFixed(2)} EUR`;
        } else if (asset.price.endsWith('TWD')) {
          formattedPrice = `${Math.round(newPriceNum).toLocaleString()} TWD`;
        }

        return {
          ...asset,
          numericPrice: newPriceNum,
          price: formattedPrice,
          changePercent: newChange,
        };
      };

      setUsStocks((prev) => prev.map(randomizePrice));
      setWorldStocks((prev) => prev.map(randomizePrice));
      setCryptoAssets((prev) => prev.map(randomizePrice));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter index cards according to selected category
  const filteredIndexCards = useMemo(() => {
    const matched = INDEX_CARDS.filter((c) => c.category === selectedCategory);
    return matched.length > 0 ? matched : INDEX_CARDS.slice(0, 3);
  }, [selectedCategory]);

  // Find asset by symbol or name
  const handleOpenAssetDetail = (symbolOrName: string) => {
    const found = allAssets.find(
      (a) =>
        a.symbol.toLowerCase() === symbolOrName.toLowerCase() ||
        a.name.toLowerCase() === symbolOrName.toLowerCase() ||
        a.shortSymbol.toLowerCase() === symbolOrName.toLowerCase()
    );

    if (found) {
      setSelectedAsset(found);
    } else {
      // Fallback fallback asset generator if clicking an index or ranking item without direct object
      setSelectedAsset({
        id: symbolOrName.toLowerCase().replace(/\s+/g, '_'),
        name: symbolOrName,
        symbol: `INDEX:${symbolOrName.toUpperCase().slice(0, 6)}`,
        shortSymbol: symbolOrName.slice(0, 4).toUpperCase(),
        price: '$5,584.20',
        numericPrice: 5584.2,
        changePercent: 0.82,
        marketCap: '12.4 TUSD',
        volume: '4.2 B',
        high52: '$5,600.00',
        low52: '$4,800.00',
        exchange: 'GLOBAL',
        type: 'index',
        category: selectedCategory,
        history1D: [
          { time: '09:30', val: 5540 },
          { time: '11:00', val: 5562 },
          { time: '13:00', val: 5555 },
          { time: '15:00', val: 5584 },
        ],
        history1M: [
          { time: 'Week 1', val: 5400 },
          { time: 'Week 2', val: 5480 },
          { time: 'Week 3', val: 5520 },
          { time: 'Week 4', val: 5584 },
        ],
        description: `${symbolOrName} represents a major financial market index tracking key asset performances worldwide.`,
      });
    }
  };

  const handleToggleWatchlist = (symbol: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#131722] font-sans flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenUserModal={() => setIsWatchlistOpen(true)}
        watchlistCount={watchlist.length}
      />

      {/* Main Body */}
      <div className="flex-1">
        {/* Hero Section */}
        <HeroSection
          selectedRegion={selectedRegion}
          onSelectRegion={(reg) => setSelectedRegion(reg)}
        />

        {/* Market Navigation / Category Tabs / Index Cards */}
        <MarketNavigation
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          indexCards={filteredIndexCards}
          onSelectAsset={handleOpenAssetDetail}
        />

        {/* 3-Column Main Content Grid */}
        <MainContentGrid
          usStocks={usStocks}
          worldStocks={worldStocks}
          cryptoAssets={cryptoAssets}
          highestVolumeStocks={HIGHEST_VOLUME_STOCKS}
          worldBiggestCompanies={WORLD_BIGGEST_COMPANIES}
          cryptoRankings={CRYPTO_MARKET_CAP_RANKING}
          onSelectAsset={handleOpenAssetDetail}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onFilterCategory={(cat) => setSelectedCategory(cat as CategoryType)}
        />
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-overs */}
      <AssetDetailModal
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        isWatchlisted={selectedAsset ? watchlist.includes(selectedAsset.symbol) : false}
        onToggleWatchlist={(sym) => handleToggleWatchlist(sym)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        allAssets={allAssets}
        onSelectAsset={handleOpenAssetDetail}
      />

      <WatchlistDrawer
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        watchlistSymbols={watchlist}
        allAssets={allAssets}
        onSelectAsset={handleOpenAssetDetail}
        onRemoveWatchlist={(sym) => handleToggleWatchlist(sym)}
      />
    </div>
  );
}
