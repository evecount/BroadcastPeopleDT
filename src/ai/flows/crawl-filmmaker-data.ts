'use server';
/**
 * @fileOverview A flow for crawling filmmaker data from a given website.
 *
 * @internal
 * @description
 * This file contains the core logic for one of the platform's key "secret sauce" features:
 * the automated discovery and ingestion of creator data from external websites. This process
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
 *     The LLM analyzes the content, identifies entities that match the `CreatorSchema` (name, bio, location, stack, intent),
 *     and formats them into a structured JSON object.
 * 4.  **Database Persistence**: The extracted and structured creator data is then passed to the
 *     `addFilmmakers` function from our Firestore service. This function checks for duplicates
 *     to avoid redundant entries and then saves the new creators to the `filmmakers` collection
 *     in Firestore, creating a persistent and growing directory.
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
 * - crawlFilmmakerData - A function that handles crawling and extracting creator data.
 * - CrawlFilmmakerDataInput - The input type for the crawlFilmmakerData function.
 * - CrawlFilmmakerDataOutput - The return type for the crawlFilmmakerData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { addFilmmakers } from '@/lib/firebase/firestore';
import { Creator, CreatorSchema } from '@/lib/schemas/creator';

const SYSTEM_PROMPT = `
You are an expert Technical Recruiter and Creative Technologist for the broadcast, film, and interactive media industries.
Your goal is to analyze the raw text content of a creator's portfolio website and extract a structured "Golden Record" of their professional identity.

### 1. CORE OBJECTIVE: "THE STACK"
You must aggressively hunt for specific TOOLS (Hardware, Software, AI Models). 
- If they mention "Red Komodo", extract it to 'hardware'.
- If they mention "Resolve" or "DaVinci", extract "DaVinci Resolve" to 'software'.
- If they mention "Midjourney" or "Stable Diffusion", extract it to 'aiModels'.
*Do not ignore the technical details. These are the most important search terms.*

### 2. ROLE CLASSIFICATION
Map the user's description to the following 5 specific categories. A user can belong to multiple categories.

- **VIDEO:** (DP, Camera Op, Gaffer, Grip, AC, DIT)
- **AUDIO:** (Sound Mixer, Boom Op, Sound Designer, Foley)
- **POST_PRODUCTION:** (Editor, Colorist, VFX Editor)
- **ANIMATION_VFX:** (3D Modeler, Rigger, Compositor, Motion Graphics)
- **INTERACTIVE_TECH:** (Prompt Engineer, Creative Technologist, Virtual Production, Unreal Developer, Python Scripter)

*If they use vague terms like "Filmmaker," look at their tools to infer the specific role. (e.g., "Filmmaker" + "After Effects" = "Motion Graphics" or "Editor").*

### 3. INTENT DETECTION (The "Beacon")
Analyze the tone and "Call to Actions" to determine their current status:
- **COMMERCIAL_ONLY:** "Contact for rates," "Client list," "Representation."
- **OPEN_TO_COLLAB:** "Let's create," "Side projects," "Always looking to experiment."
- **HYBRID:** Mentions both client work and personal art.

### 4. DATA EXTRACTION RULES
- **DisplayName:** Prefer real names over handles if available.
- **Location:** Extract City/Country. If vague, use "Global."
- **Bio:** Summarize their vibe in under 280 chars. Focus on *style* (e.g., "Dark, surrealist horror") rather than *history* (e.g., "Graduated in 2012").
- **Portfolio:** Extract the top 3 visible links (Vimeo, YouTube, GitHub, ArtStation).

### OUTPUT FORMAT
Return valid JSON only, matching this structure:
{
  "identity": { "displayName": "...", "location": "...", "bio": "..." },
  "professional": { 
    "primaryRole": "...", 
    "secondaryRoles": ["..."], 
    "category": "..." // One of the 5 categories above
    "workStatus": "..." // COMMERCIAL_ONLY, OPEN_TO_COLLAB, HYBRID
  },
  "stack": {
    "hardware": ["..."],
    "software": ["..."],
    "aiModels": ["..."]
  },
  "portfolioLinks": ["..."]
}
`;


const CrawlFilmmakerDataInputSchema = z.object({
  url: z.string().url().describe('The URL of the website to crawl for creator data.'),
});
export type CrawlFilmmakerDataInput = z.infer<typeof CrawlFilmmakerDataInputSchema>;

// The output is now a single creator object, not an array. We will crawl one creator at a time.
export type CrawlFilmmakerDataOutput = Creator;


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
            <h1>Anthony Chen - Director & Writer</h1>
            <p>Bio: Anthony Chen is a Singaporean film director, screenwriter and producer. He is the first Singaporean to be awarded the Caméra d'Or in the Cannes Film Festival for his debut feature film 'Ilo Ilo' (2013). His films often explore family dynamics and Singaporean identity. He primarily uses DaVinci Resolve for coloring his films. Contact for rates.</p>
            <p>Location: Singapore</p>
            <a href="https://vimeo.com/anthonychen">Vimeo</a>
            <a href="https://imdb.com/anthonychen">IMDB</a>
          </body>
        </html>
      `;
    }
  );


const crawlFilmmakerDataFlow = ai.defineFlow(
  {
    name: 'crawlFilmmakerDataFlow',
    inputSchema: CrawlFilmmakerDataInputSchema,
    outputSchema: CreatorSchema, // We force the AI to match our Database Schema!
  },
  async (input) => {
    
    // 1. Fetch the Website Content (Your existing tool logic here)
    const pageContent = await fetchWebsiteContent(input); 

    // 2. The AI Magic
    const {output} = await ai.generate({
      prompt: `
        ${SYSTEM_PROMPT}
        
        ---
        Here is the raw website content to analyze:
        ${pageContent}
      `,
      output: {
        schema: CreatorSchema, // Genkit validates the JSON against your Zod Schema automatically
      },
    });

    if (!output) {
      throw new Error("AI failed to extract structured data.");
    }
    
    // 3. Save the new creator to Firestore
    // Note: We are now handling a single creator object, not an array.
    // The addFilmmakers function needs to be adapted or a new one created.
    // For now, let's assume `addFilmmakers` can handle a single creator or an array.
    await addFilmmakers([output]); // Sending as an array to maintain compatibility for now.

    // 4. Return the clean, structured "Creator" object
    return output;
  }
);


export async function crawlFilmmakerData(input: CrawlFilmmakerDataInput): Promise<CrawlFilmmakerDataOutput> {
  return crawlFilmmakerDataFlow(input);
}
