import {genkit} from '@/ai/genkit';
import { defineNextjsHandler } from '@genkit-ai/next/server';

// Import all the flows that you want to expose via the API.
import '@/ai/flows/analyze-hackathon-idea';
import '@/ai/flows/improve-resume-with-ai';
import '@/ai/flows/scrape-hackathons';


export const {GET, POST} = defineNextjsHandler({
  ...genkit,
  plugins: [],
});
