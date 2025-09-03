'use server';

/**
 * @fileOverview A flow to benchmark startups against their peers using GenAI.
 *
 * - benchmarkAgainstPeers - A function that handles the benchmarking process.
 * - BenchmarkAgainstPeersInput - The input type for the benchmarkAgainstPeers function.
 * - BenchmarkAgainstPeersOutput - The return type for the benchmarkAgainstPeers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BenchmarkAgainstPeersInputSchema = z.object({
  companyProfile: z
    .string()
    .describe('A detailed profile of the startup, including its industry, business model, target market, and key metrics.'),
  sector: z.string().describe('The sector in which the startup operates.'),
  location: z.string().describe('The geographical location of the startup.'),
});
export type BenchmarkAgainstPeersInput = z.infer<typeof BenchmarkAgainstPeersInputSchema>;

const BenchmarkAgainstPeersOutputSchema = z.object({
  financialMultiples: z
    .string()
    .describe('Key financial multiples for comparable companies in the same sector.'),
  hiringData: z
    .string()
    .describe('Hiring trends and data for similar startups, including employee growth rate and key hires.'),
  tractionSignals: z
    .string()
    .describe('Traction signals indicating the startup’s performance, such as customer acquisition cost and monthly recurring revenue.'),
  overallAssessment: z
    .string()
    .describe('An overall assessment of the startup’s performance compared to its peers.'),
});
export type BenchmarkAgainstPeersOutput = z.infer<typeof BenchmarkAgainstPeersOutputSchema>;

export async function benchmarkAgainstPeers(input: BenchmarkAgainstPeersInput): Promise<BenchmarkAgainstPeersOutput> {
  return benchmarkAgainstPeersFlow(input);
}

const benchmarkAgainstPeersPrompt = ai.definePrompt({
  name: 'benchmarkAgainstPeersPrompt',
  input: {schema: BenchmarkAgainstPeersInputSchema},
  output: {schema: BenchmarkAgainstPeersOutputSchema},
  prompt: `You are an expert analyst specializing in benchmarking startups against their peers.

  Given the following company profile, sector, and location, identify relevant financial multiples, hiring data, and traction signals to assess the startup's relative performance.

  Company Profile: {{{companyProfile}}}
  Sector: {{{sector}}}
  Location: {{{location}}}

  Provide a comprehensive benchmark analysis, including financial multiples, hiring data, traction signals, and an overall assessment of the startup's performance compared to its peers.

  Ensure the output is well-structured and easy to understand for investors.
`,
});

const benchmarkAgainstPeersFlow = ai.defineFlow(
  {
    name: 'benchmarkAgainstPeersFlow',
    inputSchema: BenchmarkAgainstPeersInputSchema,
    outputSchema: BenchmarkAgainstPeersOutputSchema,
  },
  async input => {
    const {output} = await benchmarkAgainstPeersPrompt(input);
    return output!;
  }
);
