import React from 'react';

const HeroIllustration = ({ className = "" }) => {
  return (
    <svg 
      viewBox="0 0 1600 900" 
      className={`w-full h-auto ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Soft Drop Shadow for Cards - Premium Editorial Style */}
        <filter id="editorial-shadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="24" stdDeviation="35" floodColor="#2F3A34" floodOpacity="0.08" />
        </filter>
        
        {/* Gradients for Depth */}
        <linearGradient id="olive-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4F6B5A" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4F6B5A" stopOpacity="0" />
        </linearGradient>

        {/* Premium Structured Pattern */}
        <pattern id="premium-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          {/* Subtle Grid Lines */}
          <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#7E9C8B" strokeWidth="0.5" opacity="0.15" />
          
          {/* Center Dot */}
          <circle cx="60" cy="60" r="1.5" fill="#4F6B5A" opacity="0.3" />
          
          {/* Corner Dots */}
          <circle cx="0" cy="0" r="1" fill="#7E9C8B" opacity="0.2" />
          
          {/* Organic/Geometric Star Motif */}
          <path d="M60,25 C65,45 75,55 95,60 C75,65 65,75 60,95 C55,75 45,65 25,60 C45,55 55,45 60,25 Z" fill="#7E9C8B" opacity="0.08" />
          
          {/* Secondary Subtle Diamond */}
          <path d="M60,45 L65,60 L60,75 L55,60 Z" fill="#4F6B5A" opacity="0.05" />
        </pattern>
      </defs>

      {/* BACKGROUND: Warm Beige Base */}
      <rect width="1600" height="900" fill="#F5F1EA" />
      
      {/* Repeating Premium Pattern */}
      <rect width="1600" height="900" fill="url(#premium-pattern)" />
      
      {/* Soft Glowing Orbs for Depth & Focus */}
      <circle cx="400" cy="200" r="450" fill="#7E9C8B" opacity="0.12" filter="blur(80px)" />
      <circle cx="1200" cy="700" r="550" fill="#4F6B5A" opacity="0.08" filter="blur(100px)" />
      <circle cx="800" cy="450" r="350" fill="#F5F1EA" opacity="0.4" filter="blur(60px)" />

      {/* CENTERED FOCAL POINT: Floating App Interface Cards */}
      
      {/* Card 1: Period Tracker (Top Left) */}
      <g transform="translate(280, 140)" filter="url(#editorial-shadow)">
        <rect width="440" height="270" rx="24" fill="#FAFAF8" />
        
        {/* Header */}
        <circle cx="50" cy="55" r="18" fill="#7E9C8B" opacity="0.15" />
        <path d="M43,48 L57,48 M43,55 L57,55 M43,62 L57,62" stroke="#7E9C8B" strokeWidth="2" strokeLinecap="round" />
        <text x="85" y="62" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="600" fill="#2F3A34">Period Tracker</text>
        <text x="340" y="60" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="500" fill="#4F6B5A">October</text>
        
        {/* Divider */}
        <line x1="40" y1="90" x2="400" y2="90" stroke="#EAE4DB" strokeWidth="1" />
        
        {/* Calendar Grid (7x4) */}
        <g transform="translate(45, 115)">
          {/* Days of week */}
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <text key={`day-${i}`} x={i * 52 + 18} y="0" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="500" fill="#7E9C8B" textAnchor="middle">{day}</text>
          ))}
          
          {/* Grid Points */}
          {[0, 1, 2, 3].map(row => (
            [0, 1, 2, 3, 4, 5, 6].map(col => {
              const isPeriod = row === 1 && (col >= 2 && col <= 6);
              const isPredicted = row === 3 && (col >= 4 && col <= 6);
              const isToday = row === 2 && col === 3;
              
              return (
                <g key={`cell-${row}-${col}`} transform={`translate(${col * 52}, ${row * 38 + 15})`}>
                  {isPeriod ? (
                    <circle cx="18" cy="18" r="16" fill="#7E9C8B" />
                  ) : isPredicted ? (
                    <circle cx="18" cy="18" r="15" fill="none" stroke="#4F6B5A" strokeWidth="2" strokeDasharray="4 3" />
                  ) : isToday ? (
                    <circle cx="18" cy="18" r="16" fill="#F5F1EA" stroke="#7E9C8B" strokeWidth="2" />
                  ) : (
                    <circle cx="18" cy="18" r="16" fill="#F5F1EA" opacity="0.6" />
                  )}
                </g>
              );
            })
          ))}
        </g>
      </g>

      {/* Card 2: Cycle Insights (Middle Right) */}
      <g transform="translate(820, 280)" filter="url(#editorial-shadow)">
        <rect width="420" height="240" rx="24" fill="#FAFAF8" />
        
        {/* Header */}
        <circle cx="50" cy="50" r="18" fill="#4F6B5A" opacity="0.1" />
        <path d="M42,55 L48,45 L54,52 L60,42" fill="none" stroke="#4F6B5A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="85" y="57" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600" fill="#2F3A34">Cycle Insights</text>
        <text x="85" y="78" fontFamily="Inter, sans-serif" fontSize="14" fill="#7E9C8B">Hormonal Pattern</text>
        
        {/* Graph Area */}
        <g transform="translate(45, 115)">
          {/* Grid Lines */}
          <line x1="0" y1="0" x2="330" y2="0" stroke="#EAE4DB" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="40" x2="330" y2="40" stroke="#EAE4DB" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="80" x2="330" y2="80" stroke="#EAE4DB" strokeWidth="1" strokeDasharray="4 4" />
          
          {/* Smooth Data Line (Muted Olive) */}
          <path d="M0,60 C60,60 90,15 165,15 C240,15 270,75 330,75" fill="none" stroke="#4F6B5A" strokeWidth="4" strokeLinecap="round" />
          
          {/* Gradient Fill under line */}
          <path d="M0,60 C60,60 90,15 165,15 C240,15 270,75 330,75 L330,90 L0,90 Z" fill="url(#olive-grad)" opacity="0.6" />
          
          {/* Data Points */}
          <circle cx="0" cy="60" r="6" fill="#FAFAF8" stroke="#4F6B5A" strokeWidth="3" />
          <circle cx="165" cy="15" r="6" fill="#FAFAF8" stroke="#4F6B5A" strokeWidth="3" />
          <circle cx="330" cy="75" r="6" fill="#FAFAF8" stroke="#4F6B5A" strokeWidth="3" />
          
          {/* Tooltip/Highlight on middle point */}
          <rect x="140" y="-25" width="50" height="24" rx="12" fill="#2F3A34" />
          <text x="165" y="-8" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#FAFAF8" textAnchor="middle">Peak</text>
        </g>
      </g>

      {/* Card 3: Symptom Log (Bottom Left-ish) */}
      <g transform="translate(420, 520)" filter="url(#editorial-shadow)">
        <rect width="380" height="210" rx="24" fill="#FAFAF8" />
        
        {/* Header */}
        <text x="45" y="50" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600" fill="#2F3A34">Daily Log</text>
        <text x="290" y="50" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="500" fill="#7E9C8B">Today</text>
        
        {/* Divider */}
        <line x1="45" y1="70" x2="335" y2="70" stroke="#EAE4DB" strokeWidth="1" />
        
        {/* Log Items */}
        <g transform="translate(45, 95)">
          {/* Item 1: Cramps */}
          <rect x="0" y="0" width="40" height="40" rx="12" fill="#F5F1EA" />
          <path d="M20,12 C15,12 13,17 13,20 C13,24 16,28 20,28 C24,28 27,24 27,20 C27,17 25,12 20,12 Z" fill="#7E9C8B" />
          <text x="55" y="25" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="500" fill="#2F3A34">Cramps</text>
          
          {/* Custom Toggle - ON */}
          <rect x="245" y="8" width="46" height="24" rx="12" fill="#7E9C8B" />
          <circle cx="279" cy="20" r="10" fill="#FAFAF8" filter="drop-shadow(0px 2px 2px rgba(0,0,0,0.1))" />
          
          {/* Item 2: Mood */}
          <rect x="0" y="55" width="40" height="40" rx="12" fill="#F5F1EA" />
          <circle cx="20" cy="75" r="8" fill="none" stroke="#4F6B5A" strokeWidth="2" />
          <path d="M17,73 L17.5,73 M23,73 L23.5,73 M17,78 Q20,81 23,78" stroke="#4F6B5A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <text x="55" y="80" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="500" fill="#2F3A34">Mood</text>
          
          {/* Custom Toggle - OFF */}
          <rect x="245" y="63" width="46" height="24" rx="12" fill="#EAE4DB" />
          <circle cx="257" cy="75" r="10" fill="#FAFAF8" filter="drop-shadow(0px 2px 2px rgba(0,0,0,0.1))" />
        </g>
      </g>

    </svg>
  );
};

export default HeroIllustration;