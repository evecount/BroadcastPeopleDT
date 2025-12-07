
'use server';

import { crawlFilmmakerData, CrawlFilmmakerDataInput } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Creator } from '@/lib/schemas/creator';
import { addFilmmakers } from '@/lib/firebase/firestore';

// Input validation schema for checking a URL
const UrlCheckSchema = z.object({
  url: z.string().min(1, "URL is required").transform((val) => {
    if (!val.startsWith('http') && !val.includes('.')) {
        // This is likely a name, not a URL
        return val;
    }
    if (!val.startsWith('http')) {
      return `https://` + val;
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
    
    // If it's not a URL, we can't check wayback.
    if (!url.includes('.')) {
        return { 
            success: false, 
            error: "This doesn't look like a URL. The Time Machine searches for web addresses." 
        };
    }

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
 * Can be triggered with a URL (LIVE/LEGACY) or a name (DETECTIVE)
 */
export async function extractProfileAction(
    input: { url?: string, name?: string }, 
    mode: 'LIVE' | 'LEGACY' | 'DETECTIVE'
): Promise<{ success: boolean; data?: Creator; error?: string; }> {
  try {
    const { url, name } = input;
    if (!url && !name) throw new Error("A URL or Name is required");

    console.log(`🚀 Starting AI Extraction. Mode: ${mode}, Input:`, input);

    const extractedData = await crawlFilmmakerData({
      url: url,
      name: name,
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
 * This is called from the "Review" page.
 */
export async function createCreatorAction(creatorData: Creator): Promise<{ success: boolean; creatorId?: string; error?: string; }> {
    try {
        console.log("📝 Attempting to save creator profile to Firestore...");
        
        await addFilmmakers([creatorData]);

        console.log(`✅ Successfully saved profile for: ${creatorData.identity.displayName}`);
        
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
