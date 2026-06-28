"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import LoadingScreen from "@/components/LoadingScreen";
import Dashboard from "@/components/Dashboard";
import { InvestmentAnalysis } from "@/types";

interface FavoriteItem {
  ticker: string;
  companyName: string;
}

/**
 * HomePage Component
 * Serves as the primary controller for the InvestIQ platform.
 * Manages search history, localStorage favorites, loading screens, and layout composition.
 */
export default function Home() {
  const [company, setCompany] = useState("");
  const [result, setResult] = useState<InvestmentAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for session history & favorites
  const [recentSearches, setRecentSearches] = useState<FavoriteItem[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  // Load favorites & search history from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedFavs = localStorage.getItem("investiq_favorites");
      if (storedFavs) {
        try {
          setFavorites(JSON.parse(storedFavs));
        } catch (e) {
          console.error("Failed to parse favorites from localStorage", e);
        }
      }

      const storedHistory = localStorage.getItem("investiq_history");
      if (storedHistory) {
        try {
          setRecentSearches(JSON.parse(storedHistory));
        } catch (e) {
          console.error("Failed to parse search history from localStorage", e);
        }
      }
    }
  }, []);

  /**
   * Executes the analysis API fetch.
   * Resets error/result states, activates simulated loader, and captures output.
   */
  const handleSearch = async (searchQuery?: string) => {
    const query = searchQuery || company;
    if (!query.trim()) {
      setError("Search query cannot be empty. Please enter a valid stock ticker or company name.");
      return;
    }

    if (searchQuery) {
      setCompany(searchQuery);
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ company: query }),
      });

      // Handle specific HTTP error status codes (e.g., rate limit, server failure)
      if (res.status === 429) {
        throw new Error("API Rate limit exceeded. Too many requests. Please wait a moment before searching again.");
      }

      let data;
      try {
        data = await res.json();
      } catch (jsonErr) {
        throw new Error(`Server returned status: ${res.status} (Failed to parse response metadata)`);
      }

      if (!res.ok) {
        throw new Error(data.error || `Server returned status: ${res.status}`);
      }

      const analysisResult: InvestmentAnalysis = data.result;
      setResult(analysisResult);

      // If valid, append to recent searches and save to localStorage (cap history at 5 items)
      if (analysisResult.isValidCompany) {
        setRecentSearches((prev) => {
          const itemExists = prev.some((x) => x.ticker.toUpperCase() === analysisResult.ticker.toUpperCase());
          if (itemExists) return prev;
          const updated = [{ ticker: analysisResult.ticker, companyName: analysisResult.companyName }, ...prev].slice(0, 5);
          localStorage.setItem("investiq_history", JSON.stringify(updated));
          return updated;
        });
      }
    } catch (err: any) {
      console.error("Analysis invocation failed:", err);
      // Map API key warnings specifically to be developer friendly
      if (err.message && err.message.includes("API key is missing")) {
        setError("API Key configuration error. Please ensure GEMINI_API_KEY is configured in your project .env.local file.");
      } else {
        setError(err.message || "Failed to complete investment research due to an API transmission failure.");
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggles bookmark state for the current ticker.
   * Syncs changes directly to localStorage.
   */
  const toggleFavorite = (ticker: string, companyName: string) => {
    setFavorites((prev) => {
      const isFav = prev.some((x) => x.ticker.toUpperCase() === ticker.toUpperCase());
      let updated;
      if (isFav) {
        updated = prev.filter((x) => x.ticker.toUpperCase() !== ticker.toUpperCase());
      } else {
        updated = [...prev, { ticker, companyName }];
      }
      localStorage.setItem("investiq_favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const handleReset = () => {
    setCompany("");
    setResult(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-[#050814] text-slate-100 flex flex-col font-sans antialiased relative">
      {/* Background visual styling */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-900/10 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute top-20 left-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col justify-between">
        
        {/* Navigation / Header Brand Bar - Hidden on print */}
        <header className="flex justify-between items-center mb-10 pb-5 border-b border-gray-800/60 print:hidden">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20">
              IQ
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              InvestIQ
            </span>
          </div>
          <span className="text-xs text-gray-500 font-mono tracking-widest hidden sm:inline uppercase">
            ENTERPRISE FINANCIAL INTELLIGENCE
          </span>
        </header>

        {/* Dynamic Display Area */}
        <div className="flex-grow flex flex-col justify-center my-6">
          
          {/* Main Hero & Search Box (Show when there are no results and not loading) */}
          {!loading && !result && (
            <div className="w-full flex flex-col items-center animate-fade-in print:hidden">
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <span className="px-3 py-1 bg-blue-950/65 border border-blue-800/40 rounded-full text-xs font-mono font-medium tracking-wide text-blue-400">
                  PROPRIETARY VALUATION ENGINE
                </span>
                
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Institutional-Grade Equity Analysis
                </h2>
                
                <p className="text-base text-gray-400 leading-relaxed max-w-xl mx-auto">
                  Evaluate market fundamentals, balance sheet durability, and tactical risk vectors powered by advanced AI reasoning models.
                </p>

                <div className="pt-4">
                  <SearchBar
                    company={company}
                    setCompany={setCompany}
                    onSearch={() => handleSearch()}
                    loading={loading}
                  />
                </div>

                {/* Popular Suggestion Links (Empty State Guidelines) */}
                <div className="pt-6 flex flex-wrap justify-center items-center gap-2 text-xs text-gray-500">
                  <span className="font-mono">POPULAR COMPANIES:</span>
                  {[
                    { name: "Apple", ticker: "AAPL" },
                    { name: "Microsoft", ticker: "MSFT" },
                    { name: "Tesla", ticker: "TSLA" },
                    { name: "Samsung", ticker: "SSNLF" },
                    { name: "Reliance", ticker: "RELIANCE" },
                    { name: "NVIDIA", ticker: "NVDA" },
                    { name: "Amazon", ticker: "AMZN" },
                    { name: "Google", ticker: "GOOGL" },
                  ].map((item) => (
                    <button
                      key={item.ticker}
                      onClick={() => handleSearch(item.name)}
                      className="px-2.5 py-1 bg-gray-900 hover:bg-gray-800 hover:text-gray-300 rounded border border-gray-800 hover:border-gray-700 font-mono transition duration-200 cursor-pointer"
                    >
                      {item.ticker}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid for Favorites and Persistent Search History */}
              {(favorites.length > 0 || recentSearches.length > 0) && (
                <div className="mt-12 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {/* Favorites Panel */}
                  {favorites.length > 0 && (
                    <div className="p-5 bg-[#0B1329]/30 border border-gray-800/40 rounded-xl backdrop-blur-sm">
                      <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        Favorites / Bookmarks
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {favorites.map((fav) => (
                          <button
                            key={fav.ticker}
                            onClick={() => handleSearch(fav.ticker)}
                            className="px-3 py-1.5 bg-gray-900/60 hover:bg-blue-900/20 border border-gray-800 hover:border-blue-500/30 text-xs font-mono rounded transition cursor-pointer"
                          >
                            {fav.ticker} <span className="text-[10px] text-gray-500 font-sans">- {fav.companyName}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recent Searches Panel */}
                  {recentSearches.length > 0 && (
                    <div className="p-5 bg-[#0B1329]/30 border border-gray-800/40 rounded-xl backdrop-blur-sm">
                      <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Recent Research
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((rec) => (
                          <button
                            key={rec.ticker}
                            onClick={() => handleSearch(rec.ticker)}
                            className="px-3 py-1.5 bg-gray-900/60 hover:bg-blue-900/20 border border-gray-800 hover:border-blue-500/30 text-xs font-mono rounded transition cursor-pointer"
                          >
                            {rec.ticker} <span className="text-[10px] text-gray-550 font-sans">- {rec.companyName}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 1. Dashboard Preview Section */}
              <div className="mt-16 w-full max-w-4xl text-left space-y-4">
                <h3 className="text-xs font-mono font-bold tracking-widest text-gray-500 uppercase">
                  Platform Status & Aggregates
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#0B1329]/40 border border-gray-800/40 rounded-xl p-5 backdrop-blur-sm">
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-wider">Market Sentiment</p>
                    <h4 className="text-xl font-bold mt-1 text-emerald-400">Bullish</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">GREED INDEX: 68/100</p>
                  </div>
                  <div className="bg-[#0B1329]/40 border border-gray-800/40 rounded-xl p-5 backdrop-blur-sm">
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-wider">AI Confidence Avg</p>
                    <h4 className="text-xl font-bold mt-1 text-blue-400 font-mono">88.5%</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">14-DAY FLOATING AVG</p>
                  </div>
                  <div className="bg-[#0B1329]/40 border border-gray-800/40 rounded-xl p-5 backdrop-blur-sm">
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-wider">Companies Analyzed</p>
                    <h4 className="text-xl font-bold mt-1 text-slate-200 font-mono">1,482</h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">ACTIVE COVERAGE INDEX</p>
                  </div>
                  <div className="bg-[#0B1329]/40 border border-gray-800/40 rounded-xl p-5 backdrop-blur-sm">
                    <p className="text-gray-500 font-mono text-[10px] uppercase tracking-wider">System Status</p>
                    <h4 className="text-xl font-bold mt-1 text-cyan-400 font-mono flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      OPERATIONAL
                    </h4>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">API LATENCY: 185ms</p>
                  </div>
                </div>
              </div>

              {/* 2. How InvestIQ Works Section */}
              <div className="mt-20 w-full max-w-4xl text-left space-y-6">
                <h3 className="text-xs font-mono font-bold tracking-widest text-gray-500 uppercase">
                  Protocol Workflow
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { step: "01", title: "Search Company", desc: "Input any public listing, company name, or global ticker symbol." },
                    { step: "02", title: "AI Financial Analysis", desc: "Deep parsing of quarterly reports, operating statements, and metrics." },
                    { step: "03", title: "Risk Assessment", desc: "Evaluating operational headwinds, sector exposures, and growth catalysts." },
                    { step: "04", title: "Recommendation", desc: "Synthesizing rating score, certainty limits, and final verdict recommendations." }
                  ].map((item, idx) => (
                    <div key={idx} className="p-5 bg-[#0B1329]/20 border border-gray-800/30 rounded-xl backdrop-blur-sm relative group hover:border-blue-500/30 transition-all duration-300">
                      <div className="w-8 h-8 rounded-lg bg-blue-950/60 border border-blue-800/40 flex items-center justify-center text-xs font-mono text-blue-400 mb-4 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                        {item.step}
                      </div>
                      <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Why InvestIQ? Section */}
              <div className="mt-20 w-full max-w-4xl text-left space-y-6">
                <h3 className="text-xs font-mono font-bold tracking-widest text-gray-500 uppercase">
                  Platform Capabilities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { color: "bg-blue-500", title: "Explainable AI", desc: "Full clarity into analytical inputs, source evidence, and recommendations triggers sensitivity metrics." },
                    { color: "bg-emerald-500", title: "LangChain Pipeline", desc: "Engineered leveraging LangChain Expression Language (LCEL) for modular prompt management." },
                    { color: "bg-rose-500", title: "Structured Financial Analysis", desc: "Comprehensive evaluation measuring profitability, growth trajectory, valuation multiples, and risk factors." },
                    { color: "bg-cyan-500", title: "Institutional-grade Dashboard", desc: "Sleek Bloomberg-inspired layouts featuring responsive SVG charts and printer-friendly PDF layout mappings." }
                  ].map((item, idx) => (
                    <div key={idx} className="p-5 bg-[#0B1329]/30 border border-gray-800/45 rounded-xl hover:border-gray-700/60 transition-all duration-300">
                      <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Loading Animation */}
          {loading && <LoadingScreen />}

          {/* Error / Connection Error State (Print-Hidden) */}
          {error && !loading && (
            <div className="max-w-xl w-full mx-auto p-6 bg-[#160b13]/80 border border-rose-900/35 rounded-2xl backdrop-blur-xl text-center space-y-4 animate-fade-in print:hidden">
              <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto text-rose-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Execution Error</h3>
              <p className="text-sm text-gray-450 text-slate-350">{error}</p>
              
              {/* Reset trigger */}
              <button
                onClick={handleReset}
                className="mt-2 px-5 py-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 rounded-lg text-xs font-semibold tracking-wide text-gray-300 transition duration-200 cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}

          {/* Invalid Company Warning from structured JSON response */}
          {result && !result.isValidCompany && !loading && (
            <div className="max-w-xl w-full mx-auto p-6 bg-[#1f160b]/80 border border-amber-900/35 rounded-2xl backdrop-blur-xl text-center space-y-4 animate-fade-in print:hidden">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto text-amber-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">No recognized public company found.</h3>
              <p className="text-sm text-gray-450 text-slate-350">
                Try using a listed company name or stock ticker.
              </p>

              {/* suggestions box */}
              <div className="mt-4 pt-4 border-t border-amber-900/20 text-xs">
                <p className="text-gray-400 font-medium mb-2 uppercase tracking-wide">Suggested Tickers:</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {["AAPL", "MSFT", "TSLA", "NVDA", "AMZN", "GOOGL", "SSNLF"].map((t) => (
                    <button
                      key={t}
                      onClick={() => handleSearch(t)}
                      className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded hover:bg-amber-500/20 font-mono text-amber-400 transition cursor-pointer"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleReset}
                className="mt-4 px-5 py-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 rounded-lg text-xs font-semibold tracking-wide text-gray-300 transition duration-200 cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}

          {/* Research Results Dashboard */}
          {result && result.isValidCompany && !loading && (
            <div className="space-y-6">
              {/* Back to Search Button - hidden in Print layout */}
              <div className="flex justify-between items-center print:hidden">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition duration-200 font-medium cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                  New Analysis
                </button>
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">
                  REPORT GENERATED SECURELY BY INVESTIQ AI
                </span>
              </div>

              {/* Render dashboard */}
              <Dashboard
                data={result}
                isFavorite={favorites.some((x) => x.ticker.toUpperCase() === result.ticker.toUpperCase())}
                onToggleFavorite={() => toggleFavorite(result.ticker, result.companyName)}
              />
            </div>
          )}

        </div>

        {/* Technology Stack Panel */}
        <div className="mt-16 pt-6 border-t border-gray-800/40 text-center print:hidden">
          <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mb-4">
            System Technologies
          </p>
          <div className="flex justify-center items-center gap-6 flex-wrap opacity-50">
            <span className="text-xs font-semibold text-slate-300 tracking-wider">GEMINI API</span>
            <span className="text-xs font-semibold text-slate-300 tracking-wider">LANGCHAIN</span>
            <span className="text-xs font-semibold text-slate-300 tracking-wider">NEXT.JS</span>
            <span className="text-xs font-semibold text-slate-300 tracking-wider">TAILWIND CSS</span>
          </div>
        </div>

        {/* Global Footer Banner */}
        <footer className="mt-10 pt-6 border-t border-gray-800/40 print:hidden space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="text-left md:max-w-md">
              <span className="text-sm font-bold text-white block">InvestIQ</span>
              <span className="text-[11px] text-gray-550 mt-0.5 block leading-relaxed">
                AI-powered Investment Research Platform. Built using Next.js, LangChain, Gemini and Tailwind CSS.
                Disclaimer: The analysis is AI-generated using publicly available information and should not be considered financial advice.
              </span>
            </div>
            <div className="text-right font-mono text-[10px] tracking-wider uppercase text-gray-600">
              © 2026 InvestIQ Technologies. All rights reserved. • SECURE SESSION
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}