"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";

import { useToast } from "@/hooks/use-toast";
import { formSchema } from "@/lib/schemas";
import type { AnalysisResults, LoadingStates } from "@/lib/types";
import { generateDealNotes } from "@/ai/flows/generate-deal-notes";
import { benchmarkAgainstPeers } from "@/ai/flows/benchmark-against-peers";
import { flagRiskIndicators } from "@/ai/flows/flag-risk-indicators";
import { summarizeGrowthPotential } from "@/ai/flows/summarize-growth-potential";

import { AnalysisForm } from "./analysis-form";
import { ResultsDisplay } from "./results-display";

const initialLoadingStates: LoadingStates = {
  isGenerating: false,
  dealNotesLoaded: false,
  benchmarkLoaded: false,
  risksLoaded: false,
  summaryLoaded: false,
};

export function InsightMineDashboard() {
  const [results, setResults] = useState<AnalysisResults>({});
  const [loadingStates, setLoadingStates] = useState<LoadingStates>(initialLoadingStates);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pitchDeck: "",
      callTranscript: "",
      founderUpdates: "",
      publicData: "",
      sector: "",
      location: "",
      weights: {
        team: 5,
        market: 5,
        product: 5,
        traction: 5,
      },
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoadingStates({ ...initialLoadingStates, isGenerating: true });
    setResults({});

    try {
      // 1. Generate Deal Notes
      const dealNotesOutput = await generateDealNotes({
        pitchDeck: values.pitchDeck,
        callTranscript: values.callTranscript,
        founderUpdates: values.founderUpdates || "N/A",
        publicData: values.publicData || "N/A",
      });
      setResults((prev) => ({ ...prev, dealNotes: dealNotesOutput }));
      setLoadingStates((prev) => ({ ...prev, dealNotesLoaded: true }));

      // 2. Benchmark Against Peers
      const benchmarkOutput = await benchmarkAgainstPeers({
        companyProfile: dealNotesOutput.dealNotes,
        sector: values.sector,
        location: values.location,
      });
      setResults((prev) => ({ ...prev, benchmark: benchmarkOutput }));
      setLoadingStates((prev) => ({ ...prev, benchmarkLoaded: true }));

      // 3. Flag Risk Indicators
      const sectorPeersData = `Financial Multiples: ${benchmarkOutput.financialMultiples}\nHiring Data: ${benchmarkOutput.hiringData}\nTraction Signals: ${benchmarkOutput.tractionSignals}\nOverall Assessment: ${benchmarkOutput.overallAssessment}`;
      const risksOutput = await flagRiskIndicators({
        dealNote: dealNotesOutput.dealNotes,
        sectorPeers: sectorPeersData,
      });
      setResults((prev) => ({ ...prev, risks: risksOutput }));
      setLoadingStates((prev) => ({ ...prev, risksLoaded: true }));

      // 4. Summarize Growth Potential
      const importantDataChecklist = Object.entries(values.weights)
        .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}/10`)
        .join(", ");
        
      const summaryOutput = await summarizeGrowthPotential({
        dealNotes: dealNotesOutput.dealNotes,
        sectorPeersBenchmark: sectorPeersData,
        riskAssessment: risksOutput.riskIndicators,
        importantDataChecklist,
      });
      setResults((prev) => ({ ...prev, summary: summaryOutput }));
      setLoadingStates((prev) => ({ ...prev, summaryLoaded: true }));

    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "An error occurred during the analysis. Please try again.",
      });
    } finally {
      setLoadingStates((prev) => ({ ...prev, isGenerating: false }));
    }
  };

  return (
    <div className="space-y-8">
      <AnalysisForm form={form} onSubmit={onSubmit} isLoading={loadingStates.isGenerating} />
      <ResultsDisplay results={results} loadingStates={loadingStates} />
    </div>
  );
}
