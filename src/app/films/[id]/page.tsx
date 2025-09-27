import { films, filmmakers, comments as allComments } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Calendar, Tag } from 'lucide-react';
import CommentSection from '@/components/comments/comment-section';

export async function generateStaticParams() {
    return films.map((film) => ({
      id: film.id,
    }));
}

export default function FilmPage({ params }: { params: { id: string } }) {
  const film = films.find((f) => f.id === params.id);
  if (!film) {
    notFound();
  }
  const filmmaker = filmmakers.find((f) => f.id === film.filmmakerId);
  const filmComments = allComments.filter(c => c.filmId === film.id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden mb-6 shadow-lg">
            <iframe
              className="w-full h-full"
              src={film.videoUrl}
              title={film.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter mb-2 font-headline">{film.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{film.synopsis}</p>
          
          <CommentSection filmId={film.id} initialComments={filmComments} />

        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <User className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Filmmaker</p>
                  {filmmaker ? (
                    <Link href={`/filmmakers/${filmmaker.id}`} className="font-medium hover:text-primary transition-colors">
                      {filmmaker.name}
                    </Link>
                  ) : (
                    <p className="font-medium">Unknown</p>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Year</p>
                  <p className="font-medium">{film.year}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Tag className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
                 <div>
                  <p className="text-sm text-muted-foreground">Genre</p>
                  <Badge variant="secondary">{film.genre}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
