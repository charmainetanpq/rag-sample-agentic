import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-4">
      <div className="max-w-[1200px] mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4 text-[#131722]">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          <span className="text-lg font-medium">Made by humans</span>
        </div>
        <p className="text-gray-400 text-xs mt-8">
          © 2026 TradingView, Inc. Select market data provided by ICE Data Services.
        </p>
      </div>
    </footer>
  );
};
