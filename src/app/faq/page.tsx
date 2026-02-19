'use client';

import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { ShieldCheck, HelpCircle, Binary, Zap, Building2, UserCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MODEL_FAQ = [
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
  }
];

const ENTERPRISE_FAQ = [
  {
    question: "How do you source your expert data?",
    answer: "We use a proprietary 'Digital Archaeology' engine to verify professional proof-of-work across live and archived feeds. This ensures that every model in our directory is backed by verifiable historical mastery, not just self-reported claims."
  },
  {
    question: "What is the difference between Broadcast People and general labeling pools?",
    answer: "General pools (Scale, Appen) are task-based and generalist. Broadcast People is signal-based and specialized. We provide domain experts for high-stakes AI training where the model must understand complex technical workflows (e.g., Nuke composite logic, medical robotics, quantum computing)."
  },
  {
    question: "How is data structured for my training pipeline?",
    answer: "Our data signals are broadcasted using a standardized protocol that includes cognitive, physical, and synthetic metrics. This high-density structure is compatible with RAG architectures and expert RLHF workflows, allowing for immediate ingestion."
  },
  {
    question: "Do you offer custom recruitment?",
    answer: "Yes. If our current Model Directory does not meet your specific expertise requirements, our Detective Agent can be deployed to locate and quantify specific professional nodes globally."
  }
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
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

        <Tabs defaultValue="models" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-900/50 h-16 rounded-none p-1 border border-zinc-800">
            <TabsTrigger value="models" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black">
              <UserCircle className="w-4 h-4 mr-2" />
              For Expert Models
            </TabsTrigger>
            <TabsTrigger value="enterprise" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-accent data-[state=active]:text-black">
              <Building2 className="w-4 h-4 mr-2" />
              For AI Enterprises
            </TabsTrigger>
          </TabsList>

          <TabsContent value="models">
            <div className="mt-8 space-y-10">
               <Accordion type="single" collapsible className="w-full space-y-4">
                {MODEL_FAQ.map((item, i) => (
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
            </div>
          </TabsContent>

          <TabsContent value="enterprise">
            <div className="mt-8 space-y-10">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {ENTERPRISE_FAQ.map((item, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border border-zinc-800 bg-zinc-900/30 px-6 py-2 rounded-none">
                    <AccordionTrigger className="text-white hover:text-accent font-black italic uppercase tracking-tight text-left text-lg">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-400 font-mono text-sm uppercase leading-relaxed pt-4 border-t border-zinc-800/50 mt-2">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </TabsContent>
        </Tabs>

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
