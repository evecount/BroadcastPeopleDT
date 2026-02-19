'use client';

import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Model } from '@/lib/schemas/model';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, ServerCrash, Cpu, Activity, ArrowUpRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

function ModelCard({ model }: { model: Model & { id: string } }) {
  const featuredMetrics = [
    ...(model.metrics?.cognitive?.slice(0, 2) || []),
    ...(model.metrics?.synthetic?.slice(0, 1) || [])
  ];

  return (
    <Link href={`/creators/${model.id}`} className="block group">
      <Card className="bg-zinc-900/40 border-zinc-800 hover:border-primary/50 transition-all duration-300 rounded-none overflow-hidden h-full flex flex-col group relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-12 -translate-y-12" />
        <CardHeader className="grid md:grid-cols-[180px_1fr] gap-12 items-start p-10 md:p-14">
          <div className="relative w-[180px] h-[180px] border border-primary/20 p-1.5 bg-black shrink-0 overflow-hidden shadow-xl">
            <Image
              src={model.identity.avatarUrl || `https://i.pravatar.cc/180?u=${model.id}`}
              alt=""
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              sizes="180px"
            />
          </div>
          <div className="min-w-0 space-y-6">
            <div className="flex items-center gap-6">
              <span className="text-sm font-mono text-primary/60 tracking-[0.4em] uppercase">Model: {model.id.substring(0, 8)}</span>
              {model.professional.trainingPotential && (
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs rounded-none uppercase tracking-widest py-1.5 px-4 font-black">HIGH POTENTIAL</Badge>
              )}
            </div>
            <CardTitle className="text-5xl md:text-6xl italic font-black uppercase tracking-tighter text-white group-hover:text-primary transition-colors leading-none">{model.identity.displayName}</CardTitle>
            <div className="flex items-center gap-4 text-base text-zinc-500 font-mono uppercase tracking-tight">
              <MapPin className="w-5 h-5 text-primary" /> {model.identity.location || 'Unknown Node'}
            </div>
            <p className="text-lg text-zinc-400 font-mono uppercase leading-relaxed line-clamp-2 max-w-3xl">{model.identity.bio}</p>
          </div>
        </CardHeader>
        
        <CardContent className="px-10 md:px-14 pb-14 mt-auto">
          <div className="flex flex-wrap gap-4 items-center">
            <Cpu className="w-6 h-6 text-primary mr-4" />
            {featuredMetrics.map(metric => (
              <Badge key={metric} variant="outline" className="rounded-none border-zinc-800 bg-zinc-950 text-zinc-500 text-xs uppercase font-mono py-2 px-6">{metric}</Badge>
            ))}
             <ArrowUpRight className="ml-auto w-8 h-8 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-12">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none h-80">
          <div className="p-14 flex gap-12">
            <Skeleton className="w-[180px] h-[180px] bg-zinc-800 rounded-none" />
            <div className="flex-1 space-y-8">
              <Skeleton className="h-8 w-64 bg-zinc-800" />
              <Skeleton className="h-16 w-full bg-zinc-800" />
              <Skeleton className="h-8 w-full bg-zinc-800" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default function ModelsPage() {
  const firestore = useFirestore();
  
  const modelsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'models'), orderBy('identity.displayName')) : null,
    [firestore]
  );
  
  const { data: models, isLoading, error } = useCollection<Model>(modelsQuery);

  return (
    <div className="min-h-screen bg-background matrix-grid selection:bg-primary/30 py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24 border-l-4 border-primary pl-12 py-8">
          <div className="flex items-center gap-6 text-primary mb-8 animate-pulse">
            <Activity className="w-6 h-6" />
            <span className="text-base font-mono uppercase tracking-[0.5em]">Model Registry // Uplink Stable</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter text-white leading-none">
            Model <span className="text-primary">Directory</span>
          </h1>
          <p className="max-w-4xl text-2xl text-zinc-500 font-mono uppercase tracking-tight mt-12 leading-relaxed">
            Quantified expert models broadcasting high-fidelity professional signals for expert AI model synchronization.
          </p>
        </div>

        {isLoading && <LoadingSkeleton />}

        {error && (
          <div className="p-20 border border-destructive/20 bg-destructive/5 text-center">
            <ServerCrash className="w-20 h-20 mx-auto text-destructive" />
            <h3 className="mt-8 text-3xl font-black italic uppercase text-destructive">Signal Lost</h3>
            <p className="text-destructive/60 font-mono text-base uppercase mt-4">Could not retrieve model data from the network.</p>
            <p className="text-sm text-destructive/40 mt-12 font-mono">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="space-y-12">
            {models && models.length > 0 ? (
              models.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))
            ) : (
               <div className="p-32 border border-zinc-800 bg-zinc-900/40 text-center">
                  <p className="text-zinc-500 font-mono text-3xl uppercase">No models currently broadcasting.</p>
                  <Button asChild variant="link" className="mt-10 text-primary font-black italic uppercase tracking-widest text-base">
                      <Link href="/onboarding">Initialize First Signal -></Link>
                  </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
