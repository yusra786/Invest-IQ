/**
 * TypeScript interface representing the individual financial metrics
 * used to measure the financial health of the target company.
 */
export interface FinancialStrengthMetrics {
  profitability: number; // Score from 0 to 100
  growth: number;        // Score from 0 to 100
  valuation: number;     // Score from 0 to 100
  risk: number;          // Score from 0 to 100
}

/**
 * Competitor Comparison Interface
 * Represents peer metrics for comparison cards/tables.
 */
export interface CompetitorComparison {
  companyName: string;
  ticker: string;
  investmentScore: number;
  financialStrength: number;
  risk: number;
  recommendation: "Buy" | "Watch" | "Avoid";
  confidenceScore: number;
}

/**
 * SWOT Analysis Interface
 * Strengths, Weaknesses, Opportunities, Threats lists.
 */
export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

/**
 * Company Profile Interface
 * Standard corporate attributes displayed in the profile section.
 */
export interface CompanyProfile {
  sector: string;
  industry: string;
  headquarters: string;
  employees: number | string;
  founded: string | number;
  exchange: string;
  marketCap: string;
  ceo: string;
  domainName: string; // e.g. "apple.com" used for loading the logo
}

/**
 * AI Confidence Breakdown Interface
 * Segmented ratings representing why the AI has its confidence level.
 */
export interface ConfidenceBreakdown {
  financialStatements: number;   // 0-100
  historicalTrends: number;      // 0-100
  competitiveLandscape: number;  // 0-100
  industryOutlook: number;       // 0-100
  macroeconomicRisks: number;    // 0-100
}

/**
 * Recommendation Modal Details Interface
 * Detailed points that populate the interactive recommendation card popup.
 */
export interface RecommendationModalDetails {
  primaryDrivers: string[]; // 4 to 6 detailed bullet points summarizing the thesis
  outlookLongTerm: string;
  upsidePotential: string;
  catalysts: string[];
  riskLevel: "Low" | "Medium" | "High";
  investorProfile: string;
  suggestedHorizon: "Short-term" | "Medium-term" | "Long-term";
  disclaimer: string;
}

/**
 * Research Resources Interface
 * Links containing actual urls for deeper analyst inspection.
 */
export interface ResearchResources {
  officialWebsite: string;
  investorRelations: string;
  annualReport: string;
  yahooFinance: string;
  googleFinance: string;
  latestNews: string;
}

/**
 * TypeScript interface representing the structured JSON output
 * from the LangChain analysis pipeline.
 */
export interface InvestmentAnalysis {
  isValidCompany: boolean;
  companyName: string;
  ticker: string;
  companySnapshot: string;
  businessModel: string;
  financialStrength: FinancialStrengthMetrics;
  growthOpportunities: string[];
  risks: string[];
  bullCase: string;
  bearCase: string;
  investmentScore: number;
  confidenceScore: number;
  confidenceBreakdown: ConfidenceBreakdown;
  finalVerdict: "Buy" | "Watch" | "Avoid";
  reasoning: string;
  evidenceUsed: string[];
  whatCouldChangeRecommendation: string;
  companyProfile: CompanyProfile;
  swot: SwotAnalysis;
  competitors: CompetitorComparison[];
  recommendationDetails: RecommendationModalDetails;
  researchResources: ResearchResources;
  errorMessage?: string;
}
