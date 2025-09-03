'use server';

/**
 * @fileOverview A flow to flag potential risk indicators for a startup.
 *
 * - flagRiskIndicators - A function that flags risk indicators for a startup.
 * - FlagRiskIndicatorsInput - The input type for the flagRiskIndicators function.
 * - FlagRiskIndicatorsOutput - The return type for the flagRiskIndicators function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlagRiskIndicatorsInputSchema = z.object({
  dealNote: z
    .string()
    .describe('The structured deal note of the startup being evaluated.'),
  sectorPeers: z
    .string()
    .describe(
      'The sector peers of the startup, including financial multiples, hiring data, and traction signals.'
    ),
});
export type FlagRiskIndicatorsInput = z.infer<typeof FlagRiskIndicatorsInputSchema>;

const FlagRiskIndicatorsOutputSchema = z.object({
  riskIndicators: z
    .string()
    .describe(
      'A list of potential risk indicators, such as inconsistent metrics, inflated market size, or unusual churn patterns.'
    ),
});
export type FlagRiskIndicatorsOutput = z.infer<typeof FlagRiskIndicatorsOutputSchema>;

export async function flagRiskIndicators(
  input: FlagRiskIndicatorsInput
): Promise<FlagRiskIndicatorsOutput> {
  return flagRiskIndicatorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flagRiskIndicatorsPrompt',
  input: {schema: FlagRiskIndicatorsInputSchema},
  output: {schema: FlagRiskIndicatorsOutputSchema},
  prompt: `You are an experienced venture capital analyst.

  Your goal is to identify potential risk indicators for a startup based on the provided deal note and sector peers data.

  Deal Note: {{{dealNote}}}

  Sector Peers Data: {{{sectorPeers}}}

  Identify potential risk indicators like inconsistent metrics, inflated market size, or unusual churn patterns. Be concise and specific.
  Set the riskIndicators field with a list of the identified risks. If there are no risks, state that explicitly.
  `,
});

const flagRiskIndicatorsFlow = ai.defineFlow(
  {
    name: 'flagRiskIndicatorsFlow',
    inputSchema: FlagRiskIndicatorsInputSchema,
    outputSchema: FlagRiskIndicatorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
