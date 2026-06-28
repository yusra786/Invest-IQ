import React, { useEffect, useState } from "react";
import { FinancialStrengthMetrics } from "../types";

interface FinancialStrengthProps {
  metrics: FinancialStrengthMetrics;
}

/**
 * FinancialStrength Component
 * Renders four core quantitative metrics with animated progress bars.
 * Includes a mount-delay transition that drives the bars from 0 to their actual value.
 */
export default function FinancialStrength({ metrics }: FinancialStrengthProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Small timeout to trigger transition after render
    const timer = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const items = [
    {
      label: "Profitability",
      value: metrics.profitability,
      desc: "Margins, operating cash flows, & ROIC",
      barColor: "bg-gradient-to-r from-emerald-600 to-teal-400",
      textColor: "text-emerald-400",
    },
    {
      label: "Growth Trajectory",
      value: metrics.growth,
      desc: "Revenue & EBITDA compound growth rates",
      barColor: "bg-gradient-to-r from-blue-600 to-cyan-400",
      textColor: "text-blue-400",
    },
    {
      label: "Valuation Multiple",
      value: metrics.valuation,
      desc: "Multiple attractiveness relative to history & peers",
      barColor: "bg-gradient-to-r from-indigo-600 to-purple-400",
      textColor: "text-indigo-400",
    },
    {
      label: "Risk Resilience",
      value: metrics.risk,
      desc: "Balance sheet leverage, liquidity, & solvency strength",
      barColor: "bg-gradient-to-r from-rose-600 to-pink-400",
      textColor: "text-rose-400",
    },
  ];

  return (
    <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md h-full">
      <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white tracking-wide">
            Quantitative Health
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            FUNDAMENTAL FACTOR EXPOSURES
          </p>
        </div>
        <span className="text-[10px] text-gray-400 font-mono border border-gray-800 px-2 py-0.5 rounded">
          0-100 SCALE
        </span>
      </div>

      <div className="space-y-6">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="flex items-center justify-between text-sm font-medium mb-1.5">
              <div>
                <span className="text-white block font-semibold">{item.label}</span>
                <span className="text-[11px] text-gray-500 font-normal block">{item.desc}</span>
              </div>
              <span className={`font-mono text-base font-bold ${item.textColor}`}>
                {item.value}
              </span>
            </div>

            {/* Progress track */}
            <div className="w-full h-2 bg-gray-800/80 rounded-full overflow-hidden">
              <div
                className={`h-full ${item.barColor} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: animate ? `${item.value}%` : "0%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
