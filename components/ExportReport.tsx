import React from "react";

interface ExportReportProps {
  companyName: string;
  ticker: string;
}

/**
 * ExportReport Component
 * Renders the PDF export control block.
 * Uses window.print() and formats a printer-friendly layout for standard sheets.
 */
export default function ExportReport({ companyName, ticker }: ExportReportProps) {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full relative z-10">
      {/* Interactive print trigger button - hidden on actual print layout */}
      <div className="flex justify-end print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-xl border border-gray-700/50 hover:border-gray-600 font-sans font-medium text-xs transition duration-300 shadow cursor-pointer"
        >
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0a2.25 2.25 0 01-2.24 2.156H8.58A2.25 2.25 0 016.34 18m11.32 0h-11.32M9 11V9a3 3 0 013-3h0a3 3 0 013 3v2m-6 0h6m-12 3h18c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9h0a9 9 0 00-9 9v1.625c0 .621.504 1.125 1.125 1.125z" />
          </svg>
          Export Research Report (PDF)
        </button>
      </div>

      {/* Print-Only Header Block - only visible when printing */}
      <div className="hidden print:block border-b-2 border-gray-900 pb-4 mb-8 text-black">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">InvestIQ</h1>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-mono mt-1">
              Institutional Equity Research Dossier
            </p>
          </div>
          <div className="text-right font-mono text-xs text-gray-600">
            <p>CLASSIFICATION: CONFIDENTIAL</p>
            <p>COMPILED: {today}</p>
            <p>TICKER: {ticker || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
