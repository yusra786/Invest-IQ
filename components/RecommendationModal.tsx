import React, { useEffect, useRef } from "react";
import { RecommendationModalDetails } from "../types";

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  verdict: "Buy" | "Watch" | "Avoid";
  companyName: string;
  details: RecommendationModalDetails;
  strengths: string[];
  risks: string[];
  whatCouldChangeRecommendation: string;
  investorRelations?: string;
  officialWebsite?: string;
}

/**
 * RecommendationModal Component
 * Renders a premium, keyboard-accessible glassmorphic dialog with accent themes for Buy/Watch/Avoid.
 * Features dynamic headers, thesis bullet points, horizons, and an Investor Relations secondary button.
 */
export default function RecommendationModal({
  isOpen,
  onClose,
  verdict,
  companyName,
  details,
  strengths,
  risks,
  whatCouldChangeRecommendation,
  investorRelations,
  officialWebsite,
}: RecommendationModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close triggers on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Freeze scroll
      // Focus close button for accessibility
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Rating-specific visual style themes
  const themes = {
    Buy: {
      title: `Why Buy ${companyName}`,
      accentText: "text-emerald-400",
      accentBg: "bg-emerald-500/10",
      accentBorder: "border-emerald-500/30",
      indicatorColor: "bg-emerald-500",
      bulletChar: "✔",
      bulletColor: "text-emerald-400",
    },
    Watch: {
      title: `Why Watch ${companyName}`,
      accentText: "text-amber-400",
      accentBg: "bg-amber-500/10",
      accentBorder: "border-amber-500/30",
      indicatorColor: "bg-amber-500",
      bulletChar: "✦",
      bulletColor: "text-amber-400",
    },
    Avoid: {
      title: `Why Avoid ${companyName}`,
      accentText: "text-rose-400",
      accentBg: "bg-rose-500/10",
      accentBorder: "border-rose-500/30",
      indicatorColor: "bg-rose-500",
      bulletChar: "⚠",
      bulletColor: "text-rose-400",
    },
  };

  const currentTheme = themes[verdict] || themes.Watch;

  // Resolve investor relations fallback
  const irLink = investorRelations || officialWebsite || "#";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Glassmorphic Container Card */}
      <div
        className={`w-full max-w-2xl bg-[#0B1329]/95 border ${currentTheme.accentBorder} rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto animate-fade-in`}
        onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
      >
        
        {/* Header Block */}
        <div className="flex justify-between items-start border-b border-gray-800 pb-4">
          <div>
            <span className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold tracking-wider uppercase ${currentTheme.accentBg} ${currentTheme.accentText} ${currentTheme.accentBorder}`}>
              {verdict} Thesis Framework
            </span>
            <h2 id="modal-title" className={`text-2xl font-extrabold tracking-tight mt-2 ${currentTheme.accentText}`}>
              {currentTheme.title}
            </h2>
          </div>
          
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close modal"
            className="text-gray-400 hover:text-white transition cursor-pointer p-1.5 bg-gray-800/40 rounded-xl hover:bg-gray-800"
          >
            {/* Close Cross SVG */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Structured Body Details */}
        <div className="space-y-6 text-sm text-gray-300">
          
          {/* 1. AI-Generated Explanation (4-6 Thesis Bullets) */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${currentTheme.indicatorColor}`} />
              Investment Thesis Overview
            </h4>
            <div className="pl-3.5 space-y-2 leading-relaxed text-gray-300 font-sans">
              {details.primaryDrivers?.map((driver, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className={`font-mono font-semibold ${currentTheme.bulletColor}`}>{currentTheme.bulletChar}</span>
                  <span>{driver}</span>
                </div>
              ))}
              {(!details.primaryDrivers || details.primaryDrivers.length === 0) && (
                <p className="text-gray-450 italic">Investment thesis statements pending validation.</p>
              )}
            </div>
          </div>

          {/* 2. Key Catalysts */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Key Catalysts to Monitor
            </h4>
            <div className="pl-3.5 space-y-1.5 font-sans">
              {details.catalysts?.map((catalyst, idx) => (
                <div key={idx} className="flex items-start gap-2 text-gray-300">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{catalyst}</span>
                </div>
              ))}
              {(!details.catalysts || details.catalysts.length === 0) && (
                <p className="text-gray-450 italic">Monitoring trigger factors pending release.</p>
              )}
            </div>
          </div>

          {/* 3. Main Risks */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              Critical Risks & Headwinds
            </h4>
            <div className="pl-3.5 space-y-1.5 font-sans">
              {risks?.slice(0, 3).map((risk, idx) => (
                <div key={idx} className="flex items-start gap-2 text-gray-300">
                  <span className="text-rose-400 mt-1">•</span>
                  <span>{risk}</span>
                </div>
              ))}
              {(!risks || risks.length === 0) && (
                <p className="text-gray-450 italic">Risk evaluation statements pending audit.</p>
              )}
            </div>
          </div>

          {/* 4. Upgrade / Downgrade Catalyst Events */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Upgrade / Downgrade Catalyst Events
            </h4>
            <p className="pl-3.5 text-gray-300 leading-relaxed font-sans">
              {whatCouldChangeRecommendation}
            </p>
          </div>

          {/* 5. Suggested Investment Horizon */}
          <div className="p-4 bg-slate-800/10 border border-gray-800/60 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                Suggested Investment Horizon
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">Analyst recommended allocation window</p>
            </div>
            
            <span className={`px-4 py-1.5 rounded-xl border font-mono font-bold text-xs tracking-wider uppercase ${
              details.suggestedHorizon === "Long-term"
                ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                : details.suggestedHorizon === "Medium-term"
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                : "bg-purple-500/10 text-purple-400 border-purple-500/30"
            }`}>
              {details.suggestedHorizon || "Medium-term"}
            </span>
          </div>

        </div>

        {/* Action Buttons Block */}
        <div className="flex flex-col sm:flex-row justify-end items-stretch sm:items-center gap-3 border-t border-gray-800 pt-5">
          {/* Official Investor Relations Button */}
          <a
            href={irLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-gray-800 hover:bg-slate-700 border border-gray-700/50 hover:border-gray-600 rounded-xl font-sans font-semibold text-xs text-slate-200 transition duration-200 text-center cursor-pointer"
          >
            Official Investor Relations
          </a>

          {/* Close Action Trigger */}
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-sans font-semibold text-xs text-white transition duration-250 active:scale-95 shadow cursor-pointer text-center"
          >
            Acknowledge Analysis
          </button>
        </div>

        {/* Global Disclaimer */}
        <p className="text-[10px] text-gray-600 leading-normal">
          Disclaimer: This dossier is AI-generated for educational/informational purposes leveraging public historical filings. It does not represent live market telemetry or broker underwriting, and should not be considered professional financial advice.
        </p>

      </div>
    </div>
  );
}
