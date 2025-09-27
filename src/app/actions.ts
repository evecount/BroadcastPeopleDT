'use server';

import { generateCuratedCollections, GenerateCuratedCollectionsInput, GenerateCuratedCollectionsOutput } from '@/ai/flows/generate-curated-collections';
import { crawlFilmmakerData, CrawlFilmmakerDataInput, CrawlFilmmakerDataOutput } from '@/ai/flows/crawl-filmmaker-data';
import { z } from 'zod';

const GenerateCuratedCollectionsInputSchema = z.object({
  topic: z.string().min(3, 'Topic is too short.'),
  numberOfFilms: z.number().min(2).max(10).default(3),
});

export async function generateCollectionAction(
  input: GenerateCuratedCollectionsInput
): Promise<GenerateCuratedCollectionsOutput> {
  
  const validation = GenerateCuratedCollectionsInputSchema.safeParse(input);

  if (!validation.success) {
    throw new Error(validation.error.errors.map(e => e.message).join(', '));
  }
  
  try {
    const result = await generateCuratedCollections(validation.data);
    return result;
  } catch (error) {
    console.error("Error generating collection:", error);
    throw new Error("Failed to generate the collection. The AI model might be temporarily unavailable.");
  }
}

const CrawlFilmmakerDataInputSchema = z.object({
  url: z.string().url('Please enter a valid URL.'),
});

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
