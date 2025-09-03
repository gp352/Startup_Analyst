'use server';

/**
 * @fileOverview Generates structured deal notes for startup evaluation by synthesizing ingested documents and public data using GenAI.
 *
 * - generateDealNotes - A function that synthesizes startup data into structured deal notes.
 * - GenerateDealNotesInput - The input type for the generateDealNotes function.
 * - GenerateDealNotesOutput - The return type for the generateDealNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const extractTextFromImage = ai.defineTool(
  {
    name: 'extractTextFromImage',
    description: 'Extracts text from an image file.',
    inputSchema: z.object({
      imageDataUri: z
        .string()
        .describe(
          "The image to extract text from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
        ),
    }),
    outputSchema: z.string(),
  },
  async ({imageDataUri}) => {
    const {text} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash'),
      prompt: [
        {media: {url: imageDataUri}},
        {text: 'Extract all text from the document image.'},
      ],
    });
    return text;
  }
);

const GenerateDealNotesInputSchema = z.object({
  pitchDeck: z
    .string()
    .describe(
      "An image of a pitch deck slide, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  callTranscript: z.string().describe('The transcript of the founder call.'),
  founderUpdates: z.string().describe('Recent updates from the founder.'),
  publicData: z.string().describe('Publicly available data about the startup.'),
});
export type GenerateDealNotesInput = z.infer<typeof GenerateDealNotesInputSchema>;

const GenerateDealNotesOutputSchema = z.object({
  dealNotes: z.string().describe('Structured deal notes summarizing key aspects of the startup.'),
});
export type GenerateDealNotesOutput = z.infer<typeof GenerateDealNotesOutputSchema>;

export async function generateDealNotes(input: GenerateDealNotesInput): Promise<GenerateDealNotesOutput> {
  return generateDealNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDealNotesPrompt',
  tools: [extractTextFromImage],
  input: {schema: GenerateDealNotesInputSchema},
  output: {schema: GenerateDealNotesOutputSchema},
  prompt: `You are an experienced venture capital analyst. Your task is to synthesize the following information into a structured deal note.

Use the extractTextFromImage tool to get the text from the pitch deck image.

Pitch Deck Image: {{media url=pitchDeck}}
Call Transcript: {{{callTranscript}}}
Founder Updates: {{{founderUpdates}}}
Public Data: {{{publicData}}}

Structure the deal note as follows:

1.  Executive Summary: Briefly describe the startup and its mission.
2.  Problem: What problem is the startup solving?
3.  Solution: How does the startup solve the problem?
4.  Market: What is the target market and its size?
5.  Business Model: How does the startup generate revenue?
6.  Team: Who are the founders and what is their background?
7.  Traction: What key metrics demonstrate the startup's progress?
8.  Financials: Summarize the key financial information.
9.  Risks: What are the potential risks associated with investing in this startup?
10. Recommendation: Based on your analysis, provide an investment recommendation (Invest, Maybe, Do Not Invest) and justification.
`,
});

const generateDealNotesFlow = ai.defineFlow(
  {
    name: 'generateDealNotesFlow',
    inputSchema: GenerateDealNotesInputSchema,
    outputSchema: GenerateDealNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
