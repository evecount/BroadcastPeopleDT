'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { 
  Activity, 
  Zap, 
  Cpu, 
  Fingerprint, 
  ArrowUpRight,
  Binary,
  BrainCircuit,
  TrendingUp
} from 'lucide-react';

const MOCK_PULSES = [
  {
    id: 'p1',
    status: 'ACTIVE',
    origin: { name: 'Subject-72', avatarUrl: 'https://i.pravatar.cc/150?u=72' },
    intent: { title: 'Neural Compute Request', payload: 'Seeking distributed GPU clusters for synthetic soul generation.', value: 'COMMERCIAL' }
  },
  {
    id: 'p2',
    status: 'ACTIVE',
    origin: { name: 'Node-Alpha', avatarUrl: 'https://i.pravatar.cc/150?u=alpha' },
    intent: { title: 'Bio-Sync Collab', payload: 'Establishing a visual synthesis collective. Requires subjects with Nuke and Unreal metrics.', value: 'EXPERIMENTAL' }
  }
];

export default function MatrixFeed() {
  return (
    <div className="min-h-screen bg-background matrix-grid">
      <section className="pt-24 pb-16 px-6 text-center border-b border-primary/10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono animate-pulse">
            <Activity className="w-3 h-3" /> MATRIX UPLINK: STABLE
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-primary">
            Human <span className="text-white">Matrix</span>
          </h1>
          <p className="text-xl text-muted-foreground font-mono uppercase max-w-2xl mx-auto">
            Quantifying human potential. Training expert models. Your expertise is the ultimate dataset.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button asChild size="lg" className="h-16 px-10 text-xl font-black italic rounded-none bg-primary hover:bg-white hover:text-black transition-all">
              <Link href="/onboarding">QUANTIFY SELF</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-16 px-10 text-xl font-black italic rounded-none border-primary text-primary hover:bg-primary/10 transition-all">
              <Link href="/creators">SCAN SUBJECTS</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="p-4 bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-2">
              <BrainCircuit className="w-8 h-8 text-accent" />
              <span className="font-bold text-sm uppercase">Train Models</span>
              <p className="text-xs text-muted-foreground">Expert brain data for specialized AI.</p>
            </div>
            <div className="p-4 bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <span className="font-bold text-sm uppercase">Earn Metrics</span>
              <p className="text-xs text-muted-foreground">Monetize your professional signal.</p>
            </div>
            <div className="p-4 bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-2">
              <Binary className="w-8 h-8 text-blue-500" />
              <span className="font-bold text-sm uppercase">Quantify Intent</span>
              <p className="text-xs text-muted-foreground">Broadcast high-fidelity requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {MOCK_PULSES.map((pulse) => (
          <Card key={pulse.id} className="bg-card/50 border-primary/20 hover:border-primary/50 transition-all rounded-none group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 -rotate-45 translate-x-8 -translate-y-8" />
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="w-12 h-12 border-2 border-primary rounded-none p-0.5 overflow-hidden">
                <img src={pulse.origin.avatarUrl} alt="" className="w-full h-full object-cover grayscale contrast-125" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary/50 tracking-widest uppercase">{pulse.origin.name}</span>
                  <Badge className="bg-accent text-accent-foreground text-[10px] rounded-none px-2">{pulse.intent.value}</Badge>
                </div>
                <CardTitle className="text-2xl italic uppercase mt-1">{pulse.intent.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-sm leading-relaxed opacity-80 border-l-2 border-primary/20 pl-4">
                {pulse.intent.payload}
              </p>
            </CardContent>
            <CardFooter className="bg-primary/5 border-t border-primary/10 flex justify-between items-center py-4">
               <div className="flex items-center gap-4">
                  <Fingerprint className="w-4 h-4 text-primary/40" />
                  <Cpu className="w-4 h-4 text-primary/40" />
               </div>
               <Button variant="ghost" className="text-primary hover:text-white uppercase font-black italic text-xs tracking-widest gap-2">
                 ESTABLISH SYNC <ArrowUpRight className="w-4 h-4" />
               </Button>
            </CardFooter>
          </Card>
        ))}
      </main>
    </div>
  );
}
