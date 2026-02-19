'use client';

import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { ShieldCheck, HelpCircle, Binary, Zap } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: "What does 'Broadcasting' mean in this context?",
    answer: "Broadcasting is an ML term for making arrays with different shapes compatible for operations. In our network, we broadcast your unique human 'expertise shape'—your skills, workflows, and domain history—to make it compatible with the high-dimensional training requirements of expert AI agents."
  },
  {
    question: "How is my expertise quantified into 'Metrics'?",
    answer: "Our Quantifier AI flow ingests your professional footprint (text, audio, video feeds) and categorizes it into Cognitive (software/logic), Physical (hardware/gear), and Synthetic (AI tool usage) metrics. This creates a high-density data signal that represents your domain mastery."
  },
  {
    question: "What is 'Dataset Eligibility'?",
    answer: "Expert AI models require high-fidelity, verified human data to reach production-grade performance. By establishing a metric baseline, you qualify as a potential data node for specialized training sets. High-potential models are prioritized for commercial data acquisition requests."
  },
  {
    question: "How do I monetize my professional signal?",
    answer: "Once your metrics are quantified and indexed in the Model Directory, companies seeking domain-specific expertise can initiate a 'Sync' request. These requests are often commercial, allowing you to monetize your professional latency as a resource for AI validation and training."
  },
  {
    question: "Is my personal data exposed in the Matrix?",
    answer: "We focus on quantifying 'expertise metrics' rather than personal identities. While your professional signature is public, your proprietary workflows and latent brain data remain private until you explicitly authorize a high-dimensional sync with a partner."
  }
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-6 text-center">
          <div className="inline-flex items-center gap-3 text-primary">
            <HelpCircle className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-[0.5em]">Protocol: Information // FAQ</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white">
            Matrix <span className="text-primary">Intelligence</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-zinc-500 font-mono uppercase tracking-tight leading-relaxed">
            Understanding the technical infrastructure of expertise broadcasting and model alignment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pb-8">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-none border-l-4 border-l-primary">
            <Binary className="w-6 h-6 text-primary mb-4" />
            <h4 className="text-[10px] font-black italic uppercase tracking-widest text-primary mb-2">Technical Baseline</h4>
            <p className="text-xs font-mono text-zinc-400 uppercase leading-relaxed">
              We translate human experience into structured data signals compatible with transformer-based architectures.
            </p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-none border-l-4 border-l-accent">
            <ShieldCheck className="w-6 h-6 text-accent mb-4" />
            <h4 className="text-[10px] font-black italic uppercase tracking-widest text-accent mb-2">Verified Proof</h4>
            <p className="text-xs font-mono text-zinc-400 uppercase leading-relaxed">
              Every metric in the Matrix is backed by professional proof-of-work recovered from live or historical feeds.
            </p>
          </div>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border border-zinc-800 bg-zinc-900/30 px-6 py-2 rounded-none">
              <AccordionTrigger className="text-white hover:text-primary font-black italic uppercase tracking-tight text-left text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-zinc-400 font-mono text-sm uppercase leading-relaxed pt-4 border-t border-zinc-800/50 mt-2">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-20 pt-10 border-t border-zinc-800 text-center">
          <p className="text-xs font-mono uppercase text-zinc-600 mb-6">Still have architectural questions?</p>
          <div className="flex justify-center gap-4">
             <Zap className="w-4 h-4 text-primary" />
             <span className="text-[10px] font-black italic uppercase tracking-[0.2em] text-primary">Direct Uplink Available for Elite Nodes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
