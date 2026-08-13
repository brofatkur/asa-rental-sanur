import React from 'react';

interface AsaLogoProps {
  className?: string;
  isDark?: boolean;
}

export const AsaLogo: React.FC<AsaLogoProps> = ({ className = "h-10 w-auto", isDark }) => {
  const textColor = isDark ? "#FFFFFF" : "#0F172A";
  const subTextColor = isDark ? "#93C5FD" : "#2563EB";

  return (
    <svg 
      viewBox="0 0 460 110" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className} transition-colors`}
    >
      {/* 1. Ocean Blue Shield / Location Speed Icon */}
      <g transform="translate(10, 8)">
        {/* Rounded Shield / Pin */}
        <rect x="0" y="0" width="90" height="90" rx="24" fill="url(#asa_grad)" />
        {/* Speed Waves / Fast Boat & Scooter Wing */}
        <path 
          d="M24 58C36 42 54 42 66 58" 
          stroke="white" 
          strokeWidth="6" 
          strokeLinecap="round" 
        />
        <path 
          d="M32 44C40 32 50 32 58 44" 
          stroke="#93C5FD" 
          strokeWidth="5" 
          strokeLinecap="round" 
        />
        {/* Center Star Dot */}
        <circle cx="45" cy="24" r="5" fill="white" />
      </g>

      {/* 2. Bold 'ASA' */}
      <text 
        x="115" 
        y="78" 
        fill={textColor} 
        fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif" 
        fontWeight="900" 
        fontSize="80" 
        letterSpacing="-1.5"
      >
        ASA
      </text>

      {/* 3. Vertical Separator Bar */}
      <line x1="290" y1="16" x2="290" y2="88" stroke={subTextColor} strokeWidth="3" strokeLinecap="round" opacity="0.6" />

      {/* 4. Subtitle: RENTAL MOTOR / SANUR - DENPASAR */}
      <g transform="translate(305, 20)">
        <text 
          x="0" 
          y="22" 
          fill={subTextColor} 
          fontFamily="'Outfit', sans-serif" 
          fontWeight="900" 
          fontSize="22" 
          letterSpacing="1"
        >
          RENTAL MOTOR
        </text>
        <text 
          x="0" 
          y="46" 
          fill={textColor} 
          fontFamily="'Plus Jakarta Sans', sans-serif" 
          fontWeight="800" 
          fontSize="17" 
          letterSpacing="0.5"
        >
          DENPASAR
        </text>
        <text 
          x="0" 
          y="68" 
          fill="#64748B" 
          fontFamily="'Plus Jakarta Sans', sans-serif" 
          fontWeight="600" 
          fontSize="13" 
          letterSpacing="0.2"
        >
          Sanur Port Hub
        </text>
      </g>

      {/* Gradient Definition */}
      <defs>
        <linearGradient id="asa_grad" x1="0" y1="0" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default AsaLogo;
