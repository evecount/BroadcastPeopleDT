
'use client';

import { useState } from 'react';
import type { Film } from '@/lib/types';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

export function FilmGrid({ films }: { films: Film[] }) {
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);

  return (
    <div>
      <div className="grid grid-cols-3 gap-1 md:gap-2">
        {films.map((film) => (
          <div
            key={film.id}
            className="group relative aspect-square cursor-pointer overflow-hidden"
            onClick={() => setSelectedFilm(film)}
          >
            <Image
              src={film.imageUrl}
              alt={`Poster for ${film.title}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 33vw"
              data-ai-hint={film.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
              <h3 className="text-white text-lg font-bold text-center">{film.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <Dialog open={!!selectedFilm} onOpenChange={(isOpen) => !isOpen && setSelectedFilm(null)}>
        <DialogContent className="max-w-3xl">
          {selectedFilm && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[2/3] bg-muted rounded-md overflow-hidden">
                <Image
                  src={selectedFilm.imageUrl}
                  alt={`Poster for ${selectedFilm.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  data-ai-hint={selectedFilm.imageHint}
                />
              </div>
              <div>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-headline mb-2">{selectedFilm.title}</DialogTitle>
                  <DialogDescription className="text-base">{selectedFilm.synopsis}</DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 text-sm">
                  <p><span className="font-semibold">Year:</span> {selectedFilm.year}</p>
                  <div>
                    <span className="font-semibold">Genre:</span> <Badge variant="secondary">{selectedFilm.genre}</Badge>
                  </div>
                </div>
                 <Button asChild className="mt-6" variant="accent">
                  <Link href={`/films/${selectedFilm.id}`}>
                    View Full Details <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
