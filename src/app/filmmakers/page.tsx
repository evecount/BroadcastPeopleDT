
import { filmmakers } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { films } from '@/lib/data';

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

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {filmmakers.map((filmmaker) => {
          const firstFilm = films.find(f => f.filmmakerId === filmmaker.id) ?? films[0];
          return (
            <Link key={filmmaker.id} href={`/filmmakers/${filmmaker.id}`} className="group">
              <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5 border-transparent hover:border-primary">
                <div className="relative aspect-[2/3]">
                  <Image
                    src={firstFilm.imageUrl}
                    alt={`Work by ${filmmaker.name}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    data-ai-hint={firstFilm.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <CardContent className="p-4 absolute bottom-0 w-full">
                  <h3 className="font-bold text-lg text-white font-headline group-hover:text-primary transition-colors">{filmmaker.name}</h3>
                  <div className="flex items-center gap-1.5 text-sm text-slate-300 mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{filmmaker.location}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  );
}
