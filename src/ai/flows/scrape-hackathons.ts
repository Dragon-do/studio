'use server';
/**
 * @fileOverview A scraping flow to fetch hackathon data from various platforms.
 * This is designed to be run in a server environment (e.g., Firebase Cloud Function)
 * on a schedule to keep hackathon data up-to-date.
 *
 * - scrapeAndStoreHackathons - The main flow function.
 * - Hackathon - The data structure for a scraped hackathon.
 */

import { ai } from '@/ai/genkit';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { z } from 'genkit';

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

// This is the primary function to be called by a scheduled Firebase Function.
// It orchestrates scraping from different sources and is responsible for
// storing the data in Firestore.
// NOTE: This flow itself doesn't write to Firestore. The calling function
// (e.g., a Firebase Function) should handle the database interaction to
// check for duplicates and write the new data.
export async function scrapeAndStoreHackathons(): Promise<Hackathon[]> {
  console.log('Starting hackathon scraping process...');
  // In a production environment, you would call multiple scraping functions here.
  // e.g., const devfolio = await scrapeDevfolio();
  //       const devpost = await scrapeDevpost();
  //       return [...devfolio, ...devpost];
  const hackathons = await scrapeDevfolio();
  console.log(`Scraped ${hackathons.length} hackathons from Devfolio.`);
  return hackathons;
}

/**
 * Scrapes hackathon data from the Devfolio discover page.
 * This is a sample implementation and may need adjustments if Devfolio changes its HTML structure.
 */
async function scrapeDevfolio(): Promise<Hackathon[]> {
  const url = 'https://devfolio.co/hackathons';
  const scrapedHackathons: Hackathon[] = [];

  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    // This selector targets the main hackathon list container.
    // It's crucial and will break if Devfolio changes their frontend.
    const hackathonListContainer = $('.Discover-Page__Wrapper-sc-a77b73c7-0 > div:last-child > div');

    hackathonListContainer.children().each((i, el) => {
        const card = $(el);
        // This targets the link which contains the hackathon slug
        const linkElement = card.find('a');
        const href = linkElement.attr('href');

        if (href && href.startsWith('/hackathons/')) {
            const name = linkElement.find('h3').text().trim();
            const tagline = linkElement.find('p').first().text().trim();
            const registrationLink = `https://devfolio.co${href}`;
            const id = `devfolio-${href.split('/')[2]}`;
            const imageUrl = linkElement.find('img').attr('src');
            
            // Extract details from the card's text content
            const detailsText = linkElement.text();
            const isOnline = detailsText.includes('Online');
            const isOffline = detailsText.includes('In-person');
            const prizeMatch = detailsText.match(/\$[\d,]+/);
            
            const hackathon: Hackathon = {
                id,
                name,
                tagline,
                platform: 'Devfolio',
                registrationLink: registrationLink,
                mode: isOnline ? 'Online' : 'Offline',
                prize: prizeMatch ? prizeMatch[0] : 'Not specified',
                // Devfolio discover page doesn't always show dates or country easily.
                // A full implementation would visit the registrationLink to get more details.
                // For this example, we categorize based on what's available.
                category: 'Global', // Defaulting to Global; better logic needed for categorization
                country: 'Unknown',
                imageUrl: imageUrl,
            };

            // Basic categorization logic
            if (hackathon.mode === 'Offline') {
                // A real implementation would parse the location text to find city/country.
                // For now, we assume non-online might be India or Local based on common Devfolio events.
                hackathon.category = 'India'; 
            } else {
                hackathon.category = 'Global';
            }
            
            scrapedHackathons.push(hackathon);
        }
    });

    return scrapedHackathons;
  } catch (error) {
    console.error('Error scraping Devfolio:', error);
    // In a real scenario, you'd want more robust error handling, maybe alerting.
    return []; // Return empty array on error
  }
}
