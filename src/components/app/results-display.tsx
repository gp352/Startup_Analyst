"use client";

import { BarChartBig, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { AnalysisResults, LoadingStates } from "@/lib/types";

interface ResultsDisplayProps {
  results: AnalysisResults;
  loadingStates: LoadingStates;
}

const ResultCard = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <Card>
    <CardHeader>
      <CardTitle className="font-headline text-xl flex items-center gap-2">
        {icon}
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-headline">
      {children}
    </CardContent>
  </Card>
);

const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-8 w-1/2" />
    <Skeleton className="h-6 w-full" />
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-6 w-5/6" />
  </div>
);

const DealNotesDisplay = ({ dealNotes }: { dealNotes: string }) => {
  const sections = dealNotes.split(/(?=\d\.\s+)/);
  
  if (sections.length <= 1) {
    return <p>{dealNotes}</p>;
  }

  return (
    <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
      {sections.map((section, index) => {
        const match = section.match(/(\d\.\s+)(.*?):(.*)/s);
        if (!match) return null;

        const [, , title, content] = match;
        return (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="font-semibold text-base">{title.trim()}</AccordionTrigger>
            <AccordionContent className="whitespace-pre-wrap">{content.trim()}</AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};


export function ResultsDisplay({ results, loadingStates }: ResultsDisplayProps) {
  if (!loadingStates.isGenerating && Object.keys(results).length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-headline font-bold text-center">Analysis Results</h2>

      {/* Deal Notes */}
      <ResultCard title="Generated Deal Notes" icon={<Sparkles className="text-primary" />}>
        {loadingStates.isGenerating && !loadingStates.dealNotesLoaded ? (
          <LoadingSkeleton />
        ) : results.dealNotes ? (
          <DealNotesDisplay dealNotes={results.dealNotes.dealNotes} />
        ) : null}
      </ResultCard>

      {/* Peer Benchmarking */}
      <ResultCard title="Peer Benchmarking" icon={<BarChartBig className="text-primary" />}>
        {loadingStates.isGenerating && !loadingStates.benchmarkLoaded ? (
          <LoadingSkeleton />
        ) : results.benchmark ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Financial Multiples</h3>
              <p className="text-muted-foreground">{results.benchmark.financialMultiples}</p>
            </div>
            <div>
              <h3 className="font-semibold">Hiring Data</h3>
              <p className="text-muted-foreground">{results.benchmark.hiringData}</p>
            </div>
            <div>
              <h3 className="font-semibold">Traction Signals</h3>
              <p className="text-muted-foreground">{results.benchmark.tractionSignals}</p>
            </div>
            <div>
              <h3 className="font-semibold">Overall Assessment</h3>
              <p className="text-muted-foreground">{results.benchmark.overallAssessment}</p>
            </div>
          </div>
        ) : null}
      </ResultCard>

      {/* Risk Assessment */}
      <ResultCard title="Risk Assessment" icon={<ShieldAlert className="text-primary" />}>
        {loadingStates.isGenerating && !loadingStates.risksLoaded ? (
          <LoadingSkeleton />
        ) : results.risks ? (
          <div className="space-y-2">
            {results.risks.riskIndicators.split('\n').map((risk, index) => risk.trim() && risk.trim() !== '-' ? <Badge key={index} variant="destructive" className="mr-2 mb-2">{risk.replace('-', '').trim()}</Badge> : null)}
            {results.risks.riskIndicators.toLowerCase().includes('no risk') && <p className="text-muted-foreground">{results.risks.riskIndicators}</p>}
          </div>
        ) : null}
      </ResultCard>

      {/* Growth Potential */}
      <ResultCard title="Growth Potential & Recommendation" icon={<TrendingUp className="text-primary" />}>
        {loadingStates.isGenerating && !loadingStates.summaryLoaded ? (
          <LoadingSkeleton />
        ) : results.summary ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Growth Potential Summary</h3>
              <p className="text-muted-foreground">{results.summary.growthPotentialSummary}</p>
            </div>
            <div>
              <h3 className="font-semibold">Investor-Ready Recommendations</h3>
              <p className="text-muted-foreground">{results.summary.investorReadyRecommendations}</p>
            </div>
          </div>
        ) : null}
      </ResultCard>
    </div>
  );
}
