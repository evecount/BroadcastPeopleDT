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
    <div className="min-h-screen bg-background matrix-grid py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-32">
        
        {/* HERO: The Data Solution */}
        <div className="max-w-5xl space-y-10">
          <div className="inline-flex items-center gap-4 px-4 py-2 border border-primary/20 bg-primary/5 text-xs font-mono text-primary uppercase tracking-[0.4em]">
            <Activity className="w-5 h-5 animate-pulse" /> Partnership Protocol // Enterprise Uplink
          </div>
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white">
            Fuel the <span className="text-primary">Expert</span> AI Era.
          </h1>
          <p className="text-2xl text-zinc-500 font-mono uppercase tracking-tight leading-relaxed max-w-4xl">
            Acquire high-fidelity human expertise to train, validate, and refine specialized expert models. We bridge the gap between raw data and domain mastery.
          </p>
          <div className="pt-10 flex flex-wrap gap-6">
            <Button size="lg" className="h-20 px-16 text-2xl font-black italic rounded-none bg-primary text-black hover:bg-white transition-all">
              REQUEST DATA ACCESS
            </Button>
            <Button asChild variant="outline" size="lg" className="h-20 px-16 text-2xl font-black italic rounded-none border-zinc-800 text-zinc-500 hover:text-white transition-all">
              <Link href="/faq">VIEW PROTOCOLS</Link>
            </Button>
          </div>
        </div>

        {/* METRICS: System Capacity */}
        <div className="grid md:grid-cols-3 gap-12">
          {PARTNERSHIP_MODELS.map((model, i) => (
            <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none p-10 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-12 -translate-y-12 group-hover:bg-primary/10 transition-colors" />
              <model.icon className={`w-12 h-12 ${model.color} mb-8 group-hover:scale-110 transition-transform`} />
              <CardTitle className="text-3xl font-black italic uppercase text-white mb-6">{model.title}</CardTitle>
              <p className="text-sm font-mono uppercase text-zinc-500 leading-relaxed">
                {model.description}
              </p>
            </Card>
          ))}
        </div>

        {/* SECTION: Competitive Advantage */}
        <div className="grid lg:grid-cols-2 gap-24 items-center border-t border-zinc-800 pt-32">
          <div className="space-y-12">
            <h2 className="text-5xl font-black italic uppercase text-white tracking-tighter">
              The Broadcast <span className="text-primary">Advantage</span>
            </h2>
            <div className="space-y-10">
              <div className="flex gap-8">
                <Target className="w-10 h-10 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="text-lg font-bold uppercase text-white tracking-widest">Niche Signal Density</h4>
                  <p className="text-sm font-mono text-zinc-500 uppercase leading-relaxed">Unlike general labeling pools (Scale, Appen), we specialize in high-stakes professional domain expertise. We don't identify dogs; we identify Nuke compositor logic.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <BarChart4 className="w-10 h-10 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="text-lg font-bold uppercase text-white tracking-widest">Verified Data Pedigree</h4>
                  <p className="text-sm font-mono text-zinc-500 uppercase leading-relaxed">Every model in the Matrix is verified through our Digital Archaeology engine. We provide the proof-of-work history alongside the metrics.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <Layers className="w-10 h-10 text-primary shrink-0" />
                <div className="space-y-2">
                  <h4 className="text-lg font-bold uppercase text-white tracking-widest">Broadcasting Compatibility</h4>
                  <p className="text-sm font-mono text-zinc-500 uppercase leading-relaxed">Data is structured using our proprietary broadcasting protocol, ensuring it's ready for immediate ingestion into your training pipeline.</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="bg-zinc-900/60 border-zinc-800 p-16 rounded-none relative">
            <div className="space-y-10 relative z-10">
              <div className="flex items-center gap-4">
                 <Badge className="bg-primary/10 text-primary border-primary/20 text-xs rounded-none px-4 py-1.5 uppercase tracking-widest font-black italic">
                   B2B Inquiry Portal
                 </Badge>
              </div>
              <h3 className="text-4xl font-black italic uppercase text-white tracking-tight">Sync With the Matrix</h3>
              <p className="text-sm font-mono text-zinc-400 uppercase leading-relaxed">
                Define your expertise requirements and our agents will assemble a batch of quantified models for synchronization.
              </p>
              <div className="space-y-8 pt-6">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-primary uppercase">Training Domain</span>
                  <div className="p-5 bg-black border border-zinc-800 text-zinc-500 text-sm font-mono uppercase">e.g., VFX, Bio-Informatics, Advanced Coding...</div>
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-mono text-primary uppercase">Modality Required</span>
                  <div className="p-5 bg-black border border-zinc-800 text-zinc-500 text-sm font-mono uppercase">e.g., RLHF, Synthetic Data Validation...</div>
                </div>
                <Button className="w-full bg-primary text-black hover:bg-white h-16 text-xl font-black italic uppercase tracking-widest rounded-none">
                  INITIATE SYSTEM SYNC
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* TESTIMONIALS / CASE STUDIES */}
        <div className="grid md:grid-cols-2 gap-12 pt-16">
          {CASE_STUDIES.map((study, i) => (
            <div key={i} className="p-12 border border-zinc-800 bg-zinc-900/20 space-y-6">
              <h4 className="text-sm font-black italic uppercase tracking-widest text-primary">Protocol Success: {study.industry}</h4>
              <div className="space-y-3">
                <p className="text-lg text-white font-bold uppercase leading-tight">Need: {study.need}</p>
                <p className="text-sm font-mono text-zinc-500 uppercase leading-relaxed">Result: {study.result}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
