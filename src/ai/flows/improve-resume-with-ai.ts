'use server';

/**
 * @fileOverview An AI agent that analyzes a resume and provides suggestions for improvement.
 *
 * - improveResumeWithAI - A function that handles the resume improvement process from text or a file.
 * - ImproveResumeWithAIInput - The input type for the improveResumeWithAI function.
 * - ResumeAnalysisOutput - The return type for the analysis functions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import mammoth from 'mammoth';
import pdf from 'pdf-parse';

// Unified input schema that accepts either text or a file as a data URI.
const ImproveResumeWithAIInputSchema = z.object({
  resumeText: z.string().optional().describe('The text content of the resume to be analyzed.'),
  fileDataUri: z.string().optional().describe("A resume file (PDF, DOCX), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type ImproveResumeWithAIInput = z.infer<typeof ImproveResumeWithAIInputSchema>;


const ResumeAnalysisOutputSchema = z.object({
    overallScore: z.number().describe('A score from 0-100 evaluating the resume\'s overall quality and impact.'),
    firstImpression: z.string().describe('A recruiter\'s first impression in 1-2 sentences.'),
    strengths: z.string().describe('List of key strengths of the resume.'),
    weakSections: z.string().describe('Sections that need significant improvement.'),
    cringeFillerLines: z.string().describe('Examples of buzzwords, clichés, or filler phrases to remove.'),
    missingImpactPoints: z.string().describe('Areas where the resume lacks measurable results or impact.'),
    atsCompatibility: z.string().describe('Analysis of ATS (Applicant Tracking System) friendliness.'),
    sectionFeedback: z.object({
        summary: z.string().describe('Feedback on the summary/objective section.'),
        skills: z.string().describe('Feedback on the skills section.'),
        projects: z.string().describe('Feedback on the projects section.'),
        experience: z.string().describe('Feedback on the work experience section.'),
        education: z.string().describe('Feedback on the education section.'),
    }).describe('Detailed section-by-section feedback.'),
    rewriteExamples: z.string().describe('Specific examples of how to rewrite weak bullet points to be more impactful.'),
    suggestedNextSteps: z.string().describe('Actionable advice on what projects to build or skills to learn next.'),
    finalVerdict: z.string().describe('A final, brutally honest verdict on the resume.'),
});

export type ResumeAnalysisOutput = z.infer<typeof ResumeAnalysisOutputSchema>;

export async function improveResumeWithAI(input: ImproveResumeWithAIInput): Promise<{ success: boolean; data?: ResumeAnalysisOutput, error?: string; }> {
    try {
        const result = await improveResumeWithAIFlow(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in improveResumeWithAI flow:', error);
        return { success: false, error: error.message || 'An unexpected error occurred during analysis.' };
    }
}


const improveResumeWithAIPrompt = ai.definePrompt({
  name: 'improveResumeWithAIPrompt',
  input: {schema: z.object({ resumeContent: z.string() })},
  output: {schema: ResumeAnalysisOutputSchema},
  prompt: `You are an expert resume reviewer for tech roles, known for your brutally honest but incredibly helpful "roasts." Analyze the provided resume text and provide a structured evaluation based on the requested format.

  Resume Text:
  {{{resumeContent}}}

  Your analysis must be direct, professional, and actionable. Do not sugarcoat, but ensure every piece of criticism is constructive. Evaluate the resume's effectiveness for getting past both automated screeners (ATS) and human recruiters.

  Provide the analysis in the specified JSON format.
  `,
});

const improveResumeWithAIFlow = ai.defineFlow(
  {
    name: 'improveResumeWithAIFlow',
    inputSchema: ImproveResumeWithAIInputSchema,
    outputSchema: ResumeAnalysisOutputSchema,
  },
  async (input) => {
    let resumeContent = input.resumeText || '';

    if (input.fileDataUri) {
        try {
            const [metadata, base64Data] = input.fileDataUri.split(';base64,');
            if (!metadata || !base64Data) {
                throw new Error('Invalid Data URI format.');
            }
            const mimeType = metadata.split(':')[1];
            const buffer = Buffer.from(base64Data, 'base64');
            
            if (mimeType === 'application/pdf') {
                const data = await pdf(buffer);
                resumeContent = data.text;
            } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || mimeType === 'application/msword') {
                const { value } = await mammoth.extractRawText({ buffer });
                resumeContent = value;
            } else {
                throw new Error(`Unsupported file type: ${mimeType}. Please upload a PDF or DOCX file.`);
            }

        } catch (error: any) {
            console.error("Error parsing resume file:", error);
            throw new Error(`Failed to process the uploaded file. It may be corrupt or in an unsupported format. Error: ${error.message}`);
        }
    }
    
    if (!resumeContent || resumeContent.trim().length < 100) {
        throw new Error('Not enough text to analyze. Please provide a complete resume.');
    }

    const {output} = await improveResumeWithAIPrompt({ resumeContent });
    
    if (!output) {
      throw new Error('The AI model failed to produce an analysis. Please try again.');
    }
    return output;
  }
);
