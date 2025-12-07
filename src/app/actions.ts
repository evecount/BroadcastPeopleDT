
'use server';

import { crawlFilmmakerData, CrawlFilmmakerDataInput } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Creator } from '@/lib/schemas/creator';
import { addFilmmakers } from '@/lib/firebase/firestore';

// Input validation schema for checking a URL
const UrlCheckSchema = z.object({
  url: z.string().min(1, "URL is required").transform((val) => {
    if (!val.startsWith('http')) {
      return `https://${val}`;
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
    const { url } = UrlCheckSchema.parse(input);
    const archiveUrl = await getWaybackSnapshot(url);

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
    const errorMessage = error instanceof z.ZodError ? error.errors.map(e => e.message).join(', ') : "Invalid URL format or API error.";
    return { 
      success: false, 
      error: errorMessage 
    };
  }
}

/**
 * Server Action: AI Extraction for both Live and Legacy sites.
 * Triggered from the onboarding page.
 */
export async function extractProfileAction(inputUrl: string, mode: 'LIVE' | 'LEGACY'): Promise<{ success: boolean; data?: Creator; error?: string; }> {
  try {
    if (!inputUrl) throw new Error("URL is required");

    console.log(`🚀 Starting AI Extraction. Mode: ${mode}, URL: ${inputUrl}`);

    const extractedData = await crawlFilmmakerData({
      url: inputUrl,
      mode: mode, 
    });

    return { 
      success: true, 
      data: extractedData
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

/**
 * Server Action: Saves the finalized creator profile to Firestore.
 * This should be called from the "Review" page.
 * NOTE: This assumes you have Firebase Auth set up to get a UID. For now, we'll proceed without it.
 */
export async function createCreatorAction(creatorData: Creator): Promise<{ success: boolean; creatorId?: string; error?: string; }> {
    try {
        console.log("📝 Attempting to save creator profile to Firestore...");
        
        // In a real app, you would get the user's UID from their session.
        // For now, we're passing the whole object to a function that can handle it.
        await addFilmmakers([creatorData]);

        console.log(`✅ Successfully saved profile for: ${creatorData.identity.displayName}`);
        
        // This is a simplified response. In a real app, you might return the document ID.
        return {
            success: true,
        };

    } catch (error) {
        console.error("❌ Firestore Save Failed:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred while saving the profile.";
        return {
            success: false,
            error: errorMessage
        };
    }
}

/**
 * Deprecated crawl action, use extractProfileAction instead.
 */
export async function crawlFilmmakersAction(
  input: CrawlFilmmakerDataInput
): Promise<Creator> {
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

    