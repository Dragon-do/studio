'use server';

/**
 * @fileOverview Analyzes a hackathon idea from text or a PPT to provide feedback and suggestions.
 *
 * - analyzeHackathonIdea - A function that handles the analysis process from text or a file.
 * - AnalyzeHackathonIdeaInput - The input type for the analyzeHackathonIdea function.
 * - PptAnalysisOutput - The return type for the analysis functions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import mammoth from 'mammoth';

// This input schema can handle both raw text and a file passed as a data URI.
const AnalyzeHackathonIdeaInputSchema = z.object({
  ideaText: z
    .string()
    .optional()
    .describe('The text of the hackathon idea or a description of the PPT.'),
  fileDataUri: z.string().optional().describe("A PPTX file of the presentation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  hackathonTheme: z.string().optional().describe('The theme or rules of the hackathon.'),
});
export type AnalyzeHackathonIdeaInput = z.infer<
  typeof AnalyzeHackathonIdeaInputSchema
>;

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

export async function analyzeHackathonIdea(
  input: AnalyzeHackathonIdeaInput
): Promise<{ success: boolean; data?: PptAnalysisOutput, error?: string; }> {
  try {
    const result = await analyzeHackathonIdeaFlow(input);
    return { success: true, data: result };
  } catch (error: any) {
    console.error('Error in analyzeHackathonIdea flow:', error);
    return { success: false, error: error.message || 'An unexpected error occurred during analysis.' };
  }
}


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


const analyzeHackathonIdeaFlow = ai.defineFlow(
  {
    name: 'analyzeHackathonIdeaFlow',
    inputSchema: AnalyzeHackathonIdeaInputSchema,
    outputSchema: PptAnalysisOutputSchema,
  },
  async (input) => {
    let content = input.ideaText || '';

    if (input.fileDataUri) {
      try {
        const base64Data = input.fileDataUri.split(';base64,').pop();
        if (!base64Data) {
            throw new Error('Invalid Data URI format for PPTX file.');
        }
        const buffer = Buffer.from(base64Data, 'base64');
        const { value: textContent } = await mammoth.extractRawText({ buffer });
        content = textContent;
      } catch (error: any) {
         console.error('Error parsing PPTX file with mammoth:', error);
         throw new Error(`Failed to parse PPTX file. Please ensure it's a valid, unencrypted .pptx file. Error: ${error.message}`);
      }
    }
    
    if (!content || content.trim().length < 50) {
        throw new Error('Not enough content to analyze. Please provide a more detailed description or a valid presentation file.');
    }

    const {output} = await analysisPrompt({
      pptContent: content,
      hackathonTheme: input.hackathonTheme,
    });
    
    if (!output) {
      throw new Error('The AI model failed to produce an analysis. Please try again.');
    }
    return output;
  }
);
