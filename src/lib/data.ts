// This file is now deprecated as we are using Firestore.
// It is kept for reference during the transition but will be removed.
import type { Film, Filmmaker, Screening, Comment, Agency } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (!img) {
    return { imageUrl: 'https://picsum.photos/seed/default/400/600', imageHint: 'placeholder' };
  }
  return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const filmmakers: Filmmaker[] = [];
export const films: Film[] = [];
export const screenings: Screening[] = [];
export const comments: Comment[] = [];
export const agencies: Agency[] = [];
