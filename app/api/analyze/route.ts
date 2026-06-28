import { NextResponse } from "next/server";
import { runInvestmentAnalysis } from "@/lib/langchain";

export const dynamic = "force-dynamic";

/**
 * Next.js POST Route Handler
 * Receives the search query, triggers the LangChain research pipeline,
 * and responds with structured investment data or errors.
 */
export async function POST(req: Request) {
  try {
    // Parse input query from body
    const { company } = await req.json();

    // Input Validation
    if (!company || typeof company !== "string" || !company.trim()) {
      return NextResponse.json(
        { error: "A valid company name or stock ticker must be specified in the request body." },
        { status: 400 }
      );
    }

    // Execute the LangChain LCEL pipeline
    const result = await runInvestmentAnalysis(company);

    // Return the structured analysis payload
    return NextResponse.json({ result });
  } catch (error: any) {
    // Log exception details for administrative review
    console.error("Critical error in analyze API route:", error);

    // Graceful error response containing descriptive message and stack
    return NextResponse.json(
      {
        error: error.message || "An error occurred during company analysis.",
        stack: error.stack,
      },
      {
        status: 500,
      }
    );
  }
}