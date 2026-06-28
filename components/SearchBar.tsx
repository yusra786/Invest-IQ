import React from "react";

interface SearchBarProps {
  company: string;
  setCompany: (val: string) => void;
  onSearch: () => void;
  loading: boolean;
}

/**
 * SearchBar Component
 * Renders the primary financial research input box and execution button.
 * Designed with a premium terminal aesthetic, focus glows, and disabled loading states.
 */
export default function SearchBar({ company, setCompany, onSearch, loading }: SearchBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !loading && company.trim()) {
      onSearch();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col md:flex-row gap-3 relative z-10 print:hidden">
      {/* Glow highlight behind search bar */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-cyan-500/30 rounded-xl blur-md opacity-75 group-hover:opacity-100 transition duration-1000 -z-10" />
      
      <div className="flex-1 relative">
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter company name or stock ticker (e.g., Apple, TSLA, NVDA)..."
          className="w-full px-5 py-4 bg-[#0B1329]/90 border border-gray-700/80 rounded-xl text-white placeholder-gray-500 font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 backdrop-blur-md"
          disabled={loading}
        />
        
        {/* Keyboard shortcut hint */}
        <span className="hidden md:inline-absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-500 bg-gray-800/80 px-2 py-0.5 rounded border border-gray-700">
          Enter
        </span>
      </div>

      <button
        onClick={onSearch}
        disabled={loading || !company.trim()}
        className={`px-8 py-4 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-500/20 active:scale-95 ${
          loading || !company.trim()
            ? "bg-gray-800 text-gray-500 border border-gray-700/50 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/30"
        }`}
      >
        {loading ? (
          <span className="flex items-center gap-2 justify-center">
            {/* Spinning loader */}
            <svg className="animate-spin h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Researching
          </span>
        ) : (
          "Start Research"
        )}
      </button>
    </div>
  );
}
