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
        <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 -rotate-45 translate-x-10 -translate-y-10" />
        <CardHeader className="grid md:grid-cols-[140px_1fr] gap-10 items-start p-10">
          <div className="relative w-[140px] h-[140px] border border-primary/20 p-1 bg-black shrink-0 overflow-hidden">
            <Image
              src={model.identity.avatarUrl || `https://i.pravatar.cc/150?u=${model.id}`}
              alt=""
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              sizes="140px"
            />
          </div>
          <div className="min-w-0 space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-primary/60 tracking-[0.4em] uppercase">Model: {model.id.substring(0, 8)}</span>
              {model.professional.trainingPotential && (
                <Badge className="bg-primary/10 text-primary border-primary/20 text-[11px] rounded-none uppercase tracking-widest py-1 px-3">HIGH POTENTIAL</Badge>
              )}
            </div>
            <CardTitle className="text-4xl italic font-black uppercase tracking-tighter text-white group-hover:text-primary transition-colors">{model.identity.displayName}</CardTitle>
            <div className="flex items-center gap-3 text-sm text-zinc-500 font-mono uppercase tracking-tight">
              <MapPin className="w-4 h-4 text-primary" /> {model.identity.location || 'Unknown Node'}
            </div>
            <p className="text-base text-zinc-400 font-mono uppercase leading-relaxed line-clamp-2 max-w-2xl">{model.identity.bio}</p>
          </div>
        </CardHeader>
        
        <CardContent className="px-10 pb-10 mt-auto">
          <div className="flex flex-wrap gap-3 items-center">
            <Cpu className="w-5 h-5 text-primary mr-3" />
            {featuredMetrics.map(metric => (
              <Badge key={metric} variant="outline" className="rounded-none border-zinc-800 bg-zinc-950 text-zinc-500 text-xs uppercase font-mono py-1.5 px-4">{metric}</Badge>
            ))}
             <ArrowUpRight className="ml-auto w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-10">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none h-64">
          <div className="p-10 flex gap-10">
            <Skeleton className="w-[140px] h-[140px] bg-zinc-800 rounded-none" />
            <div className="flex-1 space-y-6">
              <Skeleton className="h-6 w-48 bg-zinc-800" />
              <Skeleton className="h-12 w-96 bg-zinc-800" />
              <Skeleton className="h-6 w-full bg-zinc-800" />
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
    <div className="min-h-screen bg-background matrix-grid selection:bg-primary/30 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 border-l-4 border-primary pl-10 py-6">
          <div className="flex items-center gap-4 text-primary mb-6 animate-pulse">
            <Activity className="w-5 h-5" />
            <span className="text-sm font-mono uppercase tracking-[0.5em]">Model Registry // Uplink Stable</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter text-white leading-none">
            Model <span className="text-primary">Directory</span>
          </h1>
          <p className="max-w-3xl text-xl text-zinc-500 font-mono uppercase tracking-tight mt-10 leading-relaxed">
            Quantified expert models broadcasting high-fidelity professional signals for expert AI model synchronization.
          </p>
        </div>

        {isLoading && <LoadingSkeleton />}

        {error && (
          <div className="p-16 border border-destructive/20 bg-destructive/5 text-center">
            <ServerCrash className="w-16 h-16 mx-auto text-destructive" />
            <h3 className="mt-6 text-2xl font-black italic uppercase text-destructive">Signal Lost</h3>
            <p className="text-destructive/60 font-mono text-sm uppercase mt-3">Could not retrieve model data from the network.</p>
            <p className="text-xs text-destructive/40 mt-10 font-mono">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="space-y-10">
            {models && models.length > 0 ? (
              models.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))
            ) : (
               <div className="p-24 border border-zinc-800 bg-zinc-900/40 text-center">
                  <p className="text-zinc-500 font-mono text-2xl uppercase">No models currently broadcasting.</p>
                  <Button asChild variant="link" className="mt-8 text-primary font-black italic uppercase tracking-widest text-sm">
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
