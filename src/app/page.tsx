

import { films } from '@/lib/data';
import { CuratedCollection } from '@/components/curated-collections/curated-collection';
import { FilmGrid } from '@/components/films/film-grid';
import { DiscoverFilmmakers } from '@/components/filmmakers/discover-filmmakers';
import { Separator } from '@/components/ui/separator';
import { SearchBar } from '@/components/search/search-bar';
import { SubmitFlow } from '@/components/submit/submit-flow';

export default function Home() {
  const featuredFilms = films.slice(0, 9);
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400">
          The Spotlight on Local Cinema
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover incredible films from creators in your community and beyond. Broadcast People is an informational, non-commercial, curated directory.
        </p>
        <SearchBar />
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-6 font-headline">Featured Films</h2>
        <FilmGrid films={featuredFilms} />
      </section>

      <Separator className="my-20" />

      <section className="mb-20">
        <SubmitFlow />
      </section>
      
      <Separator className="my-20" />

      <section className="mb-20">
        <DiscoverFilmmakers />
      </section>

      <Separator className="my-20" />

      <section>
        <CuratedCollection />
      </section>
    </div>
  );
}
