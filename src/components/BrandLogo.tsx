import React from 'react';

export function LoomitexIcon({ className = "w-10 h-10", rounded = "rounded-xl" }: { className?: string; rounded?: string }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={`${className} ${rounded} shadow-md shrink-0`}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background: Rich Maroon */}
      <rect width="200" height="200" rx="45" fill="#5E091E" />
      
      {/* Elegant calligraphic 'L' */}
      <g>
        {/* The 'L' Base Shape (Warm Off-white/Cream) */}
        <path m 
          d="M 62 42 
             C 62 38, 70 34, 82 34 
             C 98 34, 102 42, 98 56 
             C 94 72, 82 108, 80 120
             C 78 132, 82 140, 94 140
             C 112 140, 134 116, 142 98
             C 144 94, 148 94, 148 98
             C 142 122, 116 156, 88 156
             C 68 156, 56 142, 58 122
             C 60 106, 76 66, 78 52
             C 80 44, 76 42, 68 42
             C 64 42, 62 42, 62 42 Z" 
          fill="#F7F4EB" 
        />
        
        {/* Intricate Batik Floral Patterns inside the 'L' */}
        {/* Flower 1 near the bottom of the stem */}
        <circle cx="80" cy="115" r="4" fill="#5E091E" />
        <path d="M 80 111 C 78 111, 76 113, 76 115 C 76 117, 78 119, 80 119 C 82 119, 84 117, 84 115 C 84 113, 82 111, 80 111 Z" fill="#C39E5C" opacity="0.9" />
        <path d="M 76 115 C 76 113, 74 111, 72 111 C 70 111, 68 113, 68 115 C 68 117, 70 119, 72 119 C 74 119, 76 117, 76 115 Z" fill="#C39E5C" opacity="0.9" />
        <path d="M 84 115 C 84 113, 86 111, 88 111 C 90 111, 92 113, 92 115 C 92 117, 90 119, 88 119 C 86 119, 84 117, 84 115 Z" fill="#C39E5C" opacity="0.9" />
        <path d="M 80 119 C 78 119, 76 121, 76 123 C 76 125, 78 127, 80 127 C 82 127, 84 125, 84 123 C 84 121, 82 119, 80 119 Z" fill="#C39E5C" opacity="0.9" />
        <path d="M 80 107 C 78 107, 76 109, 76 111 C 76 113, 78 115, 80 115 C 82 115, 84 113, 84 111 C 84 109, 82 107, 80 107 Z" fill="#C39E5C" opacity="0.9" />

        {/* Flower 2 near the upper stem */}
        <circle cx="86" cy="65" r="3.5" fill="#5E091E" />
        <path d="M 86 61.5 C 84.5 61.5, 83.5 63, 86 63 C 87.5 63, 89.5 61.5, 86 61.5 Z" fill="#C39E5C" />
        <circle cx="81" cy="65" r="2" fill="#C39E5C" />
        <circle cx="91" cy="65" r="2" fill="#C39E5C" />
        <circle cx="86" cy="60" r="2" fill="#C39E5C" />
        <circle cx="86" cy="70" r="2" fill="#C39E5C" />

        {/* Dynamic vine outlines drawing batik lines inside the 'L' stem */}
        <path 
          d="M 80 45 
             C 80 55, 88 60, 84 75
             C 80 90, 74 100, 78 115
             C 80 120, 84 125, 90 128
             C 98 132, 110 125, 122 118" 
          stroke="#5E091E" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />

        <path 
          d="M 85 50 
             C 88 55, 92 65, 88 78
             C 84 92, 78 105, 82 122
             C 84 126, 92 132, 104 132
             C 114 132, 126 122, 136 110" 
          stroke="#C39E5C" 
          strokeWidth="1.2" 
          strokeDasharray="1,2"
          strokeLinecap="round" 
        />

        {/* Beautiful batik leaf details and small fillers */}
        <path d="M 78 52 C 75 54, 73 57, 75 60 C 77 60, 80 57, 78 52 Z" fill="#5E091E" />
        <path d="M 85 78 C 88 80, 91 82, 89 85 C 87 85, 84 82, 85 78 Z" fill="#C39E5C" />
        <path d="M 76 92 C 73 94, 71 97, 73 100 C 75 100, 78 97, 76 92 Z" fill="#5E091E" />
        <path d="M 96 128 C 100 129, 104 127, 105 124 C 103 123, 99 125, 96 128 Z" fill="#5E091E" />
        <path d="M 110 122 C 114 122, 117 119, 117 116 C 115 116, 112 118, 110 122 Z" fill="#C39E5C" />
      </g>
    </svg>
  );
}

export function LoomitexWordmark({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span className={`font-display text-2xl tracking-[0.25em] font-extrabold ${light ? 'text-white' : 'text-zinc-900 dark:text-white'}`}>
        LOOMITEX
      </span>
      <div className="flex items-center gap-3 w-full max-w-[200px] mt-1">
        <div className={`h-[1px] flex-1 ${light ? 'bg-white/30' : 'bg-zinc-300 dark:bg-zinc-800'}`}></div>
        <span className={`text-[9px] font-medium tracking-[0.3em] whitespace-nowrap ${light ? 'text-white/60' : 'text-zinc-400 dark:text-zinc-500'}`}>
          TEXTILE MODERN
        </span>
        <div className={`h-[1px] flex-1 ${light ? 'bg-white/30' : 'bg-zinc-300 dark:bg-zinc-800'}`}></div>
      </div>
    </div>
  );
}

export function LoomitexLogoWithText({ className = "flex items-center gap-3" }: { className?: string }) {
  return (
    <div className={className}>
      <LoomitexIcon className="w-10 h-10" />
      <div className="flex flex-col items-start leading-none text-left">
        <span className="font-display font-bold text-lg tracking-[0.18em] text-white">
          LOOMITEX
        </span>
        <span className="text-[7.5px] font-medium tracking-[0.22em] text-[#F2F2F2]/60 mt-0.5 uppercase">
          Textile Modern
        </span>
      </div>
    </div>
  );
}
