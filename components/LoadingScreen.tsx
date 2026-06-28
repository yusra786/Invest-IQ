import React, { useEffect, useState } from "react";

const STAGES = [
  "Connecting to financial databases...",
  "Reading financial statements...",
  "Evaluating business fundamentals...",
  "Assessing market sentiment...",
  "Building investment thesis...",
  "Preparing final recommendation...",
];

/**
 * LoadingScreen Component
 * Sequentially steps through the 6 stages of equity analysis.
 * Displays progress rings and checklist checkmarks to simulate processing.
 */
export default function LoadingScreen() {
  const [activeStage, setActiveStage] = useState(0);

  // Transition through stages to simulate deep analysis process
  useEffect(() => {
    const intervals = [1200, 1500, 1500, 1800, 1800, 2000];
    let stage = 0;

    const runTimers = () => {
      if (stage < STAGES.length - 1) {
        const timeout = setTimeout(() => {
          stage += 1;
          setActiveStage(stage);
          runTimers();
        }, intervals[stage]);
        return () => clearTimeout(timeout);
      }
    };

    runTimers();
  }, []);

  // Calculate percent complete
  const percentage = Math.round(((activeStage + 1) / STAGES.length) * 100);

  return (
    <div className="w-full max-w-xl mx-auto my-16 p-8 bg-[#0D1527]/80 border border-blue-500/10 rounded-2xl backdrop-blur-xl shadow-2xl relative z-10 text-center print:hidden">
      {/* Top glowing orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -z-10" />

      <h3 className="text-xl font-semibold text-white tracking-wide mb-2">
        Conducting Investment Research
      </h3>
      <p className="text-xs text-gray-500 font-mono mb-8">
        INTELLIGENCE ENGINE ACTIVE • COGNITIVE SYNTHESIS IN PROGRESS
      </p>

      {/* Progress Ring / Numeric progress */}
      <div className="flex justify-between items-center mb-6 px-1">
        <span className="text-xs font-mono text-blue-400">ANALYSIS STAGES</span>
        <span className="text-xs font-mono text-blue-400 font-bold">{percentage}% COMPLETE</span>
      </div>
      
      {/* Outer progress bar */}
      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mb-8">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Stage Items */}
      <div className="space-y-3.5 text-left">
        {STAGES.map((stageText, index) => {
          const isCompleted = index < activeStage;
          const isActive = index === activeStage;

          return (
            <div
              key={index}
              className={`flex items-center gap-3 transition-colors duration-300 ${
                isActive ? "text-white animate-pulse" : isCompleted ? "text-gray-400" : "text-gray-500/40"
              }`}
            >
              {/* Status Indicator */}
              <div className="flex-shrink-0">
                {isCompleted ? (
                  // Checkmark SVG
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                ) : isActive ? (
                  // Spinning Indicator
                  <div className="w-5 h-5 rounded-full border border-blue-500/30 flex items-center justify-center">
                    <svg className="animate-spin h-3 w-3 text-blue-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </div>
                ) : (
                  // Empty bullet
                  <div className="w-5 h-5 rounded-full border border-gray-800 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                  </div>
                )}
              </div>

              {/* Stage Text */}
              <span className={`text-sm ${isActive ? "font-semibold" : "font-normal"}`}>
                {stageText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
