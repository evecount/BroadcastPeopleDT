
import { films, filmmakers } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { FilmCard } from '@/components/films/film-card';
import { MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';

export async function generateStaticParams() {
    return filmmakers.map((filmmaker) => ({
      id: filmmaker.id,
    }));
}

export default function FilmmakerPage({ params }: { params: { id: string } }) {
  const filmmaker = filmmakers.find((f) => f.id === params.id);
  if (!filmmaker) {
    notFound();
  }
  const filmmakerFilms = films.filter((f) => f.filmmakerId === filmmaker.id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Card className="mb-12 p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden shrink-0 shadow-lg border-4 border-card">
            <Image
                src={filmmaker.imageUrl}
                alt={`Portrait of ${filmmaker.name}`}
                fill
                className="object-cover"
                sizes="160px"
                data-ai-hint={filmmaker.imageHint}
            />
            </div>
            <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tighter mb-2 font-headline">{filmmaker.name}</h1>
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
                <MapPin className="w-4 h-4" />
                <span>{filmmaker.location}</span>
            </div>
            <p className="text-lg text-foreground/80 max-w-2xl">{filmmaker.bio}</p>
            </div>
        </div>
      </Card>

      <section>
        <h2 className="text-3xl font-bold mb-6 font-headline">Work by {filmmaker.name}</h2>
        {filmmakerFilms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filmmakerFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-muted rounded-lg">
            <p className="text-muted-foreground text-lg">This creator hasn't added any work yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}

    