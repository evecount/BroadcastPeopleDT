
import { filmmakers, films } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Film } from 'lucide-react';

export default function FilmmakersPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Filmmaker Directory
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          Discover a diverse range of filmmakers and production houses from across the Asia-Pacific region. This is a non-commercial directory for informational purposes.
        </p>
      </div>

      <div className="space-y-8">
        {filmmakers.map((filmmaker) => {
          const filmmakerFilms = films.filter(f => f.filmmakerId === filmmaker.id);
          return (
            <Link key={filmmaker.id} href={`/filmmakers/${filmmaker.id}`} className="block group">
               <Card className="hover:shadow-lg transition-shadow duration-300 hover:border-primary/50">
                <CardHeader className="grid md:grid-cols-[120px_1fr] gap-6 items-start">
                  <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shadow-md shrink-0">
                    <Image
                      src={filmmaker.imageUrl}
                      alt={`Portrait of ${filmmaker.name}`}
                      fill
                      className="object-cover"
                      sizes="120px"
                      data-ai-hint={filmmaker.imageHint}
                    />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">{filmmaker.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1 text-base">
                      <MapPin className="w-4 h-4" /> {filmmaker.location}
                    </CardDescription>
                    <p className="mt-3 text-muted-foreground line-clamp-3">{filmmaker.bio}</p>
                  </div>
                </CardHeader>
                {filmmakerFilms.length > 0 && (
                  <CardContent>
                    <div className="flex items-center gap-2 mb-3">
                        <Film className="w-5 h-5 text-muted-foreground" />
                        <h4 className="font-semibold text-muted-foreground">Featured Work</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {filmmakerFilms.map(film => (
                        <Badge key={film.id} variant="secondary">{film.title}</Badge>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
