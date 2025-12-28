'use server';

/**
 * @fileOverview Analyzes a hackathon idea from text or a PPT to provide feedback and suggestions.
 *
 * - analyzeHackathonIdea - A function that handles the analysis process from text.
 * - AnalyzeHackathonIdeaInput - The input type for the analyzeHackathonIdea function.
 * - analyzePpt - A function that handles analysis from a PPT file.
 * - AnalyzePptInput - The input type for the analyzePpt function.
 * - PptAnalysisOutput - The return type for the analysis functions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// NOTE: 'pptx-parser' was removed as it was causing installation issues.
// A suitable alternative needs to be found to enable PPTX parsing.
// For now, the 'analyzePpt' function will return a simulated error.
// import {parse} from 'pptx-parser';

// Schema for simple text-based analysis
const AnalyzeHackathonIdeaInputSchema = z.object({
  ideaText: z
    .string()
    .describe('The text of the hackathon idea or a description of the PPT.'),
  hackathonTheme: z.string().optional().describe('The theme or rules of the hackathon.'),
});
export type AnalyzeHackathonIdeaInput = z.infer<
  typeof AnalyzeHackathonIdeaInputSchema
>;

// Schema for PPT-based analysis (input is file path)
const AnalyzePptInputSchema = z.object({
  filePath: z.string().describe('The path to the PPTX file in storage.'),
  hackathonTheme: z.string().optional().describe('The theme or rules of the hackathon.'),
});
export type AnalyzePptInput = z.infer<typeof AnalyzePptInputSchema>;


// Unified output schema for both text and PPT analysis
const PptAnalysisOutputSchema = z.object({
  score: z.number().describe('Overall score for the hackathon idea (0-100).'),
  winProbabilityExplanation: z
    .string()
    .describe('Explanation of the probability of winning.'),
  strengths: z.string().describe('Identified strengths of the idea/presentation.'),
  weaknesses: z.string().describe('Identified weaknesses of the idea/presentation.'),
  redFlags: z.string().describe('Major red flags in the idea or presentation.'),
  missingSections: z
    .string()

    .describe('Important sections missing from the presentation.'),
  judgeFeedback: z.string().describe('Prediction of what judges will likely think.'),
  pptImprovements: z
    .string()
    .describe('Suggestions to improve the PPT presentation itself.'),
  ideaImprovements: z.string().describe('Suggestions to improve the core product idea.'),
  finalVerdict: z.string().describe('A final verdict, including a reality check.'),
});
export type PptAnalysisOutput = z.infer<
  typeof PptAnalysisOutputSchema
>;

const analysisPrompt = ai.definePrompt({
  name: 'hackathonPptAnalysisPrompt',
  input: {
    schema: z.object({
      pptContent: z.string(),
      hackathonTheme: z.string().optional(),
    }),
  },
  output: {schema: PptAnalysisOutputSchema},
  prompt: `You are an expert hackathon judge. Analyze the provided presentation content and provide a structured evaluation.

  Hackathon Theme/Rules: {{{hackathonTheme}}}
  Presentation Content:
  {{{pptContent}}}

  Your analysis must be brutally honest but fair, highlighting both potential and pitfalls. Evaluate the idea's novelty, feasibility, business value, and presentation quality.

  Provide the analysis in the following structured format:
  1.  **Overall Score (0-100):** A score based on its winning potential.
  2.  **Probability of Winning Explanation:** Justify the score.
  3.  **Strengths:** What's great about this idea?
  4.  **Weaknesses:** What's weak about this idea?
  5.  **Major Red Flags:** Critical issues that could cause it to fail.
  6.  **Missing Important Sections:** What key information is missing from the presentation?
  7.  **What Judges Will Likely Think:** Your unfiltered opinion as a judge.
  8.  **Suggestions to Improve PPT:** Actionable feedback on the presentation itself.
  9.  **Suggestions to Improve Idea:** Actionable feedback on the product idea.
  10. **Final Verdict:** A concluding statement.
  `,
});

/**
 * Flow for analyzing a simple text idea.
 */
export async function analyzeHackathonIdea(
  input: AnalyzeHackathonIdeaInput
): Promise<PptAnalysisOutput> {
  const {output} = await analysisPrompt({
    pptContent: input.ideaText,
    hackathonTheme: input.hackathonTheme,
  });
  return output!;
}


/**
 * Flow for analyzing an uploaded PPTX file.
 * This function simulates running on a backend (e.g., Firebase Cloud Function)
 * where it can access the file system. The 'filePath' would point to a
 * file downloaded from Firebase Storage.
 */
export async function analyzePpt(
  input: AnalyzePptInput
): Promise<PptAnalysisOutput> {
  // In a real production environment, you would first download the PPTX file
  // from Firebase Storage to a temporary location on the server running this flow.
  // The `input.filePath` would be the storage path, which you'd use with the
  // Firebase Admin SDK to get a readable stream or download it.
  
  // The 'pptx-parser' library was removed due to installation issues.
  // We are returning a simulated error message.
  try {
    // const textContent = await parse(input.filePath);
    const textContent = null; // Placeholder
    
    if (!textContent) {
      throw new Error('Could not extract text from the presentation file because no parser is configured.');
    }

    const {output} = await analysisPrompt({
      pptContent: textContent,
      hackathonTheme: input.hackathonTheme,
    });

    return output!;
  } catch (error) {
    console.error('Error parsing PPTX file:', error);
    // This error indicates the backend flow failed, likely because the file
    // wasn't found at the mock path or the parser itself failed.
    // In a real app, this error would be more specific.
     return {
      score: 0,
      winProbabilityExplanation: "Failed to parse the presentation file. The 'pptx-parser' library was removed due to installation errors. A different library for parsing .pptx files needs to be installed and configured on the backend.",
      strengths: "N/A",
      weaknesses: "N/A",
      redFlags: "File parsing failed on the backend. No PPTX parser is available.",
      missingSections: "N/A",
      judgeFeedback: "N/A",
      pptImprovements: "N/A",
      ideaImprovements: "N/A",
      finalVerdict: "Unable to analyze due to a file processing error on the server. Please ensure a valid .pptx parsing library is configured in the backend environment."
    };
  }
}
