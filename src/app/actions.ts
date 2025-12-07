'use server';

import { generateCuratedCollections, GenerateCuratedCollectionsInput, GenerateCuratedCollectionsOutput } from '@/ai/flows/generate-curated-collections';
import { crawlFilmmakerData, CrawlFilmmakerDataInput, CrawlFilmmakerDataOutput } from '@/ai/flows/crawl-filmmaker-data';
import { z } from 'zod';
import { addFilmSubmission, addRfpSubmission, addScreeningSubmission } from '@/lib/firebase/firestore';
import type { FilmSubmission, RfpSubmission, ScreeningSubmission } from '@/lib/firebase/types';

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


const filmSubmissionSchema = z.object({
    filmmakerName: z.string().min(2, 'Name is too short'),
    email: z.string().email('Invalid email address'),
    filmTitle: z.string().min(1, 'Film title is required'),
    filmUrl: z.string().url('Please enter a valid URL'),
    synopsis: z.string().min(20, 'Synopsis is too short').max(500, 'Synopsis is too long'),
    genre: z.string().min(2, 'Genre is required'),
});

export async function submitFilmAction(submission: FilmSubmission) {
    const validation = filmSubmissionSchema.safeParse(submission);
    if (!validation.success) {
        throw new Error(validation.error.errors.map(e => e.message).join(', '));
    }
    await addFilmSubmission(validation.data);
}

const rfpSubmissionSchema = z.object({
    companyName: z.string().min(2, 'Company name is too short'),
    email: z.string().email('Invalid email address'),
    projectTitle: z.string().min(1, 'Project title is required'),
    projectBriefUrl: z.string().url('Please enter a valid URL'),
    description: z.string().min(20, 'Description is too short').max(500, 'Description is too long'),
    projectType: z.string().min(2, 'Project type is required'),
});

export async function submitRfpAction(submission: RfpSubmission) {
    const validation = rfpSubmissionSchema.safeParse(submission);
    if (!validation.success) {
        throw new Error(validation.error.errors.map(e => e.message).join(', '));
    }
    await addRfpSubmission(validation.data);
}

const screeningSubmissionSchema = z.object({
    filmTitle: z.string().min(1, 'Film title is required'),
    location: z.string().min(3, 'Location is required'),
    date: z.string().min(1, 'Date is required'),
    time: z.string().min(1, 'Time is required'),
    ticketsUrl: z.string().url('Please enter a valid URL'),
    contactEmail: z.string().email('Invalid email address'),
});

export async function submitScreeningAction(submission: ScreeningSubmission) {
    const validation = screeningSubmissionSchema.safeParse(submission);
    if (!validation.success) {
        throw new Error(validation.error.errors.map(e => e.message).join(', '));
    }
    await addScreeningSubmission(validation.data);
}
