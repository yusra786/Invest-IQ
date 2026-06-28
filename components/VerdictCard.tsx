import React, { useState } from "react";

interface VerdictCardProps {
  companyName: string;
  ticker: string;
  verdict: "Buy" | "Watch" | "Avoid";
  domainName?: string;
  exchange?: string;
  sector?: string;
  industry?: string;
  headquarters?: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShowModal: () => void;
}

/**
 * VerdictCard Component
 * Displays the core company symbol, branding (Clearbit logo / text fallback), and favorite bookmark star.
 * Clicking the recommendation badge triggers a callback to open the detailed analytical parameters modal.
 */
export default function VerdictCard({
  companyName,
  ticker,
  verdict,
  domainName,
  exchange,
  sector,
  industry,
  headquarters,
  isFavorite,
  onToggleFavorite,
  onShowModal,
}: VerdictCardProps) {
  const [logoError, setLogoError] = useState(false);

  // Compute initials for logo fallback
  const getInitials = (name: string) => {
    return name
      .replace(/Inc\.|Corp\.|Ltd\./gi, "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  };

  // Theme definitions for verdict badges
  const verdictThemes = {
    Buy: {
      bg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20",
      text: "BUY",
      subText: "Positive metrics detected. Click for AI analysis modal.",
      indicator: "bg-emerald-500",
    },
    Watch: {
      bg: "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20",
      text: "WATCH",
      subText: "Fair value margins check. Click for triggers modal.",
      indicator: "bg-amber-500",
    },
    Avoid: {
      bg: "bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20",
      text: "AVOID",
      subText: "Sizable headwinds noted. Click for risks modal.",
      indicator: "bg-rose-500",
    },
  };

  const currentTheme = verdictThemes[verdict] || verdictThemes.Watch;
  const logoUrl = domainName ? `https://logo.clearbit.com/${domainName}` : null;

  return (
    <div className="w-full relative z-10 space-y-4">
      {/* Primary Card */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
        
        {/* Company Logo and Text */}
        <div className="flex items-center gap-4">
          
          {/* Logo container */}
          <div className="flex-shrink-0">
            {logoUrl && !logoError ? (
              <img
                src={logoUrl}
                alt={`${companyName} Logo`}
                onError={() => setLogoError(true)}
                className="w-12 h-12 rounded-xl object-contain bg-white p-1 border border-gray-700/30"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center font-bold text-white font-mono text-sm tracking-wider shadow">
                {getInitials(companyName || ticker)}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-gray-800 border border-gray-700 rounded text-[10px] font-mono font-semibold tracking-wider text-gray-300">
                {exchange ? `${exchange}: ${ticker}` : ticker}
              </span>
              
              {/* Favorites Star Bookmark Toggle */}
              <button
                onClick={onToggleFavorite}
                aria-label={isFavorite ? "Remove from bookmarks" : "Add to bookmarks"}
                className="text-gray-500 hover:text-amber-400 active:scale-90 transition cursor-pointer p-0.5 print:hidden"
              >
                {isFavorite ? (
                  // Filled Star Icon
                  <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ) : (
                  // Outline Star Icon
                  <svg className="w-5 h-5 hover:text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.58 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.884a1 1 0 00-1.175 0l-3.97 2.884c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.97-2.883c-.78-.564-.38-1.81.58-1.81h4.908a1 1 0 00.95-.69l1.519-4.674z" />
                  </svg>
                )}
              </button>
            </div>
            
            <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
              {companyName}
            </h2>
            
            {headquarters && (
              <p className="text-xs text-gray-500 font-sans mt-0.5 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {headquarters}
              </p>
            )}
          </div>

        </div>

        {/* Action Button Badge - Trigger Modal */}
        <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
          <div className="text-left md:text-right hidden sm:block">
            <p className="text-xs text-gray-400 font-mono">RECOMMENDED ACTION</p>
            <p className="text-xs text-gray-500 mt-1 max-w-[200px] leading-relaxed">
              {currentTheme.subText}
            </p>
          </div>

          <button
            onClick={onShowModal}
            className={`px-6 py-3 rounded-xl border flex items-center gap-3 font-mono font-bold text-lg tracking-wider cursor-pointer transition duration-300 active:scale-95 shadow ${currentTheme.bg}`}
          >
            {/* Animated radar circle */}
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${currentTheme.indicator}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${currentTheme.indicator}`}></span>
            </span>
            {currentTheme.text}
          </button>
        </div>

      </div>
    </div>
  );
}
