import React from "react";

interface ScoreGaugeProps {
  score: number;
  label: string;
  subLabel?: string;
  theme?: "blue" | "green" | "emerald";
}

/**
 * ScoreGauge Component
 * Renders an institutional-style radial circular indicator representing scores (0-100).
 * Animates the ring completion and scales font colors according to themes.
 */
export default function ScoreGauge({ score, label, subLabel, theme = "blue" }: ScoreGaugeProps) {
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  // Cap score between 0 and 100
  const normalizedScore = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  const gradientId = `gauge-gradient-${label.replace(/\s+/g, "-").toLowerCase()}`;
  
  // Theme definitions
  const colors = {
    blue: {
      gradientStart: "#3b82f6", // blue-500
      gradientEnd: "#06b6d4",   // cyan-500
      text: "text-blue-400",
      bgRing: "stroke-blue-950/40",
    },
    green: {
      gradientStart: "#10b981", // emerald-500
      gradientEnd: "#14b8a6",   // teal-500
      text: "text-emerald-400",
      bgRing: "stroke-emerald-950/40",
    },
    emerald: {
      gradientStart: "#10b981",
      gradientEnd: "#84cc16",   // lime-500
      text: "text-emerald-400",
      bgRing: "stroke-emerald-950/40",
    }
  };

  const currentTheme = colors[theme] || colors.blue;

  return (
    <div className="flex flex-col items-center p-5 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md text-center flex-1 min-w-[150px]">
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Radial SVG Gauge */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={currentTheme.gradientStart} />
              <stop offset="100%" stopColor={currentTheme.gradientEnd} />
            </linearGradient>
          </defs>
          
          {/* Background Ring */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            className={`fill-none ${currentTheme.bgRing}`}
            strokeWidth={strokeWidth}
          />
          
          {/* Animated Progress Ring */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="fill-none transition-all duration-1000 ease-out"
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Centered Score Number */}
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold tracking-tight text-white font-mono leading-none">
            {normalizedScore}
          </span>
          <span className="text-[10px] text-gray-500 font-mono mt-1">/ 100</span>
        </div>
      </div>

      <h4 className="text-sm font-semibold text-gray-300 mt-4 tracking-wide uppercase font-sans">
        {label}
      </h4>
      {subLabel && (
        <p className="text-xs text-gray-500 font-mono mt-1">
          {subLabel}
        </p>
      )}
    </div>
  );
}
