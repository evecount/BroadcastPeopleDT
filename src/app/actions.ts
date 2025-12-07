'use server';

import { crawlFilmmakerData, CrawlFilmmakerDataInput, CrawlFilmmakerDataOutput } from '@/ai/flows/crawl-filmmaker-data';
import { getWaybackSnapshot } from '@/lib/utils/wayback';
import { z } from 'zod';

const CrawlFilmmakerDataInputSchema = z.object({
  url: z.string().url('Please enter a valid URL.'),
  mode: z.enum(['LIVE', 'LEGACY']).default('LIVE'),
});

const WaybackCheckSchema = z.object({
  url: z.string().url('Please enter a valid URL.'),
});


export async function checkWaybackAction(
  input: { url: string }
): Promise<string | null> {
  const validation = WaybackCheckSchema.safeParse(input);
  if (!validation.success) {
    throw new Error(validation.error.errors.map(e => e.message).join(', '));
  }
  
  try {
    const snapshotUrl = await getWaybackSnapshot(validation.data.url);
    return snapshotUrl;
  } catch (error) {
    console.error("Error checking Wayback Machine:", error);
    // Return null to indicate not found or an error
    return null;
  }
}


export async function crawlFilmmakersAction(
  input: CrawlFilmmakerDataInput
): Promise<CrawlFilmmakerDataOutput> {
  const validation = CrawlFilmmakerDataInputSchema.safeParse(input);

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
