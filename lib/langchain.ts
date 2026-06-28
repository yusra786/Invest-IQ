import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";
import { SYSTEM_PROMPT, USER_PROMPT_TEMPLATE } from "./prompts";
import { InvestmentAnalysis } from "../types";

// Keep a local cached reference of the compiled LangChain LCEL chain
let cachedChain: any = null;

/**
 * Lazy initializer for the LangChain pipeline.
 * Defers ChatGoogleGenerativeAI and LCEL creation to runtime request execution.
 * Prevents Next.js compile-time evaluation errors when API keys are absent in build environments.
 */
function getChain() {
  if (!cachedChain) {
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    
    if (!apiKey) {
      throw new Error("Google GenerativeAI API key is missing. Please verify GEMINI_API_KEY or GOOGLE_API_KEY is configured in your environment.");
    }

    // Set the environment variable for internal client libraries as a fallback
    process.env.GOOGLE_API_KEY = apiKey;

    // Instantiate ChatGoogleGenerativeAI
    const model = new ChatGoogleGenerativeAI({
      apiKey: apiKey,
      model: "gemini-2.5-flash",
      temperature: 0.1, // Low temperature for high factual consistency
      maxOutputTokens: 8192,
    });

    // Assemble prompt templates
    const prompt = ChatPromptTemplate.fromMessages([
      ["system", SYSTEM_PROMPT],
      ["human", USER_PROMPT_TEMPLATE],
    ]);

    // Initialize JSON Output Parser
    const parser = new JsonOutputParser<InvestmentAnalysis>();

    // Pipe components using LCEL and cache the chain reference
    cachedChain = prompt.pipe(model).pipe(parser);
  }
  
  return cachedChain;
}

/**
 * Execute the investment research analysis chain.
 * 
 * @param company The company name or ticker symbol to analyze.
 * @returns Structured analysis conforming to the InvestmentAnalysis schema.
 */
export async function runInvestmentAnalysis(company: string): Promise<InvestmentAnalysis> {
  if (!company || !company.trim()) {
    throw new Error("A valid company name or stock ticker must be provided.");
  }
  
  // Retrieve the initialized chain at runtime
  const chain = getChain();
  
  // Invoke the pipeline using LCEL execution flow
  return await chain.invoke({ company: company.trim() });
}
