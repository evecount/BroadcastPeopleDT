import { screenings, films } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Clock, Ticket } from 'lucide-react';

export default function ScreeningsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Local Screenings
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          Experience local cinema on the big screen. Find a showing near you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {screenings.map((screening) => {
          const film = films.find(f => f.id === screening.filmId);
          if (!film) return null;

          return (
            <Card key={screening.id} className="flex flex-col group overflow-hidden">
              <div className="relative aspect-video">
                <Image
                  src={film.imageUrl}
                  alt={`Still from ${film.title}`}
                  fill
                  className="object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  data-ai-hint={film.imageHint}
                />
              </div>
              <CardHeader>
                <Link href={`/films/${film.id}`}>
                    <CardTitle className="hover:text-primary transition-colors font-headline">{film.title}</CardTitle>
                </Link>
              </CardHeader>
              <CardContent className="space-y-3 flex-grow">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{screening.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>{screening.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{screening.time}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant="accent">
                  <a href={screening.ticketsUrl} target="_blank" rel="noopener noreferrer">
                    <Ticket className="mr-2 h-4 w-4" />
                    Get Tickets
                  </a>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
         {screenings.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground">No upcoming screenings scheduled.</p>
         )}
      </div>
    </div>
  );
}
