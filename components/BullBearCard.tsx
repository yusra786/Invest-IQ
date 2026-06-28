import React from "react";

interface BullBearCardProps {
  bullCase: string;
  bearCase: string;
}

/**
 * BullBearCard Component
 * Displays the optimistic (Bull) and pessimistic (Bear) projections side-by-side.
 * Visually structured with separate vertical borders and subtle background color cues.
 */
export default function BullBearCard({ bullCase, bearCase }: BullBearCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* Bull Case Card */}
      <div className="p-6 bg-[#0B1329]/60 border border-emerald-500/10 rounded-2xl backdrop-blur-md shadow-md relative overflow-hidden group">
        {/* Subtle accent glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10 group-hover:bg-emerald-500/10 transition duration-300" />
        
        <div className="flex items-center gap-2.5 border-b border-gray-800 pb-3 mb-4">
          <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              Bull Projections
            </h3>
            <p className="text-[10px] text-gray-500 font-mono">OPTIMISTIC UPSIDE SCENARIO</p>
          </div>
        </div>
        
        <p className="text-sm text-gray-300 leading-relaxed font-sans">
          {bullCase}
        </p>
      </div>

      {/* Bear Case Card */}
      <div className="p-6 bg-[#0B1329]/60 border border-rose-500/10 rounded-2xl backdrop-blur-md shadow-md relative overflow-hidden group">
        {/* Subtle accent glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none -z-10 group-hover:bg-rose-500/10 transition duration-300" />

        <div className="flex items-center gap-2.5 border-b border-gray-800 pb-3 mb-4">
          <div className="w-6 h-6 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6L9 12.75l4.306-4.307a11.95 11.95 0 015.814 5.519l2.74 1.22m0 0l-5.94 2.28m5.94-2.28l-2.28-5.941" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              Bear Projections
            </h3>
            <p className="text-[10px] text-gray-500 font-mono">PESSIMISTIC DOWNSIDE SCENARIO</p>
          </div>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed font-sans">
          {bearCase}
        </p>
      </div>
    </div>
  );
}
