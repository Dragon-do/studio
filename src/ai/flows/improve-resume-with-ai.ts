'use server';

/**
 * @fileOverview An AI agent that analyzes a resume and provides suggestions for improvement.
 *
 * - improveResumeWithAI - A function that handles the resume improvement process from text.
 * - analyzeResumeFile - A function that handles the resume improvement process from a file.
 * - ImproveResumeWithAIInput - The input type for the improveResumeWithAI function.
 * - ResumeAnalysisOutput - The return type for the analysis functions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import mammoth from 'mammoth';
import pdf from 'pdf-parse';
import { Readable } from 'stream';

const ImproveResumeWithAIInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be analyzed.'),
});
export type ImproveResumeWithAIInput = z.infer<typeof ImproveResumeWithAIInputSchema>;

// Schema for resume file analysis (input is file buffer and type)
const AnalyzeResumeFileInputSchema = z.object({
    fileBuffer: z.instanceof(Buffer).describe('The resume file as a Buffer.'),
    mimeType: z.string().describe('The MIME type of the file (e.g., application/pdf).'),
});
export type AnalyzeResumeFileInput = z.infer<typeof AnalyzeResumeFileInputSchema>;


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

export async function improveResumeWithAI(input: ImproveResumeWithAIInput): Promise<ResumeAnalysisOutput> {
  return improveResumeWithAIFlow(input);
}

/**
 * Analyzes a resume from a file buffer.
 * This is a SIMULATED flow. In a real environment, the buffer would come
 * from a file uploaded to a server, not directly from the client.
 */
export async function analyzeResumeFile(input: AnalyzeResumeFileInput): Promise<ResumeAnalysisOutput> {
    let resumeText = '';
    try {
        if (input.mimeType === 'application/pdf') {
            // pdf-parse expects a Buffer
            const data = await pdf(input.fileBuffer);
            resumeText = data.text;
        } else if (input.mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            // mammoth.js can work with a buffer
            const { value } = await mammoth.extractRawText({ buffer: input.fileBuffer });
            resumeText = value;
        } else {
            throw new Error(`Unsupported file type: ${input.mimeType}`);
        }

        if (!resumeText.trim()) {
            throw new Error('Could not extract any text from the document. It might be empty or scanned as an image.');
        }

        return improveResumeWithAIFlow({ resumeText });

    } catch (error: any) {
        console.error("Error parsing resume file:", error);
        // Create a user-friendly error response
        return {
            overallScore: 0,
            firstImpression: "File Parsing Failed",
            strengths: "N/A",
            weakSections: "The uploaded file could not be processed. This can happen if the file is corrupt, password-protected, or in an unsupported format. Please try again with a valid .pdf or .docx file.",
            cringeFillerLines: "N/A",
            missingImpactPoints: "N/A",
            atsCompatibility: "N/A",
            sectionFeedback: {
                summary: "N/A",
                skills: "N/A",
                projects: "N/A",
                experience: "N/A",
                education: "N/A",
            },
            rewriteExamples: "N/A",
            suggestedNextSteps: "N/A",
            finalVerdict: `File parsing failed with error: ${error.message || 'Unknown error'}.`
        };
    }
}


const improveResumeWithAIPrompt = ai.definePrompt({
  name: 'improveResumeWithAIPrompt',
  input: {schema: ImproveResumeWithAIInputSchema},
  output: {schema: ResumeAnalysisOutputSchema},
  prompt: `You are an expert resume reviewer for tech roles, known for your brutally honest but incredibly helpful "roasts." Analyze the provided resume text and provide a structured evaluation based on the requested format.

  Resume Text:
  {{{resumeText}}}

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
  async input => {
    const {output} = await improveResumeWithAIPrompt(input);
    return output!;
  }
);
