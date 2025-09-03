'use server';

/**
 * @fileOverview A flow to benchmark startups against their peers.
 *
 * - benchmarkAgainstPeers - A function that handles the benchmarking process.
 * - BenchmarkAgainstPeersInput - The input type for the benchmarkAgainstPeers function.
 * - BenchmarkAgainstPeersOutput - The return type for the benchmarkAgainstPeers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BenchmarkAgainstPeersInputSchema = z.object({
  companyProfile: z.string().describe('A detailed profile of the startup, including its industry, business model, target market, and key metrics.'),
  sector: z.string().describe('The sector in which the startup operates.'),
  location: z.string().describe('The geographical location of the startup.'),
});
export type BenchmarkAgainstPeersInput = z.infer<typeof BenchmarkAgainstPeersInputSchema>;

const BenchmarkAgainstPeersOutputSchema = z.object({
  financialMultiples: z.string().describe('Key financial multiples for comparable companies.'),
  hiringData: z.string().describe('Hiring trends and data for similar startups.'),
  tractionSignals: z.string().describe('Traction signals indicating performance for comparable companies.'),
  overallAssessment: z.string().describe('An overall assessment of the startup’s performance compared to its peers.'),
});
export type BenchmarkAgainstPeersOutput = z.infer<typeof BenchmarkAgainstPeersOutputSchema>;

export async function benchmarkAgainstPeers(input: BenchmarkAgainstPeersInput): Promise<BenchmarkAgainstPeersOutput> {
  return benchmarkAgainstPeersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'benchmarkAgainstPeersPrompt',
  input: {schema: BenchmarkAgainstPeersInputSchema},
  output: {schema: BenchmarkAgainstPeersOutputSchema},
  prompt: `You are an expert analyst specializing in benchmarking startups.

  You have been given a company profile. Your task is to provide realistic, synthesized benchmarking data and an overall assessment of the startup's performance relative to its peers.

  Company Profile:
  {{{companyProfile}}}

  Sector: {{{sector}}}
  Location: {{{location}}}

  Generate the following benchmarking data and provide an overall assessment:
  - Key financial multiples for comparable companies.
  - Hiring trends and data for similar startups.
  - Traction signals indicating performance for comparable companies.
  - An overall assessment of the startup’s performance compared to its peers.
  `,
});


const benchmarkAgainstPeersFlow = ai.defineFlow(
  {
    name: 'benchmarkAgainstPeersFlow',
    inputSchema: BenchmarkAgainstPeersInputSchema,
    outputSchema: BenchmarkAgainstPeersOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
