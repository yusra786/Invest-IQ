import React, { useState } from "react";
import { InvestmentAnalysis } from "../types";
import VerdictCard from "./VerdictCard";
import ScoreGauge from "./ScoreGauge";
import FinancialStrength from "./FinancialStrength";
import BullBearCard from "./BullBearCard";
import ExportReport from "./ExportReport";
import RecommendationModal from "./RecommendationModal";

interface DashboardProps {
  data: InvestmentAnalysis;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

/**
 * Dashboard Component
 * Renders the comprehensive visual dashboard matching Bloomberg terminal standards.
 * Coordinates profile indexes, SWOT cards, competitor matrices, and confidence breakdown meters.
 */
export default function Dashboard({ data, isFavorite, onToggleFavorite }: DashboardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  // Custom SVG icon tags for SWOT sectors
  const swotIcons = {
    strength: (
      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    weakness: (
      <svg className="w-5 h-5 text-rose-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
      </svg>
    ),
    opportunity: (
      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    threat: (
      <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  };

  const getVerdictBadge = (verdict: "Buy" | "Watch" | "Avoid") => {
    const styling = {
      Buy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      Watch: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      Avoid: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    };
    return (
      <span className={`px-2.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase ${styling[verdict]}`}>
        {verdict}
      </span>
    );
  };

  return (
    <div className="w-full space-y-6 animate-fade-in print:text-black">
      
      {/* Export Button Section */}
      <ExportReport companyName={data.companyName} ticker={data.ticker} />

      {/* Header Metrics Block */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        <div className="flex-grow">
          <VerdictCard
            companyName={data.companyName}
            ticker={data.ticker}
            verdict={data.finalVerdict}
            domainName={data.companyProfile?.domainName}
            exchange={data.companyProfile?.exchange}
            sector={data.companyProfile?.sector}
            industry={data.companyProfile?.industry}
            headquarters={data.companyProfile?.headquarters}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            onShowModal={() => setModalOpen(true)}
          />
          
          {/* Company Snapshot Card */}
          <div className="mt-6 p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
            <h3 className="text-xs font-bold text-gray-500 font-mono tracking-widest mb-2 uppercase">
              Corporate Snapshot
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed font-sans">
              {data.companySnapshot}
            </p>
          </div>
        </div>

        {/* Gauges Column */}
        <div className="flex gap-4 sm:flex-row flex-col lg:w-[350px]">
          <ScoreGauge
            score={data.investmentScore}
            label="InvestIQ Score"
            subLabel="Overall Rating"
            theme={data.finalVerdict === "Buy" ? "green" : data.finalVerdict === "Avoid" ? "emerald" : "blue"}
          />
          <ScoreGauge
            score={data.confidenceScore}
            label="AI Confidence"
            subLabel="Certainty Index"
            theme="blue"
          />
        </div>
      </div>

      {/* Grid: Corporate Profile, Research Resources, & Business Model */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column Stack: Profile & Resources */}
        <div className="space-y-6 lg:col-span-1">
          {/* Company Profile Panel */}
          <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
            <div className="border-b border-gray-800 pb-4 mb-4">
              <h3 className="text-base font-bold text-white tracking-wide">
                Company Profile
              </h3>
              <p className="text-[10px] text-gray-500 font-mono">CORPORATE INFORMATION</p>
            </div>
            
            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">Sector</span>
                <span className="text-white font-medium">{data.companyProfile?.sector || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">Industry</span>
                <span className="text-white font-medium text-right max-w-[150px] truncate">{data.companyProfile?.industry || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">Exchange</span>
                <span className="text-white font-mono font-medium">{data.companyProfile?.exchange || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">Market Capitalization</span>
                <span className="text-white font-medium">{data.companyProfile?.marketCap || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">CEO / Leadership</span>
                <span className="text-white font-medium">{data.companyProfile?.ceo || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-800/40">
                <span className="text-gray-400">Founded Year</span>
                <span className="text-white font-mono font-medium">{data.companyProfile?.founded || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">Corporate Domain</span>
                <span className="text-blue-400 font-mono font-medium">{data.companyProfile?.domainName || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Research Resources Panel */}
          <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md print:hidden">
            <div className="border-b border-gray-800 pb-4 mb-4">
              <h3 className="text-base font-bold text-white tracking-wide">
                Research Resources
              </h3>
              <p className="text-[10px] text-gray-500 font-mono">EXTERNAL MARKET COVERAGE</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2.5 font-sans">
              <a
                href={data.researchResources?.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-gray-850 hover:bg-slate-800 border border-gray-700/50 hover:border-blue-500/50 rounded-xl text-center text-xs font-semibold text-gray-250 transition duration-200"
              >
                Official Website
              </a>
              <a
                href={data.researchResources?.investorRelations}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-gray-850 hover:bg-slate-800 border border-gray-700/50 hover:border-blue-500/50 rounded-xl text-center text-xs font-semibold text-gray-250 transition duration-200"
              >
                Investor Relations
              </a>
              <a
                href={data.researchResources?.annualReport}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-gray-850 hover:bg-slate-800 border border-gray-700/50 hover:border-blue-500/50 rounded-xl text-center text-xs font-semibold text-gray-250 transition duration-200"
              >
                Annual Report
              </a>
              <a
                href={data.researchResources?.yahooFinance}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-[#1F1235] hover:bg-[#2C184B] border border-purple-500/20 hover:border-purple-500/40 rounded-xl text-center text-xs font-semibold text-purple-200 transition duration-200"
              >
                Yahoo Finance
              </a>
              <a
                href={data.researchResources?.googleFinance}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-[#112433] hover:bg-[#18364F] border border-cyan-500/20 hover:border-cyan-500/40 rounded-xl text-center text-xs font-semibold text-cyan-200 transition duration-200"
              >
                Google Finance
              </a>
              <a
                href={data.researchResources?.latestNews}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-3 bg-gray-850 hover:bg-slate-800 border border-gray-700/50 hover:border-blue-500/50 rounded-xl text-center text-xs font-semibold text-gray-250 transition duration-200"
              >
                Latest News
              </a>
            </div>
          </div>
        </div>

        {/* Business Model Monetization Panel (Spans 2 Columns) */}
        <div className="lg:col-span-2 p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  Value Creation & Monetization
                </h3>
                <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                  BUSINESS MODEL ANALYSIS
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              {data.businessModel}
            </p>
          </div>
          
          <div className="mt-6 border-t border-gray-800/80 pt-3 text-[10px] text-gray-500 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            OPERATING DYNAMICS & CASH FLOW LOGISTICS MAPPED
          </div>
        </div>

      </div>

      {/* Grid: Quantitative Health & Confidence breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Quantitative factor metrics */}
        <FinancialStrength metrics={data.financialStrength} />

        {/* AI Confidence Breakdown meters */}
        <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
          <div className="border-b border-gray-800 pb-4 mb-5">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Analytical Confidence Attribution
            </h3>
            <p className="text-xs text-gray-500 font-mono mt-0.5">
              FACTORED CONFIDENCE BREAKDOWN METER
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Financial Statements quality */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-gray-300">Audited Financial Statements Quality</span>
                <span className="text-blue-400 font-mono font-bold">{data.confidenceBreakdown?.financialStatements || 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${data.confidenceBreakdown?.financialStatements || 0}%` }} />
              </div>
            </div>

            {/* Historical trends */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-gray-300">Historical Trend Performance Stability</span>
                <span className="text-emerald-400 font-mono font-bold">{data.confidenceBreakdown?.historicalTrends || 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${data.confidenceBreakdown?.historicalTrends || 0}%` }} />
              </div>
            </div>

            {/* Competitive Moat */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-gray-300">Competitive Landscape & Moat Strength</span>
                <span className="text-purple-400 font-mono font-bold">{data.confidenceBreakdown?.competitiveLandscape || 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${data.confidenceBreakdown?.competitiveLandscape || 0}%` }} />
              </div>
            </div>

            {/* Industry Outlook */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-gray-300">Sector Consolidation & Industry Outlook</span>
                <span className="text-cyan-400 font-mono font-bold">{data.confidenceBreakdown?.industryOutlook || 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${data.confidenceBreakdown?.industryOutlook || 0}%` }} />
              </div>
            </div>

            {/* Macroeconomic Sensitivity */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-gray-300">Macroeconomic Sensitivity & Solvency Risk</span>
                <span className="text-rose-400 font-mono font-bold">{data.confidenceBreakdown?.macroeconomicRisks || 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: `${data.confidenceBreakdown?.macroeconomicRisks || 0}%` }} />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SWOT Analysis Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono font-bold tracking-widest text-gray-500 uppercase border-b border-gray-800 pb-2">
          SWOT Assessment Matrix
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Strengths */}
          <div className="p-5 bg-emerald-950/5 border border-emerald-500/10 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              {swotIcons.strength}
              <span className="font-bold text-sm text-emerald-400 tracking-wide">Strengths</span>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              {data.swot?.strengths?.map((str, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-emerald-500">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-5 bg-rose-950/5 border border-rose-500/10 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              {swotIcons.weakness}
              <span className="font-bold text-sm text-rose-400 tracking-wide">Weaknesses</span>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              {data.swot?.weaknesses?.map((wk, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-rose-500">•</span>
                  <span>{wk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-5 bg-cyan-950/5 border border-cyan-500/10 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              {swotIcons.opportunity}
              <span className="font-bold text-sm text-cyan-400 tracking-wide">Opportunities</span>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              {data.swot?.opportunities?.map((opp, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-cyan-500">•</span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="p-5 bg-amber-950/5 border border-amber-500/10 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              {swotIcons.threat}
              <span className="font-bold text-sm text-amber-400 tracking-wide">Threats</span>
            </div>
            <ul className="space-y-2 text-xs text-gray-300">
              {data.swot?.threats?.map((thr, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-amber-500">•</span>
                  <span>{thr}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Direct Peer Competitors Comparison */}
      <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
        <div className="border-b border-gray-800 pb-4 mb-4">
          <h3 className="text-base font-bold text-white tracking-wide">
            Direct Peer Competitor Analysis
          </h3>
          <p className="text-[10px] text-gray-500 font-mono">PEER MATCH MULTI-FACTOR MATRIX</p>
        </div>
        
        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-gray-500 font-mono text-[10px] uppercase">
                <th className="py-2.5 px-3">Company Ticker</th>
                <th className="py-2.5 px-3">Investment Score</th>
                <th className="py-2.5 px-3">Financial Strength</th>
                <th className="py-2.5 px-3">Risk Level</th>
                <th className="py-2.5 px-3">Recommendation</th>
                <th className="py-2.5 px-3">Certainty Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/40">
              {/* Target Searched Stock */}
              <tr className="bg-blue-950/20 text-white font-medium">
                <td className="py-3 px-3 font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  {data.ticker} ({data.companyName})
                </td>
                <td className="py-3 px-3 font-mono font-bold text-sm text-blue-400">{data.investmentScore}/100</td>
                <td className="py-3 px-3 font-mono">
                  {Math.round(
                    (data.financialStrength.profitability +
                      data.financialStrength.growth +
                      data.financialStrength.valuation +
                      data.financialStrength.risk) /
                      4
                  )}/100
                </td>
                <td className="py-3 px-3 font-mono">{data.recommendationDetails?.riskLevel || "N/A"}</td>
                <td className="py-3 px-3">{getVerdictBadge(data.finalVerdict)}</td>
                <td className="py-3 px-3 font-mono">{data.confidenceScore}%</td>
              </tr>

              {/* Peers */}
              {data.competitors?.map((comp, idx) => (
                <tr key={idx} className="text-gray-300 hover:bg-gray-800/10 transition">
                  <td className="py-3 px-3 font-semibold font-mono text-gray-400">
                    {comp.ticker} <span className="font-sans text-[11px] font-normal text-gray-500">- {comp.companyName}</span>
                  </td>
                  <td className="py-3 px-3 font-mono">{comp.investmentScore}/100</td>
                  <td className="py-3 px-3 font-mono">{comp.financialStrength}/100</td>
                  <td className="py-3 px-3 font-mono">
                    {comp.risk > 75 ? "Low" : comp.risk > 45 ? "Medium" : "High"}
                  </td>
                  <td className="py-3 px-3">{getVerdictBadge(comp.recommendation)}</td>
                  <td className="py-3 px-3 font-mono">{comp.confidenceScore}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Growth Opportunities vs Risks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Opportunities Card */}
        <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
          <h3 className="text-base font-bold text-white tracking-wide border-b border-gray-800 pb-3 mb-4">
            Growth Catalysts
          </h3>
          <ul className="space-y-3">
            {data.growthOpportunities.map((opp, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-4 h-4 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400">
                  {/* Plus icon */}
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </span>
                <span className="text-sm text-gray-300 font-sans">{opp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Risks Card */}
        <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md">
          <h3 className="text-base font-bold text-white tracking-wide border-b border-gray-800 pb-3 mb-4">
            Critical Headwinds
          </h3>
          <ul className="space-y-3">
            {data.risks.map((risk, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-4 h-4 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-400">
                  {/* Warning icon */}
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                  </svg>
                </span>
                <span className="text-sm text-gray-300 font-sans">{risk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bull & Bear Scenario Comparison */}
      <BullBearCard bullCase={data.bullCase} bearCase={data.bearCase} />

      {/* Explainable AI Block: Reasoning & Projections */}
      <div className="p-6 bg-[#0B1329]/60 border border-gray-700/30 rounded-2xl backdrop-blur-md shadow-md space-y-6">
        <div className="border-b border-gray-800 pb-3">
          <h3 className="text-lg font-bold text-white tracking-wide">
            Explainable Inference & Sensitivity Analysis
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            DEDUCTIVE COGNITION ENGINE BACKING
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reasoning (Column span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
              Research Synthesis & Reasoning
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed font-sans whitespace-pre-line">
              {data.reasoning}
            </p>
          </div>

          {/* Evidence Used */}
          <div className="p-4 bg-slate-800/10 border border-gray-800/40 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
              Evidence Extracted
            </h4>
            <ul className="space-y-2">
              {data.evidenceUsed.map((evidence, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-400">
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <span className="text-xs text-gray-300 font-sans">{evidence}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sensitivity Analysis (What Could Change Recommendation) */}
        <div className="pt-4 border-t border-gray-800">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
            Recommendation Sensitivity & Trigger Catalysts
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed font-sans">
            {data.whatCouldChangeRecommendation}
          </p>
        </div>
      </div>

      {/* Interactive recommendation popup modal */}
      <RecommendationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        verdict={data.finalVerdict}
        companyName={data.companyName}
        details={data.recommendationDetails}
        strengths={data.swot?.strengths || []}
        risks={data.risks || []}
        whatCouldChangeRecommendation={data.whatCouldChangeRecommendation}
        investorRelations={data.researchResources?.investorRelations}
        officialWebsite={data.researchResources?.officialWebsite}
      />

      {/* Compliance Financial Disclaimer */}
      <footer className="p-5 border border-gray-800 bg-[#0B1329]/30 rounded-xl text-center text-[11px] text-gray-500 font-sans tracking-wide leading-relaxed relative overflow-hidden">
        <span className="font-bold text-gray-400 block mb-1">REGULATORY COMPLIANCE NOTICE</span>
        Disclaimer: InvestIQ is an AI-generated investment research platform. The analysis is based on historical and public data up to the AI's training cutoff and does not represent live market feeds. This does not constitute professional financial advice, equity broker solicitation, or investment underwriting.
      </footer>
      
    </div>
  );
}
