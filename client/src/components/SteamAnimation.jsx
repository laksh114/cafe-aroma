import React from 'react';

const SteamAnimation = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-28 h-28',
    large: 'w-40 h-40'
  };

  return (
    <div className={`flex flex-col items-center justify-center relative ${sizeClasses[size]}`}>
      {/* Rising Steam Particles */}
      <div className="absolute bottom-1/2 flex justify-center items-end space-x-1.5 h-16 w-full overflow-visible">
        <div className="w-1 h-12 bg-gradient-to-t from-coffee-gold/30 to-transparent rounded-full filter blur-[1px] animate-steam-slow duration-1000 delay-100"></div>
        <div className="w-1 h-16 bg-gradient-to-t from-orange-200/40 to-transparent rounded-full filter blur-[1.5px] animate-steam-medium duration-700"></div>
        <div className="w-1 h-14 bg-gradient-to-t from-coffee-gold/20 to-transparent rounded-full filter blur-[1px] animate-steam-fast duration-500 delay-300"></div>
      </div>

      {/* Coffee Cup SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-coffee-dark dark:text-[#F5F5DC] fill-current drop-shadow-md animate-float"
      >
        {/* Plate */}
        <ellipse cx="50" cy="80" rx="40" ry="8" className="opacity-80" />
        <ellipse cx="50" cy="78" rx="35" ry="6" className="opacity-90 fill-coffee-gold" />
        
        {/* Cup Body */}
        <path d="M25 40 L30 70 C32 75, 68 75, 70 70 L75 40 Z" />
        
        {/* Inner Coffee Layer */}
        <ellipse cx="50" cy="40" rx="23" ry="5" className="fill-[#4E342E]" />
        
        {/* Latte Art (swirl) */}
        <path d="M46 41 C50 43, 54 39, 58 40 C55 38, 51 40, 48 39 Z" className="fill-coffee-cream opacity-90" />
        
        {/* Cup Handle */}
        <path d="M73 45 C83 45, 83 63, 71 63" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export default SteamAnimation;
