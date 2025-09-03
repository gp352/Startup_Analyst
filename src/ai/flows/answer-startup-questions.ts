'use server';

/**
 * @fileOverview A flow that answers questions about a startup using a knowledge base in Agent Builder.
 *
 * - answerStartupQuestions - A function that handles the question-answering process.
 * - AnswerStartupQuestionsInput - The input type for the answerStartupQuestions function.
 * - AnswerStartupQuestionsOutput - The return type for the answerStartupQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

// You must create a Data Store in Google Cloud Agent Builder and provide its ID here.
// https://cloud.google.com/generative-ai-app-builder/docs/create-datastore-from-gcs
const AGENT_BUILDER_DATA_STORE_ID =
  process.env.AGENT_BUILDER_DATA_STORE_ID || 'your-data-store-id-here';

const AnswerStartupQuestionsInputSchema = z.object({
  question: z.string().describe('The user\'s question about the startup.'),
});
export type AnswerStartupQuestionsInput = z.infer<typeof AnswerStartupQuestionsInputSchema>;

const AnswerStartupQuestionsOutputSchema = z.object({
  answer: z
    .string()
    .describe('The AI-generated answer based on the Agent Builder knowledge base.'),
});
export type AnswerStartupQuestionsOutput = z.infer<typeof AnswerStartupQuestionsOutputSchema>;

export async function answerStartupQuestions(
  input: AnswerStartupQuestionsInput
): Promise<AnswerStartupQuestionsOutput> {
  return answerStartupQuestionsFlow(input);
}

const answerWithAgentBuilderTool = ai.defineTool(
  {
    name: 'answerWithAgentBuilderTool',
    description:
      'Answers questions about a startup by searching its dedicated knowledge base.',
    inputSchema: z.object({
      question: z.string(),
    }),
    outputSchema: z.object({
      answer: z.string(),
      citations: z.array(z.any()),
    }),
  },
  async ({ question }) => {
    // This demonstrates a direct call to a model with a data store as a tool.
    // In a real-world scenario, you might have a more complex flow around this.
    const llmResponse = await ai.generate({
      model: googleAI.model('gemini-2.5-flash'),
      tools: [googleAI.vertexAI({ dataStore: AGENT_BUILDER_DATA_STORE_ID })],
      prompt: `Answer the following question: ${question}`,
    });
    const toolResponse = llmResponse.toolRequest?.tool.response;
    if (!toolResponse) {
      return { answer: "I couldn't find an answer in the knowledge base.", citations: [] };
    }
    return {
      answer: toolResponse[0].answer,
      citations: toolResponse[0].citations,
    };
  }
);

const answerStartupQuestionsFlow = ai.defineFlow(
  {
    name: 'answerStartupQuestionsFlow',
    inputSchema: AnswerStartupQuestionsInputSchema,
    outputSchema: AnswerStartupQuestionsOutputSchema,
  },
  async ({ question }) => {
    const { output } = await ai.runTool(answerWithAgentBuilderTool, { question });

    return {
      answer: output.answer,
    };
  }
);
