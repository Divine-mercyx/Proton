
import React from 'react';

export const ProtonLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="proton_grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ff71ce"/>
        <stop offset="1" stopColor="#01cdfe"/>
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    {/* Outer Ring */}
    <circle cx="50" cy="50" r="45" stroke="url(#proton_grad)" strokeWidth="1" strokeOpacity="0.5" className="animate-[spin_10s_linear_infinite]" />
    <path d="M50 5 L50 15 M50 85 L50 95 M5 50 L15 50 M85 50 L95 50" stroke="#01cdfe" strokeWidth="2" strokeLinecap="round" />
    
    {/* Inner Hexagon */}
    <path d="M50 20 L76 35 L76 65 L50 80 L24 65 L24 35 Z" stroke="#ff71ce" strokeWidth="2" fill="none" className="animate-[pulse_3s_ease-in-out_infinite]" filter="url(#glow)" />
    
    {/* Core Atom */}
    <circle cx="50" cy="50" r="8" fill="#01cdfe" filter="url(#glow)">
      <animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite" />
    </circle>
    
    {/* Orbiting Electrons */}
    <g className="animate-[spin_3s_linear_infinite]">
      <circle cx="50" cy="15" r="4" fill="#05ffa1" filter="url(#glow)" />
      <path d="M50 50 L50 15" stroke="#05ffa1" strokeWidth="1" strokeOpacity="0.3" />
    </g>
    <g className="animate-[spin_4s_linear_infinite_reverse]">
      <circle cx="85" cy="50" r="3" fill="#ff71ce" filter="url(#glow)" />
    </g>
  </svg>
);

export const SuilendLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="suilend_grad" x1="50" y1="0" x2="50" y2="100">
        <stop stopColor="#3B82F6"/>
        <stop offset="1" stopColor="#06B6D4"/>
      </linearGradient>
    </defs>
    <path d="M50 10 C 20 10, 10 40, 10 55 C 10 80, 30 95, 50 95 C 70 95, 90 80, 90 55 C 90 40, 80 10, 50 10 Z" fill="url(#suilend_grad)" />
    <path d="M50 25 C 50 25, 35 45, 35 55 C 35 65, 42 70, 50 70 C 58 70, 65 65, 65 55 C 65 45, 50 25, 50 25 Z" fill="#ffffff" fillOpacity="0.9" />
    <circle cx="70" cy="30" r="5" fill="#ffffff" fillOpacity="0.6" />
  </svg>
);

export const ScallopLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 60 Q 50 5, 90 60 L 80 90 L 50 80 L 20 90 Z" fill="#EC4899" />
    <path d="M15 60 Q 50 15, 85 60" stroke="#FBCFE8" strokeWidth="2" fill="none" />
    <path d="M50 80 L 50 25" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" />
    <path d="M35 75 L 25 35" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" />
    <path d="M65 75 L 75 35" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="65" r="8" fill="#ffffff" />
  </svg>
);

export const NaviLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#22c55e" />
    <path d="M30 70 L 30 30 L 70 70 L 70 30" stroke="#052e16" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
