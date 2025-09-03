// Summarize growth potential and generate investor-ready recommendations, prioritizing a checklist of important data.

'use server';

/**
 * @fileOverview Summarizes growth potential and generates investor-ready recommendations.
 *
 * - summarizeGrowthPotential - A function that summarizes growth potential and generates investor-ready recommendations.
 * - SummarizeGrowthPotentialInput - The input type for the summarizeGrowthPotential function.
 * - SummarizeGrowthPotentialOutput - The return type for the summarizeGrowthPotential function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeGrowthPotentialInputSchema = z.object({
  dealNotes: z.string().describe('Structured deal notes synthesized from founder materials and public data.'),
  sectorPeersBenchmark: z.string().describe('Benchmark of the startup against sector peers including financial multiples, hiring data, and traction signals.'),
  riskAssessment: z.string().describe('Identified risk indicators such as inconsistent metrics, inflated market size, or unusual churn patterns.'),
  importantDataChecklist: z.string().describe('Checklist of important data points to prioritize in the investment recommendations.'),
});
export type SummarizeGrowthPotentialInput = z.infer<typeof SummarizeGrowthPotentialInputSchema>;

const SummarizeGrowthPotentialOutputSchema = z.object({
  growthPotentialSummary: z.string().describe('Concise summary of the startup growth potential.'),
  investorReadyRecommendations: z.string().describe('Investor-ready recommendations tailored to customizable weightages.'),
});
export type SummarizeGrowthPotentialOutput = z.infer<typeof SummarizeGrowthPotentialOutputSchema>;

export async function summarizeGrowthPotential(input: SummarizeGrowthPotentialInput): Promise<SummarizeGrowthPotentialOutput> {
  return summarizeGrowthPotentialFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeGrowthPotentialPrompt',
  input: {schema: SummarizeGrowthPotentialInputSchema},
  output: {schema: SummarizeGrowthPotentialOutputSchema},
  prompt: `You are an expert investment analyst summarizing the growth potential of a startup and generating investor-ready recommendations.

  Based on the following information, provide a concise summary of the startup's growth potential and generate investor-ready recommendations, prioritizing the checklist of important data.

  Deal Notes: {{{dealNotes}}}
  Sector Peers Benchmark: {{{sectorPeersBenchmark}}}
  Risk Assessment: {{{riskAssessment}}}
  Important Data Checklist: {{{importantDataChecklist}}}

  Growth Potential Summary:
  Investor-Ready Recommendations:`, 
});

const summarizeGrowthPotentialFlow = ai.defineFlow(
  {
    name: 'summarizeGrowthPotentialFlow',
    inputSchema: SummarizeGrowthPotentialInputSchema,
    outputSchema: SummarizeGrowthPotentialOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
