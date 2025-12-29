import { z } from 'zod';

// Define the structure for the scraped hackathon data
export const HackathonSchema = z.object({
  id: z.string().describe('Unique identifier, usually from the source URL.'),
  name: z.string().describe('The name of the hackathon.'),
  tagline: z.string().optional().describe('A short description or tagline.'),
  platform: z.string().describe('The platform it was scraped from (e.g., Devfolio).'),
  registrationLink: z.string().url().describe('The direct link to register.'),
  startDate: z.string().optional().describe('The start date of the event.'),
  endDate: z.string().optional().describe('The end date of the event.'),
  prize: z.string().optional().describe('Prize pool information.'),
  mode: z.enum(['Online', 'Offline', 'Hybrid']).describe('The mode of participation.'),
  country: z.string().optional().describe('The country where the hackathon is held.'),
  city: z.string().optional().describe('The city where the hackathon is held (if applicable).'),
  category: z.enum(['Global', 'India', 'Local']).describe('The categorized region of the hackathon.'),
  imageUrl: z.string().url().optional().describe('URL for the hackathon banner image.'),
});

export type Hackathon = z.infer<typeof HackathonSchema>;
