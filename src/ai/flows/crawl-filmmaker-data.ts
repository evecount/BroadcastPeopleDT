'use server';
/**
 * @fileOverview A flow for crawling filmmaker data from a given website.
 *
 * @internal
 * @description
 * This file contains the core logic for one of the platform's key "secret sauce" features:
 * the automated discovery and ingestion of filmmaker data from external websites. This process
 * is foundational to building our unique and valuable dataset, which can be conceptualized
 * as the training data for a future machine learning model.
 *
 * ---
 *
 * ### The Formula for Creating a Proprietary ML Dataset
 *
 * The process we are following is a repeatable blueprint for creating valuable, proprietary machine
 * learning datasets from the ground up. It's a powerful strategy that turns a user-facing
 * application into a data-generating engine.
 *
 * 1.  **Identify a Domain with Scattered, Unstructured Data:**
 *     The first step is to find a niche where valuable information is fragmented across many sources
 *     and lacks a central, structured hub. For us, this is the world of independent filmmakers, whose
 *     portfolios, contact details, and project histories are spread across personal sites, festival
 *     programs, and social media.
 *
 * 2.  **Create a "Honeypot" Application:**
 *     Build a compelling application that provides immediate, tangible value to a specific user group.
 *     This application serves as the "honeypot," attracting users and giving them a powerful incentive
 *     to provide their data. Our app, Broadcast People, provides a beautiful directory for discovery,
 *     which incentivizes filmmakers to submit their work to be featured.
 *
 * 3.  **Define Your "Golden Record" through Schemas:**
 *     Before collecting data, rigorously define what an ideal, structured data point looks like using
 *     schemas (e.g., our Zod schemas for Filmmaker, Film, RFP). This "Golden Record" becomes the
 *     canonical structure for every entry in the dataset.
 *
 * 4.  **Implement Multiple Data Ingestion Channels:**
 *     Create various pathways for data to enter the system, all of which must conform to the "Golden
 *     Record" schema before being saved.
 *     -   **a) User-Driven Submissions (The Primary Engine):** The highest-quality data comes directly
 *         from users. Our submission forms (Film, RFP, Screening) are the primary engine of our data
 *         strategy, providing self-reported, accurate information.
 *     -   **b) AI-Powered Ingestion (The Catalyst):** To kickstart the process and fill gaps, use AI
 *         agents. This `crawlFilmmakerData` flow is our automated catalyst. It takes unstructured
 *         data (from a URL) and uses an LLM to transform it into our predefined structured schema,
 *         building the foundational dataset before network effects take over.
 *
 * 5.  **Build a Structured, Grounded Database:**
 *     All data, regardless of its source, is cleaned, structured according to the schemas, and saved
 *     to a central database (Firestore). This database *is* the machine learning dataset—a structured,
 *     relational asset where every data point is grounded in a real-world submission or a verified source.
 *
 * By following this model, the application and the dataset grow together, creating a powerful,
 * defensible moat. The platform becomes more valuable with every submission, and the dataset becomes an
 * unparalleled source of truth for the niche, ready to power future AI recommendation engines.
 *
 * ---
 *
 * ### Crawl Mechanism
 *
 * 1.  **URL Input**: The process begins when a user submits a URL through the `DiscoverFilmmakers` component.
 * 2.  **Content Fetching**: The `fetchWebsiteContent` tool is invoked. Although it currently uses placeholder
 *     content for development, in a production environment, this tool would perform a full web scrape
 *     of the provided URL to retrieve its HTML content.
 * 3.  **AI-Powered Extraction**: The retrieved content is then passed to the `crawlFilmmakerDataPrompt`.
 *     This prompt instructs a powerful language model (LLM) to act as a data extraction expert.
 *     The LLM analyzes the content, identifies entities that match the `FilmmakerSchema` (name, bio, location),
 *     and formats them into a structured JSON object.
 * 4.  **Regional Focus & Filtering**: A crucial instruction in the prompt is to filter for filmmakers
 *     based in the Asia-Pacific (APAC) region, ignoring those explicitly located elsewhere. This
 *     enriches our dataset with a specific, valuable focus.
 * 5.  **Database Persistence**: The extracted and structured filmmaker data is then passed to the
 *     `addFilmmakers` function from our Firestore service. This function checks for duplicates
 *     to avoid redundant entries and then saves the new filmmakers to the `filmmakers` collection
 *     in Firestore, creating a persistent and growing directory.
 *
 * ### Strategic Importance
 * - **Bootstrapping the Dataset**: This crawling mechanism is the primary catalyst for establishing
 *   the initial, foundational dataset of our platform. While user submissions are the long-term
 *   growth engine, crawling allows us to build a comprehensive directory from day one.
 * - **Foundation for Machine Learning**: Each successful crawl and data entry enriches a structured
 *   database that is far more valuable than the individual data points. This curated dataset
 *   is the "learning model" you mentioned—it's the basis for future AI-driven features like
 *   intelligent talent-to-project matching, collaboration recommendations, and industry trend analysis.
 *
 * This entire process is designed to be semi-automated and "agentic," turning unstructured web
 * content into a highly structured, valuable asset that powers the core of the Broadcast People platform.
 *
 * ---
 *
 * @authors
 * - Gwendalynn Lim Wan Ting (Elara)
 * - Gemini, AI Collaborator
 *
 * ---
 *
 * @public
 * @interface
 * - crawlFilmmakerData - A function that handles crawling and extracting filmmaker data.
 * - CrawlFilmmakerDataInput - The input type for the crawlFilmmakerData function.
 * - CrawlFilmmakerDataOutput - The return type for the crawlFilmmakerData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { addFilmmakers } from '@/lib/firebase/firestore';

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
            <h1>APAC Film Directory</h1>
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
              <h2>Director: Bong Joon-ho</h2>
              <p>Bong Joon-ho is a South Korean film director, producer and screenwriter. He rose to international prominence for his film Parasite (2019), which won the Academy Awards for Best Picture, Best Director, and Best Original Screenplay.</p>
              <p>Location: Seoul, South Korea</p>
            </div>
            <div>
              <h2>Filmmaker: Hayao Miyazaki</h2>
              <p>Hayao Miyazaki is a Japanese animated film director, producer, screenwriter, animator, author, and manga artist. A co-founder of Studio Ghibli, he has attained international acclaim as a masterful storyteller and as a maker of animated feature films.</p>
              <p>Location: Tokyo, Japan</p>
            </div>
            <div>
                <h2>Director: Zhang Yimou</h2>
                <p>Zhang Yimou is a Chinese film director, producer, writer and actor, and former cinematographer. He is part of the Fifth Generation of Chinese filmmakers, and has made a name for himself with films like 'Hero' and 'House of Flying Daggers'.</p>
                <p>Location: Beijing, China</p>
            </div>
            <div>
                <h2>Filmmaker: Satyajit Ray</h2>
                <p>Satyajit Ray was an Indian filmmaker, screenwriter, documentary filmmaker, author, essayist, lyricist, magazine editor, illustrator, calligrapher, and music composer. He is celebrated for works such as 'The Apu Trilogy'.</p>
                <p>Location: Kolkata, India</p>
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

  The region of focus is Asia-Pacific (APAC). Only extract filmmakers based there. If a filmmaker's location is explicitly stated as being outside of APAC (e.g., "New York, USA", "London, UK"), you must exclude them from the results. If no filmmakers are found, return an empty array.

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
    if (!output || !output.filmmakers || output.filmmakers.length === 0) {
      return { filmmakers: [] };
    }
    
    // Save the new filmmakers to Firestore
    await addFilmmakers(output.filmmakers);

    return output;
  }
);


export async function crawlFilmmakerData(input: CrawlFilmmakerDataInput): Promise<CrawlFilmmakerDataOutput> {
  return crawlFilmmakerDataFlow(input);
}
