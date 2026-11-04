import React from 'react';

export default function ArquenexLogo({ className = "h-10", showText = true }) {
  return (
    <div className={`flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#0066FF] to-[#00F0FF] rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
        <svg
          viewBox="0 0 120 110"
          className="w-11 h-11 relative z-10 drop-shadow-[0_2px_10px_rgba(0,240,255,0.25)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="arquenexGradMain" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0052FF" />
              <stop offset="50%" stopColor="#00A3FF" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
            <linearGradient id="arquenexGradInner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#0052FF" />
            </linearGradient>
          </defs>
          <path d="M52 10 L68 10 L108 98 L91 98 L60 28 L29 98 L12 98 Z" fill="url(#arquenexGradMain)" />
          <path d="M60 36 L83 88 L71 88 L60 61 L49 88 L37 88 Z" fill="url(#arquenexGradInner)" opacity="0.85" />
          <path d="M18 85 L52 64 L68 71 L104 24 L82 68 L66 61 L30 92 Z" fill="url(#arquenexGradMain)" />
          <path d="M25 81 L46 68 L60 75 L79 58 L95 36" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="81" r="4" fill="#00F0FF" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="46" cy="68" r="4" fill="#FFFFFF" />
          <circle cx="60" cy="75" r="4" fill="#00F0FF" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="79" cy="58" r="4.5" fill="#FFFFFF" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl md:text-2xl font-extrabold tracking-wider text-white font-sans">
            ARQUENEX
          </span>
          <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.34em] text-[#00F0FF] uppercase mt-0.5 text-right">
            SYSTEMS
          </span>
        </div>
      )}
    </div>
  );
}
