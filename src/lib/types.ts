import type { GenerateDealNotesOutput } from "@/ai/flows/generate-deal-notes";
import type { BenchmarkAgainstPeersOutput } from "@/ai/flows/benchmark-against-peers";
import type { FlagRiskIndicatorsOutput } from "@/ai/flows/flag-risk-indicators";
import type { SummarizeGrowthPotentialOutput } from "@/ai/flows/summarize-growth-potential";

export interface AnalysisResults {
  dealNotes?: GenerateDealNotesOutput;
  benchmark?: BenchmarkAgainstPeersOutput;
  risks?: FlagRiskIndicatorsOutput;
  summary?: SummarizeGrowthPotentialOutput;
}

export interface LoadingStates {
  isGenerating: boolean;
  dealNotesLoaded: boolean;
  benchmarkLoaded: boolean;
  risksLoaded: boolean;
  summaryLoaded: boolean;
}
