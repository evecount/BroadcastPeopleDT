

import { Separator } from '@/components/ui/separator';
import { FilmGrid } from '@/components/films/film-grid';
import { films } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Hourglass } from 'lucide-react';

export default function Home() {
    const featuredFilms = films.slice(0, 9);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="text-center my-16 md:my-24">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400">
          Your Legacy, Rediscovered.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Creators don't just lose websites; they lose their history. If your portfolio went offline, your proof-of-work evaporated with it. We're here to give it back.
        </p>
        <Button asChild size="lg" variant="accent">
            <Link href="/recover">
                <Hourglass className="mr-2 h-5 w-5" />
                Start Legacy Recovery
            </Link>
        </Button>
      </section>

      <Separator className="my-20" />

      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-6 font-headline text-center">A Directory of Resurrected Portfolios</h2>
        <FilmGrid films={featuredFilms} />
      </section>

    </div>
  );
}
