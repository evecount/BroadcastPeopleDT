'use server';
/**
 * @fileOverview A flow for crawling filmmaker data from a given website.
 *
 * - crawlFilmmakerData - A function that handles crawling and extracting filmmaker data.
 * - CrawlFilmmakerDataInput - The input type for the crawlFilmmakerData function.
 * - CrawlFilmmakerDataOutput - The return type for the crawlFilmmakerData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Based on the existing Filmmaker type in src/lib/types.ts
const FilmmakerSchema = z.object({
  name: z.string().describe('The name of the filmmaker or production house.'),
  bio: z.string().describe('A biography or description of the filmmaker.'),
  location: z.string().describe('The location of the filmmaker, preferably City, Country.'),
});
export type Filmmaker = z.infer<typeof FilmmakerSchema>;


const CrawlFilmmakerDataInputSchema = z.object({
  url: z.string().url().describe('The URL of the website to crawl for filmmaker data.'),
});
export type CrawlFilmmakerDataInput = z.infer<typeof CrawlFilmmakerDataInputSchema>;

const CrawlFilmmakerDataOutputSchema = z.object({
  filmmakers: z.array(FilmmakerSchema),
});
export type CrawlFilmmakerDataOutput = z.infer<typeof CrawlFilmmakerDataOutputSchema>;


const fetchWebsiteContent = ai.defineTool(
    {
      name: 'fetchWebsiteContent',
      description: 'Fetches the text content of a given website URL. Use this to get information from a webpage to process.',
      inputSchema: z.object({ url: z.string().url() }),
      outputSchema: z.string(),
    },
    async ({url}) => {
      // In a real implementation, you would fetch the content of the URL.
      // For now, we will return richer placeholder content.
      console.log(`Crawling ${url}... (placeholder)`);
      return `
        <html>
          <body>
            <h1>Singapore Film Directory</h1>
            <div>
              <h2>Filmmaker: Tan Ah Loke</h2>
              <p>Tan Ah Loke is a director from Singapore, known for his poignant dramas.</p>
              <p>Location: Singapore</p>
            </div>
            <div>
              <h2>Production House: Merlion Pictures</h2>
              <p>Merlion Pictures is an indie production house focusing on local stories.</p>
              <p>Location: Singapore</p>
            </div>
             <div>
              <h2>Filmmaker: Jack Neo</h2>
              <p>Jack Neo is a prolific Singaporean filmmaker, actor, and comedian. He is known for his commercially successful films that often touch upon social issues in Singapore with a comedic touch, such as 'I Not Stupid' and the 'Ah Boys to Men' series.</p>
              <p>Location: Singapore</p>
            </div>
            <div>
              <h2>Director: Glen Goei</h2>
              <p>Glen Goei is an acclaimed Singaporean filmmaker and theatre director. His film 'Forever Fever' (1998) was a local and international success, and was the first Singaporean film to be picked up by Miramax. He continues to be a prominent figure in the arts.</p>
              <p>Location: Singapore</p>
            </div>
            <div>
              <h2>Filmmaker: Kirsten Tan</h2>
              <p>Kirsten Tan is a New York-based Singaporean writer and director. Her debut feature film, 'Pop Aye' (2017), won the Special Jury Prize at the Sundance Film Festival, showcasing her unique and whimsical storytelling style.</p>
              <p>Location: New York, USA</p>
            </div>
             <div>
              <h2>Filmmaker: Anthony Chen</h2>
              <p>Anthony Chen is a Singaporean film director, screenwriter and producer. He is the first Singaporean to be awarded the Caméra d'Or in the Cannes Film Festival for his debut feature film 'Ilo Ilo' (2013). His films often explore family dynamics and Singaporean identity.</p>
              <p>Location: Singapore</p>
            </div>
          </body>
        </html>
      `;
    }
  );


const prompt = ai.definePrompt({
  name: 'crawlFilmmakerDataPrompt',
  input: {schema: z.object({textContent: z.string()})},
  output: {schema: CrawlFilmmakerDataOutputSchema},
  tools: [fetchWebsiteContent],
  prompt: `You are a data extraction expert. Your task is to analyze the provided website content and extract information about filmmakers and production houses.

  The country of focus is Singapore. Only extract filmmakers based there. If a filmmaker's location is explicitly stated as being outside of Singapore (e.g., "New York, USA", "London, UK"), you must exclude them from the results. If no filmmakers are found, return an empty array.

  Focus on identifying their name, a brief biography or description, and their location.

  Content to analyze:
  {{{textContent}}}
  `,
});

const crawlFilmmakerDataFlow = ai.defineFlow(
  {
    name: 'crawlFilmmakerDataFlow',
    inputSchema: CrawlFilmmakerDataInputSchema,
    outputSchema: CrawlFilmmakerDataOutputSchema,
  },
  async (input) => {
    const textContent = await fetchWebsiteContent(input);
    const {output} = await prompt({textContent});
    if (!output) {
      // Handle cases where the model doesn't return valid JSON
      return { filmmakers: [] };
    }
    return output;
  }
);


export async function crawlFilmmakerData(input: CrawlFilmmakerDataInput): Promise<CrawlFilmmakerDataOutput> {
  return crawlFilmmakerDataFlow(input);
}
