'use server';

import { quantifySubject } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';
import type { Subject } from '@/lib/schemas/subject';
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
): Promise<{ success: boolean; data?: Subject; error?: string; }> {
  try {
    const { url, name } = input;
    if (!url && !name) throw new Error("A URL or Name is required");

    console.log(`🚀 Quantifying Subject. Mode: ${mode}`);

    const extractedData = await quantifySubject({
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
    return { success: false, error: "AI failed to quantify subject data." };
  }
}

/**
 * Persists a Subject to the Matrix (Firestore)
 */
export async function saveSubjectAction(subjectData: Subject, userId: string): Promise<{ success: boolean; subjectId?: string; error?: string; }> {
    try {
        if (!userId) throw new Error("Authentication required.");
        
        const { db } = getFirebaseAdmin();
        const subjectRef = doc(db, 'subjects', userId);
        
        const finalData: Subject = {
            ...subjectData,
            uid: userId,
        };

        await setDoc(subjectRef, finalData);
        return { success: true, subjectId: userId };
    } catch (error) {
        console.error("❌ Firestore Save Failed:", error);
        return { success: false, error: "Failed to sync metrics with Matrix." };
    }
}
