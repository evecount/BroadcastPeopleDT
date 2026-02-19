'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Database, 
  Search, 
  BrainCircuit, 
  Activity, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Cpu
} from 'lucide-react';
import Link from 'next/link';

const PARTNERSHIP_MODELS = [
  {
    title: "Expert-in-the-Loop Validation",
    description: "Connect with high-potential models to validate synthetic data and refine model reasoning in specialized domains like VFX, Bio-Strat, and Quantum Ops.",
    icon: BrainCircuit,
    color: "text-primary"
  },
  {
    title: "High-Fidelity Dataset Access",
    description: "License structured professional signals extracted from our global network of experts. Clean, verified, and modality-specific data for RLHF.",
    icon: Database,
    color: "text-accent"
  },
  {
    title: "Custom Node Recruitment",
    description: "Need a specific expertise baseline? We use our Digital Archaeology engine to locate and quantify subjects with exact metric requirements.",
    icon: Search,
    color: "text-blue-500"
  }
];

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* HERO: The Data Solution */}
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-3 px-3 py-1 border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary uppercase tracking-[0.4em]">
            <Activity className="w-4 h-4 animate-pulse" /> Partnership Protocol // Enterprise Uplink
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white">
            Fuel the <span className="text-primary">Expert</span> AI Era.
          </h1>
          <p className="text-xl text-zinc-500 font-mono uppercase tracking-tight leading-relaxed max-w-2xl">
            Access the world's first repository of quantified human domain expertise. We provide high-fidelity data signals for the training of specialized expert models.
          </p>
          <div className="pt-6">
            <Button size="lg" className="h-16 px-12 text-xl font-black italic rounded-none bg-primary text-black hover:bg-white transition-all">
              REQUEST SYSTEM ACCESS
            </Button>
          </div>
        </div>

        {/* METRICS: System Capacity */}
        <div className="grid md:grid-cols-3 gap-10">
          {PARTNERSHIP_MODELS.map((model, i) => (
            <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none p-8 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 -rotate-45 translate-x-10 -translate-y-10 group-hover:bg-primary/10 transition-colors" />
              <model.icon className={`w-10 h-10 ${model.color} mb-6 group-hover:scale-110 transition-transform`} />
              <CardTitle className="text-2xl font-black italic uppercase text-white mb-4">{model.title}</CardTitle>
              <p className="text-xs font-mono uppercase text-zinc-500 leading-relaxed">
                {model.description}
              </p>
            </Card>
          ))}
        </div>

        {/* SECTION: The Protocol Advantage */}
        <div className="grid lg:grid-cols-2 gap-20 items-center border-t border-zinc-800 pt-20">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase text-white tracking-tighter">
              Why Ingest Our <span className="text-primary">Signals</span>?
            </h2>
            <div className="space-y-6">
              <div className="flex gap-6">
                <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Verified Data Pedigree</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Our models are quantified via multi-modal verification. No low-fidelity noise—only expert-grade signal.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <Layers className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Broadcasting Compatibility</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Data is structured using our proprietary broadcasting protocol, ensuring seamless integration with your RAG or RLHF pipelines.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <Cpu className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Continuous Metric Sync</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Access live streams of active intent. Understand what tools and workflows are defining the frontier of mastery today.</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="bg-zinc-900/60 border-zinc-800 p-10 rounded-none relative">
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2">
                 <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] rounded-none px-3 uppercase tracking-widest font-black italic">
                   B2B Inquiry
                 </Badge>
              </div>
              <h3 className="text-3xl font-black italic uppercase text-white tracking-tight">Initialize Partnership Sync</h3>
              <p className="text-xs font-mono text-zinc-400 uppercase leading-relaxed">
                Provide your requirements and our Analyst Agents will identify the optimal model baseline for your project.
              </p>
              <div className="space-y-4 pt-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-primary uppercase">Project Domain</span>
                  <div className="p-3 bg-black border border-zinc-800 text-zinc-500 text-xs font-mono">e.g., Computer Vision, LLM Fine-tuning...</div>
                </div>
                <Button className="w-full bg-primary text-black hover:bg-white h-12 font-black italic uppercase tracking-widest rounded-none">
                  INITIATE SYSTEM SYNC
                </Button>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
