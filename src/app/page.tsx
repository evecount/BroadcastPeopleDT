'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { 
  Radio, 
  Zap, 
  Cpu, 
  Fingerprint, 
  ArrowUpRight,
  Binary,
  BrainCircuit,
  TrendingUp,
  Signal,
  Info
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

export default function BroadcastHome() {
  return (
    <div className="min-h-screen bg-background matrix-grid">
      <section className="pt-24 pb-16 px-6 text-center border-b border-primary/10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono animate-pulse uppercase tracking-widest">
            <Radio className="w-3 h-3" /> Broadcast Uplink: Stable
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter">
            <span className="text-primary">Broadcast</span> <span className="text-white">People</span>
          </h1>
          <p className="text-xl text-muted-foreground font-mono uppercase max-w-2xl mx-auto">
            Quantifying human domain expertise as high-fidelity data. Train expert models and capitalize on your unique human metrics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button asChild size="lg" className="h-16 px-10 text-xl font-black italic rounded-none bg-primary hover:bg-white hover:text-black transition-all">
              <Link href="/onboarding">QUANTIFY SELF</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-16 px-10 text-xl font-black italic rounded-none border-primary text-primary hover:bg-primary/10 transition-all">
              <Link href="/creators">SCAN SIGNALS</Link>
            </Button>
          </div>

          {/* Technical Definition Callout */}
          <div className="mt-12 p-4 border border-primary/20 bg-primary/5 max-w-2xl mx-auto text-left flex gap-4 items-start">
            <Info className="w-5 h-5 text-primary shrink-0 mt-1" />
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Technical Protocol: Why "Broadcast"?</h4>
              <p className="text-[11px] font-mono leading-relaxed opacity-80">
                In Machine Learning, <span className="text-white font-bold">broadcasting</span> describes how arrays with different shapes are made compatible for arithmetic operations. We broadcast your unique human "data shape"—your expertise—to make it compatible with the high-dimensional requirements of expert AI model training.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 text-left">
            <Card className="bg-zinc-900/50 border border-zinc-800 rounded-none p-6">
              <BrainCircuit className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-bold uppercase mb-2 text-white">Expert Signals</h3>
              <p className="text-xs text-muted-foreground font-mono">Your specialized knowledge (Nuke, Unreal, Lab Ops) is quantified into high-fidelity datasets for expert model training.</p>
            </Card>
            <Card className="bg-zinc-900/50 border border-zinc-800 rounded-none p-6">
              <TrendingUp className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold uppercase mb-2 text-white">Monetize Intent</h3>
              <p className="text-xs text-muted-foreground font-mono">Stop looking for jobs. Broadcast a signal specifying your exact tools and intent. Let the high-value projects find your metrics.</p>
            </Card>
            <Card className="bg-zinc-900/50 border border-zinc-800 rounded-none p-6">
              <Binary className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="font-bold uppercase mb-2 text-white">High-Def Credits</h3>
              <p className="text-xs text-muted-foreground font-mono">AI-powered recovery of your professional history. We turn dead portfolio sites into verified proof of domain mastery.</p>
            </Card>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-black italic uppercase mb-8 tracking-widest text-primary/80 flex items-center gap-4">
          <Signal className="w-6 h-6" /> Live Intent Streams
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                  <CardTitle className="text-2xl italic uppercase mt-1 text-white">{pulse.intent.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-sm leading-relaxed opacity-80 border-l-2 border-primary/20 pl-4 text-zinc-300">
                  {pulse.intent.payload}
                </p>
              </CardContent>
              <CardFooter className="bg-primary/5 border-t border-primary/10 flex justify-between items-center py-4">
                 <div className="flex items-center gap-4">
                    <Fingerprint className="w-4 h-4 text-primary/40" />
                    <Cpu className="w-4 h-4 text-primary/40" />
                 </div>
                 <Button variant="ghost" className="text-primary hover:text-white uppercase font-black italic text-xs tracking-widest gap-2 group-hover:bg-primary group-hover:text-black">
                   ESTABLISH SYNC <ArrowUpRight className="w-4 h-4" />
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
