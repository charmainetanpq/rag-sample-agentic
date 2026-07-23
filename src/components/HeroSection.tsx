import React, { useState } from 'react';
import { ChevronDown, Globe, Check } from 'lucide-react';

interface HeroSectionProps {
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedRegion,
  onSelectRegion,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const regions = [
    { name: 'Markets, everywhere', label: 'Global Overview' },
    { name: 'Americas Markets', label: 'US, Canada, Brazil' },
    { name: 'European Markets', label: 'UK, Germany, France' },
    { name: 'Asia-Pacific Markets', label: 'Japan, Taiwan, China' },
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-4 pt-12 pb-6 text-center relative">
      <div className="relative inline-block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center justify-center gap-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#131722] hover:text-blue-600 transition-colors cursor-pointer select-none"
        >
          <span>{selectedRegion}</span>
          <ChevronDown className={`w-8 h-8 md:w-10 md:h-10 mt-1 stroke-[3] text-gray-800 group-hover:text-blue-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-30 text-left animate-in fade-in zoom-in-95 duration-150">
            <div className="px-4 py-2 border-b border-gray-100 font-semibold text-xs text-gray-400 uppercase tracking-wider">
              Filter Region Focus
            </div>
            {regions.map((reg) => (
              <button
                key={reg.name}
                onClick={() => {
                  onSelectRegion(reg.name);
                  setIsOpen(false);
                }}
                className="w-full px-4 py-2.5 hover:bg-[#f0f3fa] flex items-center justify-between text-left transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-sm font-bold text-[#131722]">{reg.name}</div>
                  <div className="text-xs text-gray-400">{reg.label}</div>
                </div>
                {selectedRegion === reg.name && <Check className="w-4 h-4 text-blue-600" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
