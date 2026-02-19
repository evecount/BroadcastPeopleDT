'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { 
  Radio, 
  Cpu, 
  Fingerprint, 
  ArrowUpRight,
  Binary,
  BrainCircuit,
  TrendingUp,
  Signal,
  Layers
} from 'lucide-react';

const MOCK_PULSES = [
  {
    id: 'p1',
    status: 'ACTIVE',
    origin: { name: 'Model-72', avatarUrl: 'https://i.pravatar.cc/150?u=72' },
    intent: { title: 'Neural Compute Request', payload: 'Seeking distributed GPU clusters for synthetic soul generation. Alignment with expert motion metrics required.', value: 'COMMERCIAL' }
  },
  {
    id: 'p2',
    status: 'ACTIVE',
    origin: { name: 'Node-Alpha', avatarUrl: 'https://i.pravatar.cc/150?u=alpha' },
    intent: { title: 'Bio-Sync Collab', payload: 'Establishing a visual synthesis collective. Requires models with Nuke and Unreal Engine 5 metrics.', value: 'EXPERIMENTAL' }
  }
];

export default function BroadcastHome() {
  return (
    <div className="min-h-screen bg-background matrix-grid selection:bg-primary/30">
      <section className="pt-32 pb-24 px-6 text-center border-b border-primary/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-none border border-primary/20 bg-primary/5 text-sm font-mono animate-pulse uppercase tracking-[0.3em] text-primary">
            <Radio className="w-4 h-4" /> System Status: Online // Uplink Stable
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none">
            <span className="text-primary">Broadcast</span> <span className="text-white">People</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 font-mono uppercase max-w-3xl mx-auto tracking-tight leading-relaxed">
            Quantifying human domain expertise as high-fidelity data signals for the training of specialized expert AI models.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-10">
            <Button asChild size="lg" className="h-20 px-16 text-2xl font-black italic rounded-none bg-primary text-black hover:bg-white transition-all duration-300">
              <Link href="/onboarding">QUANTIFY METRICS</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-20 px-16 text-2xl font-black italic rounded-none border-primary text-primary hover:bg-primary/10 transition-all duration-300">
              <Link href="/creators">SCAN SIGNALS</Link>
            </Button>
          </div>

          <div className="mt-20 p-8 border border-primary/20 bg-primary/5 max-w-4xl mx-auto text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rotate-45 translate-x-16 -translate-y-16" />
            <div className="flex gap-8 items-start">
              <Layers className="w-10 h-10 text-primary shrink-0 mt-1 opacity-50" />
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-[0.4em] text-primary">Technical Protocol: Broadcasting</h4>
                <p className="text-base font-mono leading-relaxed text-zinc-300">
                  In Machine Learning, <span className="text-white font-bold">broadcasting</span> describes how arrays with different shapes are made compatible for arithmetic operations. We broadcast your unique human "data shape"—your domain expertise—to make it compatible with the high-dimensional requirements of expert AI model training.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left">
            <Card className="bg-zinc-900/40 border border-zinc-800 rounded-none p-10 hover:border-primary/30 transition-colors group">
              <BrainCircuit className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-widest mb-4 text-white text-base">Expert Signals</h3>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed uppercase">Specialized knowledge (Nuke, Unreal, Lab Ops) is quantified into structured datasets for model alignment.</p>
            </Card>
            <Card className="bg-zinc-900/40 border border-zinc-800 rounded-none p-10 hover:border-primary/30 transition-colors group">
              <TrendingUp className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-widest mb-4 text-white text-base">Monetize Intent</h3>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed uppercase">Broadcast a signal specifying tools and intent. Let high-dimensional projects align with your metrics.</p>
            </Card>
            <Card className="bg-zinc-900/40 border border-zinc-800 rounded-none p-10 hover:border-primary/30 transition-colors group">
              <Binary className="w-10 h-10 text-blue-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-widest mb-4 text-white text-base">Digital Archaeology</h3>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed uppercase">AI-powered recovery of professional history. Turning latent portfolio sites into verified data signals.</p>
            </Card>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-base font-bold uppercase mb-12 tracking-[0.5em] text-primary/60 flex items-center gap-6">
          <Signal className="w-6 h-6" /> Live Intent Streams // Active Pulses
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {MOCK_PULSES.map((pulse) => (
            <Card key={pulse.id} className="bg-zinc-900/40 border-zinc-800 hover:border-primary/50 transition-all duration-500 rounded-none group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-12 -translate-y-12" />
              <CardHeader className="flex flex-row items-center gap-8 p-10 pb-6">
                <div className="w-20 h-20 border border-primary/40 rounded-none p-1 overflow-hidden shrink-0 bg-black">
                  <img src={pulse.origin.avatarUrl} alt="" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-primary/60 tracking-[0.3em] uppercase truncate">{pulse.origin.name}</span>
                    <Badge className="bg-accent/10 text-accent border border-accent/20 text-xs rounded-none px-3 py-1 uppercase tracking-widest">{pulse.intent.value}</Badge>
                  </div>
                  <CardTitle className="text-2xl italic uppercase mt-3 text-white truncate font-black">{pulse.intent.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-10 py-6">
                <div className="border-l-2 border-primary/20 pl-8 py-2">
                  <p className="font-mono text-sm leading-relaxed text-zinc-400 uppercase tracking-tight">
                    {pulse.intent.payload}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="bg-primary/5 border-t border-primary/10 flex justify-between items-center px-10 py-8">
                 <div className="flex items-center gap-8 opacity-40">
                    <Fingerprint className="w-6 h-6 text-primary" />
                    <Cpu className="w-6 h-6 text-primary" />
                 </div>
                 <Button variant="ghost" className="text-primary hover:text-white uppercase font-black italic text-sm tracking-[0.2em] gap-4 group-hover:bg-primary group-hover:text-black transition-all duration-300 h-12 px-6">
                   ESTABLISH SYNC <ArrowUpRight className="w-5 h-5" />
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
