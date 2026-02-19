
'use server';

import { quantifyModel } from '@/ai/flows/quantify-model-flow';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Model } from '@/lib/schemas/model';
import { doc, setDoc } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/lib/firebase/admin';

const UrlCheckSchema = z.object({
  url: z.string().min(1, "URL is required").transform((val) => {
    if (!val.startsWith('http') && !val.includes('.')) return val;
    if (!val.startsWith('http')) return `https://` + val;
    return val;
  }),
});

export async function checkWaybackAction(input: { url: string }) {
  try {
    const { url } = UrlCheckSchema.parse(input);
    const archiveUrl = await getWaybackSnapshot(url);
    if (archiveUrl) {
      return { success: true, archiveUrl, originalUrl: url };
    } else {
      return { success: false, error: "No snapshot found in the archives." };
    }
  } catch (error) {
    return { success: false, error: "Invalid URL format or API error." };
  }
}

/**
 * Standardized AI Extraction Action
 */
export async function extractProfileAction(
    input: { url?: string, name?: string }, 
    mode: 'LIVE' | 'LEGACY' | 'DETECTIVE'
): Promise<{ success: boolean; data?: Model; error?: string; }> {
  try {
    const { url, name } = input;
    if (!url && !name) throw new Error("A URL or Name is required");

    console.log(`🚀 Quantifying Model. Mode: ${mode}`);

    const extractedData = await quantifyModel({
      url: url,
      name: name,
      mode: mode, 
    });

    return { 
      success: true, 
      data: extractedData
    };

  } catch (error) {
    console.error("❌ Quantification Failed:", error);
    return { success: false, error: "AI failed to quantify model data." };
  }
}

/**
 * Persists a Model to the Matrix (Firestore)
 */
export async function saveModelAction(modelData: Model, userId: string): Promise<{ success: boolean; modelId?: string; error?: string; }> {
    try {
        if (!userId) throw new Error("Authentication required.");
        
        const { db } = getFirebaseAdmin();
        const modelRef = db.collection('models').doc(userId);
        
        const finalData: Model = {
            ...modelData,
            uid: userId,
        };

        await modelRef.set(finalData, { merge: true });
        return { success: true, modelId: userId };
    } catch (error) {
        console.error("❌ Firestore Save Failed:", error);
        return { success: false, error: "Failed to sync metrics with Matrix." };
    }
}
