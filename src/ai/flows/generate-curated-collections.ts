// src/ai/flows/generate-curated-collections.ts
'use server';
/**
 * @fileOverview Generates thematically-organized collections of films based on trending topics or keywords.
 *
 * - generateCuratedCollections - A function that generates curated film collections.
 * - GenerateCuratedCollectionsInput - The input type for the generateCuratedCollections function.
 * - GenerateCuratedCollectionsOutput - The return type for the generateCuratedCollections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCuratedCollectionsInputSchema = z.object({
  topic: z.string().describe('The trending topic or keyword to base the collection on.'),
  numberOfFilms: z.number().default(3).describe('The number of films to include in the collection.'),
});
export type GenerateCuratedCollectionsInput = z.infer<typeof GenerateCuratedCollectionsInputSchema>;

const GenerateCuratedCollectionsOutputSchema = z.object({
  collectionName: z.string().describe('The name of the generated collection.'),
  filmTitles: z.array(z.string()).describe('The titles of the films included in the collection.'),
  description: z.string().describe('A description of the theme and the films included.'),
});
export type GenerateCuratedCollectionsOutput = z.infer<typeof GenerateCuratedCollectionsOutputSchema>;

export async function generateCuratedCollections(input: GenerateCuratedCollectionsInput): Promise<GenerateCuratedCollectionsOutput> {
  return generateCuratedCollectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCuratedCollectionsPrompt',
  input: {schema: GenerateCuratedCollectionsInputSchema},
  output: {schema: GenerateCuratedCollectionsOutputSchema},
  prompt: `You are an expert film curator, skilled at creating engaging and relevant film collections.

  Based on the trending topic: {{{topic}}}, create a collection of {{{numberOfFilms}}} local films.  Come up with a creative name for the collection, pick appropriate films, and write a short description explaining the theme and why these films were chosen.  Just respond with the JSON, do not say anything else.

  Return a JSON object with the following schema:
  {
    "collectionName": "The name of the film collection",
    "filmTitles": ["Film Title 1", "Film Title 2", "Film Title 3"],
    "description": "A description of the theme and the films included."
  }`,
});

const generateCuratedCollectionsFlow = ai.defineFlow(
  {
    name: 'generateCuratedCollectionsFlow',
    inputSchema: GenerateCuratedCollectionsInputSchema,
    outputSchema: GenerateCuratedCollectionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
