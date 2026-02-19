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
  Cpu,
  Target,
  BarChart4
} from 'lucide-react';
import Link from 'next/link';

const PARTNERSHIP_MODELS = [
  {
    title: "Expert-in-the-Loop (EITL)",
    description: "Sync with top-tier models to validate synthetic datasets and provide expert RLHF for domain-specific models (VFX, Bio-Tech, Coding).",
    icon: BrainCircuit,
    color: "text-primary"
  },
  {
    title: "High-Fidelity Signal Licensing",
    description: "License structured professional metrics for training foundational expert agents. Clean, verified, and modality-specific data streams.",
    icon: Database,
    color: "text-accent"
  },
  {
    title: "Bespoke Node Recruitment",
    description: "Seeking a specific expertise baseline? We use our Digital Archaeology engine to locate and quantify subjects with exact metric requirements.",
    icon: Search,
    color: "text-blue-500"
  }
];

const CASE_STUDIES = [
  {
    industry: "Generative Video",
    need: "High-density cinematography metrics to train motion consistency.",
    result: "Deployed 50+ RED Cinema experts for frame-by-frame validation."
  },
  {
    industry: "Specialized LLMs",
    need: "Verification of proprietary software logic (Nuke, Unreal).",
    result: "Structured 200+ developer workflows into training datasets."
  }
];

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* HERO: The Data Solution */}
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-3 px-3 py-1 border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary uppercase tracking-[0.4em]">
            <Activity className="w-4 h-4 animate-pulse" /> Partnership Protocol // Enterprise Uplink
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white">
            Fuel the <span className="text-primary">Expert</span> AI Era.
          </h1>
          <p className="text-xl text-zinc-500 font-mono uppercase tracking-tight leading-relaxed max-w-2xl">
            Acquire high-fidelity human expertise to train, validate, and refine specialized expert models. We bridge the gap between raw data and domain mastery.
          </p>
          <div className="pt-6 flex flex-wrap gap-4">
            <Button size="lg" className="h-16 px-12 text-xl font-black italic rounded-none bg-primary text-black hover:bg-white transition-all">
              REQUEST DATA ACCESS
            </Button>
            <Button asChild variant="outline" size="lg" className="h-16 px-12 text-xl font-black italic rounded-none border-zinc-800 text-zinc-500 hover:text-white transition-all">
              <Link href="/faq">VIEW PROTOCOLS</Link>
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

        {/* SECTION: Competitive Advantage */}
        <div className="grid lg:grid-cols-2 gap-20 items-center border-t border-zinc-800 pt-20">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase text-white tracking-tighter">
              The Broadcast <span className="text-primary">Advantage</span>
            </h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <Target className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Niche Signal Density</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Unlike general labeling pools (Scale, Appen), we specialize in high-stakes professional domain expertise. We don't identify dogs; we identify Nuke compositor logic.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <BarChart4 className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Verified Data Pedigree</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Every model in the Matrix is verified through our Digital Archaeology engine. We provide the proof-of-work history alongside the metrics.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <Layers className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Broadcasting Compatibility</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Data is structured using our proprietary broadcasting protocol, ensuring it's ready for immediate ingestion into your training pipeline.</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="bg-zinc-900/60 border-zinc-800 p-10 rounded-none relative">
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2">
                 <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] rounded-none px-3 uppercase tracking-widest font-black italic">
                   B2B Inquiry Portal
                 </Badge>
              </div>
              <h3 className="text-3xl font-black italic uppercase text-white tracking-tight">Sync With the Matrix</h3>
              <p className="text-xs font-mono text-zinc-400 uppercase leading-relaxed">
                Define your expertise requirements and our agents will assemble a batch of quantified models for synchronization.
              </p>
              <div className="space-y-6 pt-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-primary uppercase">Training Domain</span>
                  <div className="p-3 bg-black border border-zinc-800 text-zinc-500 text-xs font-mono">e.g., VFX, Bio-Informatics, Advanced Coding...</div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-primary uppercase">Modality Required</span>
                  <div className="p-3 bg-black border border-zinc-800 text-zinc-500 text-xs font-mono">e.g., RLHF, Synthetic Data Validation...</div>
                </div>
                <Button className="w-full bg-primary text-black hover:bg-white h-12 font-black italic uppercase tracking-widest rounded-none">
                  INITIATE SYSTEM SYNC
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* TESTIMONIALS / CASE STUDIES */}
        <div className="grid md:grid-cols-2 gap-10 pt-10">
          {CASE_STUDIES.map((study, i) => (
            <div key={i} className="p-10 border border-zinc-800 bg-zinc-900/20 space-y-4">
              <h4 className="text-xs font-black italic uppercase tracking-widest text-primary">Protocol Success: {study.industry}</h4>
              <div className="space-y-2">
                <p className="text-sm text-white font-bold uppercase">Need: {study.need}</p>
                <p className="text-xs font-mono text-zinc-500 uppercase">Result: {study.result}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
