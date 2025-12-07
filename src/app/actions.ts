'use server';

import { crawlFilmmakersAction as originalCrawlFilmmakersAction, checkWaybackAction as originalCheckWaybackAction } from './actions.1';

import { crawlFilmmakerData, CrawlFilmmakerDataInput, CrawlFilmmakerDataOutput } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Creator } from '@/lib/schemas/creator';

// Input validation schema
const UrlSchema = z.object({
  url: z.string().min(1, "URL is required").transform((val) => {
    // Auto-fix common user errors: add https if missing
    if (!val.startsWith('http')) {
      return `https://'${val}`;
    }
    return val;
  }),
});


/**
 * Server Action: Checks the Wayback Machine for a valid snapshot.
 * Called by: src/app/onboarding/page.tsx
 */
export async function checkWaybackAction(input: { url: string }) {
  try {
    // 1. Validate the URL
    const { url } = UrlSchema.parse(input);

    // 2. Call the Utility
    const archiveUrl = await getWaybackSnapshot(url);

    // 3. Return result to Client
    if (archiveUrl) {
      return { 
        success: true, 
        archiveUrl: archiveUrl,
        originalUrl: url 
      };
    } else {
      return { 
        success: false, 
        error: "No snapshot found in the archives." 
      };
    }

  } catch (error) {
    console.error("Wayback Action Error:", error);
    if (error instanceof z.ZodError) {
        return {
            success: false,
            error: error.errors.map(e => e.message).join(', ')
        }
    }
    return { 
      success: false, 
      error: "Invalid URL format or API error." 
    };
  }
}

/**
 * Server Action: AI Extraction
 * Triggered when the user clicks "Extract Credits & Skills"
 */
export async function extractProfileAction(inputUrl: string, mode: 'LIVE' | 'LEGACY'): Promise<{ success: boolean; data?: Creator; error?: string; }> {
  try {
    // 1. Validation (Basic check)
    if (!inputUrl) throw new Error("URL is required");

    console.log(`🚀 Starting AI Extraction. Mode: ${mode}, URL: ${inputUrl}`);

    // 2. Run the Genkit Flow
    // We call the wrapper function that executes the AI agent we defined earlier
    const extractedData = await crawlFilmmakerData({
      url: inputUrl,
      mode: mode, 
    });

    // 3. Return the clean JSON to the Client
    // The frontend will receive this and populate the "Review Profile" form
    return { 
      success: true, 
      data: extractedData as Creator 
    };

  } catch (error) {
    console.error("❌ AI Extraction Failed:", error);
    const errorMessage = error instanceof Error ? error.message : "AI failed to parse the site. It might be too unstructured or blocked.";
    return { 
      success: false, 
      error: errorMessage,
    };
  }
}


export async function crawlFilmmakersAction(
  input: CrawlFilmmakerDataInput
): Promise<CrawlFilmmakerDataOutput> {
  const validation = z.object({
    url: z.string().url('Please enter a valid URL.'),
    mode: z.enum(['LIVE', 'LEGACY']).default('LIVE'),
  }).safeParse(input);

  if (!validation.success) {
    throw new Error(validation.error.errors.map(e => e.message).join(', '));
  }

  try {
    const result = await crawlFilmmakerData(validation.data);
    return result;
  } catch (error) {
    console.error("Error crawling filmmaker data:", error);
    throw new Error("Failed to crawl the website. The AI model might have had trouble extracting the data.");
  }
}
