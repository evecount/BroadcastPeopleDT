
'use server';

import { crawlFilmmakerData } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Creator } from '@/lib/schemas/creator';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/lib/firebase/admin';

const UrlCheckSchema = z.object({
  url: z.string().min(1, "URL is required").transform((val) => {
    if (!val.startsWith('http') && !val.includes('.')) {
        return val;
    }
    if (!val.startsWith('http')) {
      return `https://` + val;
    }
    return val;
  }),
});

export async function checkWaybackAction(input: { url: string }) {
  try {
    const { url } = UrlCheckSchema.parse(input);
    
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

export async function createCreatorAction(creatorData: Creator, userId: string): Promise<{ success: boolean; creatorId?: string; error?: string; }> {
    try {
        if (!userId) {
            throw new Error("User must be authenticated to create a profile.");
        }
        
        console.log(`📝 Attempting to save creator profile for UID: ${userId}`);

        const { db } = getFirebaseAdmin();
        
        // Use the user's UID as the document ID in the 'creators' collection
        const creatorRef = doc(db, 'creators', userId);
        
        // Add the UID to the data payload itself for rule validation
        const finalData: Creator = {
            ...creatorData,
            uid: userId,
        };

        await setDoc(creatorRef, finalData);

        console.log(`✅ Successfully saved profile for: ${creatorData.identity.displayName} (UID: ${userId})`);
        
        return {
            success: true,
            creatorId: userId,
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
