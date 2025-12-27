'use server';

/**
 * @fileOverview An AI agent that analyzes a resume and provides suggestions for improvement.
 *
 * - improveResumeWithAI - A function that handles the resume improvement process.
 * - ImproveResumeWithAIInput - The input type for the improveResumeWithAI function.
 * - ImproveResumeWithAIOutput - The return type for the improveResumeWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveResumeWithAIInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be analyzed.'),
});
export type ImproveResumeWithAIInput = z.infer<typeof ImproveResumeWithAIInputSchema>;

const ImproveResumeWithAIOutputSchema = z.object({
  weakPoints: z.string().describe('Identified weak points in the resume.'),
  cringeFillerRemoved: z.string().describe('The resume text with cringe and filler content removed.'),
  betterBulletPoints: z.string().describe('Suggestions for improved bullet points.'),
  proofBasedImprovements: z
    .string()
    .describe('Suggestions for improvements with proof or evidence.'),
  atsSafeImprovements: z
    .string()
    .describe('Suggestions for improvements to make the resume ATS safe.'),
  suggestedProjects: z
    .string()
    .describe('Suggestions for projects to build to strengthen the resume.'),
  overallFeedback: z.string().describe('Overall feedback and suggestions for the resume.'),
});
export type ImproveResumeWithAIOutput = z.infer<typeof ImproveResumeWithAIOutputSchema>;

export async function improveResumeWithAI(input: ImproveResumeWithAIInput): Promise<ImproveResumeWithAIOutput> {
  return improveResumeWithAIFlow(input);
}

const improveResumeWithAIPrompt = ai.definePrompt({
  name: 'improveResumeWithAIPrompt',
  input: {schema: ImproveResumeWithAIInputSchema},
  output: {schema: ImproveResumeWithAIOutputSchema},
  prompt: `You are an expert resume advisor. Analyze the provided resume text and provide feedback in structured sections.

  Resume Text: {{{resumeText}}}

  Specifically, address the following:

  1.  **Weak Points:** Identify and list the weak points of the resume.
  2.  **Cringe/Filler Removed:** Provide the resume text with cringe and filler content removed.
  3.  **Better Bullet Points:** Suggest improvements to the bullet points, making them more impactful.
  4.  **Proof-Based Improvements:** Suggest improvements that incorporate proof or evidence of skills and accomplishments.
  5.  **ATS Safe Improvements:** Suggest improvements to ensure the resume is Applicant Tracking System (ATS) safe.
  6.  **Suggested Projects:** Suggest projects the applicant could build to strengthen their resume, based on their skills and interests.
  7.  **Overall Feedback:** Provide an overall assessment of the resume, summarizing its strengths and weaknesses, and offering actionable advice.
  \n  Ensure the output is well-organized and easy to understand.
  \n  Output MUST be in the following JSON format:
  \n  {
    "weakPoints": "...",
    "cringeFillerRemoved": "...",
    "betterBulletPoints": "...",
    "proofBasedImprovements": "...",
    "atsSafeImprovements": "...",
    "suggestedProjects": "...",
    "overallFeedback": "..."
  }
  `,
});

const improveResumeWithAIFlow = ai.defineFlow(
  {
    name: 'improveResumeWithAIFlow',
    inputSchema: ImproveResumeWithAIInputSchema,
    outputSchema: ImproveResumeWithAIOutputSchema,
  },
  async input => {
    const {output} = await improveResumeWithAIPrompt(input);
    return output!;
  }
);
