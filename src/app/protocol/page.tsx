'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Binary, 
  Layers, 
  Cpu, 
  Database, 
  Zap, 
  ShieldCheck, 
  ArrowRight,
  Target,
  BarChart3,
  Network,
  Activity
} from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const DATA_TAXONOMY = [
  {
    category: "Cognitive Metrics",
    signals: ["Proprietary Software Logic", "Mental Frameworks", "Workflow Heuristics"],
    utility: "Fine-tuning LLMs for specialized technical reasoning."
  },
  {
    category: "Physical Metrics",
    signals: ["Hardware Kinematics", "Laboratory Protocol Mastery", "Spatial Logic"],
    utility: "Training robotics and computer vision models for high-stakes environments."
  },
  {
    category: "Synthetic Metrics",
    signals: ["Prompt Latency", "Model Orchestration", "Dataset Curation Patterns"],
    utility: "Validating agentic AI behavior and improving multi-model synthesis."
  }
];

const COMPARISON_DATA = [
  {
    feature: "Sourcing Model",
    competitors: "Gig-economy generalists (Scale/Appen)",
    broadcast: "Quantified Domain Experts (Models)"
  },
  {
    feature: "Signal Density",
    competitors: "Low (Basic labeling, RLHF)",
    broadcast: "High (Multi-modal metric extraction)"
  },
  {
    feature: "Specialization",
    competitors: "Horizontal / Broad",
    broadcast: "Vertical / Niche (e.g., Nuke, Bio-Informatics)"
  },
  {
    feature: "Integration",
    competitors: "Raw Datasets",
    broadcast: "RAG-Ready High-Fidelity Signals"
  }
];

export default function ProtocolPage() {
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* HERO: Technical Specification */}
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-3 px-3 py-1 border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary uppercase tracking-[0.4em]">
            <Binary className="w-4 h-4 animate-spin-slow" /> Protocol Specification // v2.5.0
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white">
            The Data <span className="text-primary">Signal</span> Matrix.
          </h1>
          <p className="text-xl text-zinc-500 font-mono uppercase tracking-tight leading-relaxed max-w-2xl">
            Technical documentation for the ingestion and alignment of human domain expertise into expert AI training pipelines.
          </p>
        </div>

        {/* SECTION: The Taxonomy */}
        <div className="space-y-12">
          <div className="flex items-center gap-4 border-b border-primary/10 pb-6">
            <Layers className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Expertise <span className="text-primary">Taxonomy</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {DATA_TAXONOMY.map((item, i) => (
              <Card key={i} className="bg-zinc-900/40 border-zinc-800 rounded-none p-8 hover:border-primary/50 transition-all duration-500">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-lg font-black italic uppercase text-primary">{item.category}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Extracted Signals</p>
                    <div className="flex flex-wrap gap-2">
                      {item.signals.map(s => <Badge key={s} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-400 text-[9px] uppercase font-mono">{s}</Badge>)}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Training Utility</p>
                    <p className="text-xs font-mono text-zinc-300 uppercase leading-relaxed">{item.utility}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SECTION: Competitor Analysis (The Edge) */}
        <div className="space-y-12 border-t border-zinc-800 pt-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div className="space-y-4">
               <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">The <span className="text-primary">Signal</span> Edge</h2>
               <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Comparative analysis vs. Horizontal Labeling Pools (Scale/Appen)</p>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20 rounded-none px-4 py-1 uppercase font-black italic tracking-widest">Precision Over Volume</Badge>
          </div>
          
          <div className="border border-zinc-800 bg-zinc-900/20">
            <Table>
              <TableHeader className="bg-zinc-900/50">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-primary font-black italic uppercase tracking-widest text-[10px]">Metric Property</TableHead>
                  <TableHead className="text-zinc-500 font-black italic uppercase tracking-widest text-[10px]">Generalist Pools (Scale/Appen)</TableHead>
                  <TableHead className="text-white font-black italic uppercase tracking-widest text-[10px]">Broadcast People Matrix</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {COMPARISON_DATA.map((row, i) => (
                  <TableRow key={i} className="border-zinc-800 hover:bg-primary/5 transition-colors">
                    <TableCell className="font-bold text-zinc-300 text-xs uppercase tracking-tight py-6">{row.feature}</TableCell>
                    <TableCell className="text-zinc-500 text-xs font-mono uppercase italic">{row.competitors}</TableCell>
                    <TableCell className="text-primary text-xs font-black uppercase tracking-widest italic">{row.broadcast}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* SECTION: Integration Protocols */}
        <div className="grid lg:grid-cols-2 gap-20 items-start border-t border-zinc-800 pt-20">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase text-white tracking-tighter">Integration <span className="text-primary">Protocols</span></h2>
            <div className="space-y-8">
              <div className="flex gap-6 group">
                <Network className="w-8 h-8 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">RAG-Ready Context Injection</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Our signals are delivered as structured JSON-Schema objects with associated vector embeddings, allowing for immediate Retrieval-Augmented Generation integration.</p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <Activity className="w-8 h-8 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase text-white tracking-widest">Expert-Verified RLHF</h4>
                  <p className="text-xs font-mono text-zinc-500 uppercase leading-relaxed">Go beyond binary "good/bad" labels. Our Models provide multi-dimensional qualitative feedback based on deep technical domain mastery.</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="bg-zinc-900/60 border-zinc-800 p-10 rounded-none relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary group-hover:h-2 transition-all" />
            <div className="space-y-6 relative z-10">
              <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">Request <span className="text-primary">Dataset</span> Sample</h3>
              <p className="text-xs font-mono text-zinc-400 uppercase leading-relaxed">
                Analyze a subset of our high-fidelity metrics for your specific training vertical.
              </p>
              <div className="space-y-4 pt-4">
                <div className="p-4 bg-black border border-zinc-800 space-y-2">
                  <span className="text-[9px] font-mono text-primary uppercase tracking-widest">Target Vertical</span>
                  <div className="text-zinc-400 text-xs font-mono">e.g. VISUAL_SYNTH / Nuke Workflow Data</div>
                </div>
                <Button className="w-full bg-primary text-black hover:bg-white h-12 font-black italic uppercase tracking-widest rounded-none transition-all">
                  INITIATE PROTOCOL SYNC
                </Button>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
