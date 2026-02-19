'use client';

import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Subject } from '@/lib/schemas/subject';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, ServerCrash, Cpu, Activity, ArrowUpRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

function SubjectCard({ subject }: { subject: Subject & { id: string } }) {
  const featuredMetrics = [
    ...(subject.metrics?.cognitive?.slice(0, 2) || []),
    ...(subject.metrics?.synthetic?.slice(0, 1) || [])
  ];

  return (
    <Link href={`/creators/${subject.id}`} className="block group">
      <Card className="bg-zinc-900/40 border-zinc-800 hover:border-primary/50 transition-all duration-300 rounded-none overflow-hidden h-full flex flex-col group relative">
        <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 -rotate-45 translate-x-8 -translate-y-8" />
        <CardHeader className="grid md:grid-cols-[100px_1fr] gap-6 items-start p-8">
          <div className="relative w-[100px] h-[100px] border border-primary/20 p-1 bg-black shrink-0 overflow-hidden">
            <Image
              src={subject.identity.avatarUrl || `https://i.pravatar.cc/150?u=${subject.id}`}
              alt=""
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              sizes="100px"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-mono text-primary/60 tracking-[0.4em] uppercase">Node: {subject.id.substring(0, 8)}</span>
              {subject.professional.trainingPotential && (
                <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] rounded-none uppercase tracking-widest">HIGH POTENTIAL</Badge>
              )}
            </div>
            <CardTitle className="text-3xl italic font-black uppercase tracking-tighter text-white group-hover:text-primary transition-colors">{subject.identity.displayName}</CardTitle>
            <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500 font-mono uppercase tracking-tight">
              <MapPin className="w-3 h-3 text-primary" /> {subject.identity.location || 'Unknown Node'}
            </div>
            <p className="mt-4 text-[11px] text-zinc-400 font-mono uppercase leading-relaxed line-clamp-2 max-w-xl">{subject.identity.bio}</p>
          </div>
        </CardHeader>
        
        <CardContent className="px-8 pb-8 mt-auto">
          <div className="flex flex-wrap gap-2 items-center">
            <Cpu className="w-4 h-4 text-primary mr-2" />
            {featuredMetrics.map(metric => (
              <Badge key={metric} variant="outline" className="rounded-none border-zinc-800 bg-zinc-950 text-zinc-500 text-[10px] uppercase font-mono">{metric}</Badge>
            ))}
             <ArrowUpRight className="ml-auto w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none h-48">
          <div className="p-8 flex gap-8">
            <Skeleton className="w-[100px] h-[100px] bg-zinc-800 rounded-none" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-4 w-32 bg-zinc-800" />
              <Skeleton className="h-8 w-64 bg-zinc-800" />
              <Skeleton className="h-4 w-full bg-zinc-800" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default function SubjectsPage() {
  const firestore = useFirestore();
  
  const subjectsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'subjects'), orderBy('identity.displayName')) : null,
    [firestore]
  );
  
  const { data: subjects, isLoading, error } = useCollection<Subject>(subjectsQuery);

  return (
    <div className="min-h-screen bg-background matrix-grid selection:bg-primary/30 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 border-l-4 border-primary pl-8 py-4">
          <div className="flex items-center gap-3 text-primary mb-4 animate-pulse">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-[0.5em]">Subject Node Registry // Uplink Stable</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white">
            Matrix <span className="text-primary">Directory</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-500 font-mono uppercase tracking-tight mt-6 leading-relaxed">
            Quantified human nodes broadcasting high-fidelity professional signals for expert AI model synchronization.
          </p>
        </div>

        {isLoading && <LoadingSkeleton />}

        {error && (
          <div className="p-12 border border-destructive/20 bg-destructive/5 text-center">
            <ServerCrash className="w-12 h-12 mx-auto text-destructive" />
            <h3 className="mt-4 text-xl font-black italic uppercase text-destructive">Signal Lost</h3>
            <p className="text-destructive/60 font-mono text-xs uppercase mt-2">Could not retrieve node data from the network.</p>
            <p className="text-[10px] text-destructive/40 mt-8 font-mono">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="space-y-8">
            {subjects && subjects.length > 0 ? (
              subjects.map((subject) => (
                <SubjectCard key={subject.id} subject={subject} />
              ))
            ) : (
               <div className="p-20 border border-zinc-800 bg-zinc-900/40 text-center">
                  <p className="text-zinc-500 font-mono text-lg uppercase">No nodes currently broadcasting.</p>
                  <Button asChild variant="link" className="mt-4 text-primary font-black italic uppercase tracking-widest text-xs">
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
