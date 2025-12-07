
'use client';

import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Creator } from '@/lib/schemas/creator';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Loader2, ServerCrash, Cpu } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function CreatorCard({ creator }: { creator: Creator & { id: string } }) {
  const featuredStack = [
    ...(creator.stack?.software?.slice(0, 2) || []),
    ...(creator.stack?.aiModels?.slice(0, 1) || [])
  ];

  return (
    <Link href={`/creators/${creator.id}`} className="block group">
      <Card className="hover:shadow-lg transition-shadow duration-300 hover:border-primary/50 h-full flex flex-col">
        <CardHeader className="grid md:grid-cols-[120px_1fr] gap-6 items-start">
          <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shadow-md shrink-0">
            <Image
              src={creator.identity.avatarUrl || `https://i.pravatar.cc/150?u=${creator.id}`}
              alt={`Portrait of ${creator.identity.displayName}`}
              fill
              className="object-cover"
              sizes="120px"
            />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">{creator.identity.displayName}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1 text-base">
              <MapPin className="w-4 h-4" /> {creator.identity.location || 'Global'}
            </CardDescription>
            <p className="mt-3 text-muted-foreground line-clamp-3">{creator.identity.bio}</p>
          </div>
        </CardHeader>
        {featuredStack.length > 0 && (
          <CardContent className="mt-auto">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-5 h-5 text-muted-foreground" />
              <h4 className="font-semibold text-muted-foreground">Featured Stack</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredStack.map(tool => (
                <Badge key={tool} variant="secondary">{tool}</Badge>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}


function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="h-full flex flex-col">
          <CardHeader className="grid md:grid-cols-[120px_1fr] gap-6 items-start">
            <Skeleton className="w-[120px] h-[120px] rounded-full" />
            <div>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-5 w-1/2 mb-4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full mt-2" />
              <Skeleton className="h-4 w-5/6 mt-2" />
            </div>
          </CardHeader>
          <CardContent className="mt-auto">
            <Skeleton className="h-5 w-1/3 mb-3" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-16" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default function CreatorsPage() {
  const firestore = useFirestore();
  
  const creatorsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'creators'), orderBy('identity.displayName')) : null,
    [firestore]
  );
  
  const { data: creators, isLoading, error } = useCollection<Creator>(creatorsQuery);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Creator Directory
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          Discover a diverse range of creators and technologists, broadcasting their signal.
        </p>
      </div>

      {isLoading && <LoadingSkeleton />}

      {error && (
        <div className="text-center py-16 bg-destructive/10 rounded-lg">
          <ServerCrash className="w-12 h-12 mx-auto text-destructive" />
          <h3 className="mt-4 text-xl font-bold text-destructive-foreground">Failed to Load Creators</h3>
          <p className="text-muted-foreground mt-2">There was an error fetching data from the network. Please try again later.</p>
          <p className="text-xs text-muted-foreground mt-4 font-mono">{error.message}</p>
        </div>
      )}

      {!isLoading && !error && (
        <div className="space-y-8">
          {creators && creators.length > 0 ? (
            creators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))
          ) : (
             <div className="text-center py-16 bg-muted/20 rounded-lg">
                <p className="text-muted-foreground text-lg">No creators found in the directory yet.</p>
                <Button asChild variant="link" className="mt-2 text-amber-500">
                    <Link href="/onboarding">Be the first to broadcast a signal.</Link>
                </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
