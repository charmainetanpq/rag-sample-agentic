import React, { useState } from 'react';
import { Search, Globe, User, ChevronDown, Check } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenUserModal: () => void;
  watchlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenUserModal,
  watchlistCount,
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'ES', label: 'Español' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'FR', label: 'Français' },
    { code: 'ZH', label: '中文 (繁體)' },
    { code: 'JP', label: '日本語' },
  ];

  const menuItems = [
    { name: 'Products', items: ['Supercharts', 'Screeners', 'Economic Calendar', 'News', 'Pine Script'] },
    { name: 'Community', items: ['Trade Ideas', 'Educational Scripts', 'House Rules', 'Live Streams'] },
    { name: 'Markets', items: ['Stocks', 'Crypto', 'Forex', 'Futures', 'Bonds', 'World Indices'], isActive: true },
    { name: 'Brokers', items: ['Top Brokers', 'Broker Awards', 'Connect Broker'] },
    { name: 'More', items: ['Features', 'Pricing', 'Mobile App', 'Desktop App', 'Help Center'] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-16 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-8">
        {/* TradingView Bar Logo */}
        <a href="#" className="flex items-center group">
          <svg
            className="text-[#131722] group-hover:text-blue-600 transition-colors"
            fill="none"
            height="28"
            viewBox="0 0 28 28"
            width="28"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M11 20H7V10H11V20Z" fill="currentColor" />
            <path d="M15 20H19V6H15V20Z" fill="currentColor" />
            <path d="M23 20H27V14H23V20Z" fill="currentColor" />
            <path d="M3 20H7V17H3V20Z" fill="currentColor" />
          </svg>
        </a>

        {/* Navigation Bar */}
        <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium text-[#131722]">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setActiveMenu(item.name)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 py-4 transition-colors cursor-pointer ${
                  item.isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-600'
                }`}
              >
                {item.name}
              </button>

              {activeMenu === item.name && (
                <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  {item.items.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f3fa] hover:text-blue-600 font-normal transition-colors"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Right Action Menu */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Search trigger */}
        <button
          onClick={onOpenSearch}
          className="relative flex items-center bg-[#f0f3fa] hover:bg-gray-200/80 transition-colors rounded-full py-2 pl-3.5 pr-4 text-sm text-gray-500 w-auto md:w-64 cursor-pointer text-left"
        >
          <Search className="h-4 w-4 text-gray-400 mr-2 shrink-0" />
          <span className="hidden sm:inline text-xs font-normal text-gray-500">Search (Ctrl+K)</span>
          <span className="sm:hidden text-xs">Search...</span>
          <kbd className="hidden lg:inline-block ml-auto text-[10px] font-mono bg-white text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">
            Ctrl K
          </kbd>
        </button>

        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex items-center gap-1 px-3 py-2 text-sm font-semibold hover:bg-gray-100 rounded-lg transition-colors cursor-pointer text-[#131722]"
            >
              <Globe className="w-4 h-4 text-gray-700" />
              <span>{selectedLang}</span>
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedLang(lang.code);
                      setShowLangDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#f0f3fa] text-gray-800 transition-colors cursor-pointer"
                  >
                    <span>{lang.label}</span>
                    {selectedLang === lang.code && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Profile / Watchlist drawer toggle */}
          <button
            onClick={onOpenUserModal}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer relative text-[#131722]"
            title="Account & Watchlist"
          >
            <User className="w-5 h-5" />
            {watchlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {watchlistCount}
              </span>
            )}
          </button>

          {/* Get Started Button */}
          <button
            onClick={onOpenUserModal}
            className="get-started-gradient text-white px-5 py-2 rounded-lg text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shadow-xs"
            style={{
              background: 'linear-gradient(90deg, #1e90ff, #9932cc)'
            }}
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
};
