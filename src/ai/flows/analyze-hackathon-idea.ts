'use server';

/**
 * @fileOverview Analyzes a hackathon idea or PPT to provide feedback and suggestions.
 *
 * - analyzeHackathonIdea - A function that handles the analysis process.
 * - AnalyzeHackathonIdeaInput - The input type for the analyzeHackathonIdea function.
 * - AnalyzeHackathonIdeaOutput - The return type for the analyzeHackathonIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeHackathonIdeaInputSchema = z.object({
  ideaText: z
    .string()
    .describe('The text of the hackathon idea or a description of the PPT.'),
});
export type AnalyzeHackathonIdeaInput = z.infer<
  typeof AnalyzeHackathonIdeaInputSchema
>;

const AnalyzeHackathonIdeaOutputSchema = z.object({
  feasibility: z.string().describe('Analysis of the feasibility of the idea.'),
  improvements: z.string().describe('Suggestions for improvements.'),
  techStack: z
    .string()
    .describe('Recommended tech stack for the hackathon idea.'),
  features: z.string().describe('Suggestions for additional features.'),
  judgePerception: z
    .string()
    .describe('Prediction of how judges may perceive the idea.'),
  readinessScore: z
    .number()
    .describe('Readiness score for the hackathon idea (0-100).'),
});
export type AnalyzeHackathonIdeaOutput = z.infer<
  typeof AnalyzeHackathonIdeaOutputSchema
>;

export async function analyzeHackathonIdea(
  input: AnalyzeHackathonIdeaInput
): Promise<AnalyzeHackathonIdeaOutput> {
  return analyzeHackathonIdeaFlow(input);
}

const analyzeHackathonIdeaPrompt = ai.definePrompt({
  name: 'analyzeHackathonIdeaPrompt',
  input: {schema: AnalyzeHackathonIdeaInputSchema},
  output: {schema: AnalyzeHackathonIdeaOutputSchema},
  prompt: `You are an AI hackathon idea analyzer. Given a hackathon idea,
you will analyze its feasibility, suggest improvements, recommend a tech
stack, suggest features to add, predict what judges may think, and give a
readiness score (0-100).

Idea: {{{ideaText}}}`,
});

const analyzeHackathonIdeaFlow = ai.defineFlow(
  {
    name: 'analyzeHackathonIdeaFlow',
    inputSchema: AnalyzeHackathonIdeaInputSchema,
    outputSchema: AnalyzeHackathonIdeaOutputSchema,
  },
  async input => {
    const {output} = await analyzeHackathonIdeaPrompt(input);
    return output!;
  }
);
