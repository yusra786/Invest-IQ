# InvestIQ - AI-Powered Equity Research & Financial Intelligence Platform

InvestIQ is a production-quality investment research platform that evaluates public equities and private enterprises. Built for showcasing **AI Engineering** and **Data Science** principles, the platform reflects Bloomberg, PitchBook, and Koyfin-style visual layouts. It operates on a structured LangChain.js backend pipeline to compile comprehensive, explainable equity research dossiers.

---

## 🚀 Key Features

* **High-Fidelity Financial Dashboard**: Premium terminal design featuring circular SVG gauges, sliding metrics progress bars, SWOT analysis matrices, and competitor comparison sheets.
* **LangChain LCEL Pipeline**: Backend analysis orchestrator using LangChain Expression Language (LCEL) to structure prompt mappings, model configurations, and JSON parsing.
* **Corporate Branding & Logo Integration**: Queries Clearbit's API to fetch logos dynamically based on parsed domain names, falling back to a custom text initials avatar.
* **Interactive Recommendations Modal**: Converts static recommendation badges into interactive triggers. Clicking BUY / WATCH / AVOID opens a custom modal featuring:
  - Custom Title: `Why Buy [Company]`, `Why Watch [Company]`, or `Why Avoid [Company]`.
  - 4–6 detailed thesis bullet points summarizing the investment rating.
  - Bulleted Key Catalysts and Main Risks.
  - Standard Suggested Horizon badge (`Short-term`, `Medium-term`, or `Long-term`).
  - "Official Investor Relations" action button that opens the company's IR page in a new tab (falls back to their main site).
* **Factual Compliance Guardrails**: Restricts the AI to generally known public information, prevents claims of live data feeds, and includes visible disclaimers.
* **LocalStorage Persistence**: Persists Bookmarks (Favorites) and the last 5 Search History inputs inside `localStorage`, rendering them as clickable chips under the search bar.
* **6-Stage Simulated Loader**: Sequence tracker that transitions through specific financial research phases (Connecting to databases, Reading statements, Evaluating business fundamentals, Assessing market sentiment, Building investment thesis, and Preparing final recommendation).
* **Frictionless PDF Exporter**: Custom print media CSS rules that hide web inputs and print a formatted, dual-column A4 report with clear pagination.

---

## 🏛️ Architecture & Data Flow

```
User Search Query (e.g., "AAPL")
  │
  ▼
[Next.js Client Controller] (app/page.tsx) 
  │ (POST /api/analyze)
  ▼
[API Route Handler] (app/api/analyze/route.ts) ──► (Skips static compile evaluation checks)
  │
  ▼
[LangChain LCEL Pipeline] (lib/langchain.ts) ──► (Instantiated dynamically at runtime)
  │
  ├─► [Prompt Template Engine] (lib/prompts.ts) (Extended to map SWOT, Peer Matrices, and profiles)
  │
  ├─► [ChatGoogleGenerativeAI Model] (Evaluates using gemini-2.5-flash with low temperature)
  │
  └─► [JsonOutputParser] (Parses and validates strict JSON contract schemas)
  │
  ▼
[Next.js Client Controller] (Sets state, caches in search history, binds favorites)
  │
  ├─► Rendering: [Dashboard Component] (Displaying SWOT, Comparisons, Profile, and Gauges)
  ├─► Interaction: [RecommendationModal Component] (Focus states, ESC closing, dynamic themes)
  └─► Print/Export: [ExportReport Utility] (Window printing with media print re-theming)
```

---

## 📂 Project Folder Structure

```text
ai-investment-agent/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts        # API Route coordinating dynamic execution and pipeline calls
│   ├── globals.css             # Styling rules including glassmorphism and @media print CSS overrides
│   ├── layout.tsx              # Root HTML wrapper and Geist Font loader
│   └── page.tsx                # Main controller directing history, favorites, and suggestions
├── components/
│   ├── SearchBar.tsx           # Search input field with focus glows and keyboard triggers
│   ├── LoadingScreen.tsx       # Simulated 6-stage progress tracker
│   ├── Dashboard.tsx           # Master results grid rendering SWOT, Peers, and Profile cards
│   ├── VerdictCard.tsx         # Favorite bookmark star toggles and Clearbit logo image loaders
│   ├── FinancialStrength.tsx   # Mount-animated sliding progress bars for profitability & growth
│   ├── BullBearCard.tsx        # Comparative grids for Bull and Bear market cases
│   ├── ScoreGauge.tsx          # Reusable circular SVG gauges with custom vector gradients
│   ├── RecommendationModal.tsx # Interactive overlay popup modal for Buy/Watch/Avoid catalysts
│   └── ExportReport.tsx        # Print trigger and metadata header layout
├── lib/
│   ├── langchain.ts            # Dynamic LangChain initialization and LCEL pipeline
│   └── prompts.ts              # Separated system constraints and structured prompt templates
└── types/
    └── index.ts                # TypeScript interfaces for SWOT, Peers, and modal properties
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
Ensure you have **Node.js (v18+)** installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Running the Development Server
```bash
npm run dev
```

---

## 🧠 Design Decisions & Technical Trade-offs

### 1. Logo Retrieval: Clearbit API vs. Scraping
* **Decision**: We use `https://logo.clearbit.com/{domainName}` in combination with corporate domain names returned by the LLM.
* **Trade-off**: Rather than utilizing slow, resource-heavy search engines to scrape image search results (which introduces security risks and delays), this approach loads brand logos instantly on the client side with a lightweight initials avatar fallback if the image fails to load.

### 2. State Caching: LocalStorage vs. SQL Databases
* **Decision**: We store Favorites and Search History in `localStorage`.
* **Trade-off**: For an application focused on front-end speed and AI orchestration, setting up a database server adds operational complexity. LocalStorage provides sub-millisecond persistence of bookmarks and query history across sessions with zero database setup overhead.

### 3. Deferring LLM Instantiation (Lazy Init)
* **Problem**: Next.js statically parses routes and page endpoints at build-time (`next build`). Top-level instantiation of class wrappers that check for API keys (like `@langchain/google-genai` constructors) will break the build because `.env` bindings are not exposed in compilation pipelines.
* **Solution**: We implemented **Lazy Initialization** (getter cache model) inside `lib/langchain.ts` and set the api route handler to `force-dynamic`. The chain compilation is deferred until runtime requests arrive, allowing Next.js to compile without any errors.

### 4. Print Sheets vs. PDF Generation Libraries
* **Decision**: We built a custom CSS print layout (`@media print`) and leveraged native browser print actions via `window.print()`.
* **Trade-off**: Heavy client-side PDF packages (like jsPDF or html2canvas) add massive bundle sizes and cause hydration errors in Next.js. Leveraging browser-level printing with a dedicated layout allowed us to transform a dark, glassmorphic UI into a clean, professional, black-and-white grid layout specifically customized for paper formatting.
