import type { Film } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type FilmCardProps = {
  film: Film;
};

export function FilmCard({ film }: FilmCardProps) {
  return (
    <Link href={`/films/${film.id}`} className="group">
      <Card className="overflow-hidden h-full transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5 border-transparent hover:border-primary">
        <div className="relative aspect-[2/3] bg-muted">
          <Image
            src={film.imageUrl}
            alt={`Poster for ${film.title}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            data-ai-hint={film.imageHint}
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg truncate font-headline group-hover:text-primary transition-colors">{film.title}</h3>
          <p className="text-sm text-muted-foreground">{film.year}</p>
          <Badge variant="secondary" className="mt-2">{film.genre}</Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
