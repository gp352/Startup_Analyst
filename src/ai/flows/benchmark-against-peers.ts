'use server';

/**
 * @fileOverview A flow to benchmark startups against their peers using real data from BigQuery.
 *
 * - benchmarkAgainstPeers - A function that handles the benchmarking process.
 * - BenchmarkAgainstPeersInput - The input type for the benchmarkAgainstPeers function.
 * - BenchmarkAgainstPeersOutput - The return type for the benchmarkAgainstPeers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getPeerData} from '@/services/bigquery';

const BenchmarkAgainstPeersInputSchema = z.object({
  companyProfile: z.string().describe('A detailed profile of the startup, including its industry, business model, target market, and key metrics.'),
  sector: z.string().describe('The sector in which the startup operates.'),
  location: z.string().describe('The geographical location of the startup.'),
});
export type BenchmarkAgainstPeersInput = z.infer<typeof BenchmarkAgainstPeersInputSchema>;

const BenchmarkAgainstPeersOutputSchema = z.object({
  financialMultiples: z.string().describe('Key financial multiples for comparable companies from BigQuery.'),
  hiringData: z.string().describe('Hiring trends and data for similar startups from BigQuery.'),
  tractionSignals: z.string().describe('Traction signals indicating performance for comparable companies from BigQuery.'),
  overallAssessment: z.string().describe('An overall assessment of the startup’s performance compared to its peers, based on the BigQuery data.'),
});
export type BenchmarkAgainstPeersOutput = z.infer<typeof BenchmarkAgainstPeersOutputSchema>;

export async function benchmarkAgainstPeers(input: BenchmarkAgainstPeersInput): Promise<BenchmarkAgainstPeersOutput> {
  return benchmarkAgainstPeersFlow(input);
}

const benchmarkAgainstPeersPrompt = ai.definePrompt({
  name: 'benchmarkAgainstPeersPrompt',
  input: {
    schema: z.object({
      companyProfile: BenchmarkAgainstPeersInputSchema.shape.companyProfile,
      peerData: z.object({
        financialMultiples: z.string(),
        hiringData: z.string(),
        tractionSignals: z.string(),
      }),
    }),
  },
  output: {
    schema: z.object({
      overallAssessment: BenchmarkAgainstPeersOutputSchema.shape.overallAssessment,
    }),
  },
  prompt: `You are an expert analyst specializing in benchmarking startups against their peers.

  You have been given a company profile and real-world benchmarking data for its peers from BigQuery. Your task is to provide a concise, overall assessment of the startup's performance relative to these benchmarks.

  Focus on whether the startup appears to be performing above, at, or below the market average based on the provided data.

  Company Profile:
  {{{companyProfile}}}

  Peer Benchmarking Data:
  - Financial Multiples: {{{peerData.financialMultiples}}}
  - Hiring Data: {{{peerData.hiringData}}}
  - Traction Signals: {{{peerData.tractionSignals}}}

  Provide your overall assessment below.
  `,
});

const benchmarkAgainstPeersFlow = ai.defineFlow(
  {
    name: 'benchmarkAgainstPeersFlow',
    inputSchema: BenchmarkAgainstPeersInputSchema,
    outputSchema: BenchmarkAgainstPeersOutputSchema,
  },
  async ({companyProfile, sector, location}) => {
    // 1. Fetch real-world peer data from BigQuery
    const peerData = await getPeerData(sector, location);

    // 2. Use the AI to generate an assessment based on the fetched data
    const {output} = await benchmarkAgainstPeersPrompt({
      companyProfile,
      peerData,
    });

    // 3. Combine the data and the AI's assessment into the final output
    return {
      ...peerData,
      overallAssessment: output!.overallAssessment,
    };
  }
);
