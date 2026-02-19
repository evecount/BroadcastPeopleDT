'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Mic, 
  Video, 
  Loader2, 
  ShieldCheck, 
  Database, 
  Layers, 
  Signal,
  ArrowRight
} from 'lucide-react';
import { extractProfileAction } from '@/app/actions';

type SignalModality = 'TEXT' | 'AUDIO' | 'VIDEO';

export default function OnboardingPage() {
  const router = useRouter();
  const [textInput, setTextInput] = useState('');
  const [audioInput, setAudioInput] = useState('');
  const [videoInput, setVideoInput] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'ERROR'>('IDLE');
  
  const handleAIExtraction = async (
    modality: SignalModality,
    input: { url?: string, name?: string }
  ) => {
    setIsExtracting(true);
    setStatus('SCANNING');
    try {
      // Pass the modality to the server action
      const result = await extractProfileAction(input, modality as any);
      if (result.success && result.data) {
        localStorage.setItem('onboarding_draft', JSON.stringify(result.data));
        router.push('/onboarding/review');
      } else {
        console.error("Extraction failed:", result.error);
        setStatus('ERROR');
      }
    } catch (e) {
      console.error(e);
      setStatus('ERROR');
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* HEADER: Protocol Baseline */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary animate-pulse">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-[0.5em]">Protocol: Initialization // Modality Scan</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white">
            Initialize <span className="text-primary">Signal</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-500 font-mono uppercase tracking-tight leading-relaxed">
            Quantify your expertise across primary data modalities. Establishing a baseline allows your unique professional shape to be indexed for expert AI model training.
          </p>
        </div>

        {/* VALUE PROP: Commercial Data Alignment */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-zinc-900/50 border-zinc-800 rounded-none p-6 border-l-4 border-l-primary">
            <div className="flex gap-4 items-start">
              <Database className="w-6 h-6 text-primary shrink-0" />
              <div className="space-y-2">
                <h4 className="text-[10px] font-black italic uppercase tracking-widest text-primary">Dataset Eligibility</h4>
                <p className="text-xs font-mono text-zinc-400 leading-relaxed uppercase">
                  Verified metrics quantify your domain-specific proof-of-work, qualifying you as a primary data node for specialized expert training.
                </p>
              </div>
            </div>
          </Card>
          <Card className="bg-zinc-900/50 border-zinc-800 rounded-none p-6 border-l-4 border-l-accent">
            <div className="flex gap-4 items-start">
              <Layers className="w-6 h-6 text-accent shrink-0" />
              <div className="space-y-2">
                <h4 className="text-[10px] font-black italic uppercase tracking-widest text-accent">Capitalize on Mastery</h4>
                <p className="text-xs font-mono text-zinc-400 leading-relaxed uppercase">
                  Convert proprietary workflows and domain-specific history into commercial signals. Monetize your professional latency.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="text" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900/50 h-16 rounded-none p-1 border border-zinc-800">
            <TabsTrigger value="text" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black">
              <FileText className="w-4 h-4 mr-2" />
              Text Signals
            </TabsTrigger>
            <TabsTrigger value="audio" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-accent data-[state=active]:text-black">
              <Mic className="w-4 h-4 mr-2" />
              Audio Signals
            </TabsTrigger>
            <TabsTrigger value="video" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Video className="w-4 h-4 mr-2" />
              Video Signals
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: TEXT SIGNALS */}
          <TabsContent value="text">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-primary">
              <CardHeader className="p-10 pb-4">
                  <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Cognitive Metric Extraction</CardTitle>
                  <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Ingest URLs, blogs, or documentation nodes to quantify software mastery and logic-based domain metrics.
                  </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('TEXT', { url: textInput }); }} className="space-y-6">
                      <div className="space-y-3">
                          <Label htmlFor="text-input" className="text-[10px] uppercase tracking-[0.3em] text-primary">Text Feed Source URL</Label>
                          <Input 
                              id="text-input" 
                              placeholder="Enter URL (Portfolio, Documentation, Repo...)" 
                              className="bg-black border-zinc-800 rounded-none h-14 font-mono text-lg focus:border-primary"
                              value={textInput}
                              onChange={e => setTextInput(e.target.value)}
                              disabled={isExtracting}
                          />
                      </div>
                      <Button type="submit" className="w-full bg-primary text-black hover:bg-white h-14 font-black italic uppercase tracking-widest rounded-none transition-all" disabled={isExtracting || !textInput}>
                          {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />ANALYZING TEXT FEED...</> : 'EXTRACT TEXT METRICS'}
                      </Button>
                  </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: AUDIO SIGNALS */}
          <TabsContent value="audio">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-accent">
              <CardHeader className="p-10 pb-4">
                <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Vocal & Communication Scan</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Quantify expertise from podcasts, lectures, or interview nodes. Extracting domain-specific communication metrics.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6">
                <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('AUDIO', { url: audioInput }); }} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="audio-input" className="text-[10px] uppercase tracking-[0.3em] text-accent">Audio Feed Source URL</Label>
                    <Input 
                      id="audio-input" 
                      placeholder="Enter Audio Link (Podcast, Interview, Lecture...)" 
                      className="bg-black border-zinc-800 rounded-none h-14 font-mono text-lg focus:border-accent"
                      value={audioInput}
                      onChange={e => setAudioInput(e.target.value)}
                      disabled={isExtracting}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-accent text-black hover:bg-white h-14 font-black italic uppercase tracking-widest rounded-none transition-all" disabled={isExtracting || !audioInput}>
                      {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />ANALYZING AUDIO FEED...</> : 'EXTRACT AUDIO METRICS'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: VIDEO SIGNALS */}
          <TabsContent value="video">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-blue-600">
              <CardHeader className="p-10 pb-4">
                <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Visual & Physical Metric Ingestion</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Quantify hardware mastery, physical gear usage, and spatial expertise from showreels or recorded output.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6">
                <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('VIDEO', { url: videoInput }); }} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="video-input" className="text-[10px] uppercase tracking-[0.3em] text-blue-500">Video Feed Source URL</Label>
                    <Input 
                      id="video-input" 
                      placeholder="Enter Video Link (YouTube, Vimeo, Showreel...)" 
                      className="bg-black border-zinc-800 rounded-none h-14 font-mono text-lg focus:border-blue-600"
                      value={videoInput}
                      onChange={e => setVideoInput(e.target.value)}
                      disabled={isExtracting}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 text-white hover:bg-white hover:text-black h-14 font-black italic uppercase tracking-widest rounded-none transition-all" disabled={isExtracting || !videoInput}>
                     {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />ANALYZING VIDEO FEED...</> : 'EXTRACT VIDEO METRICS'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>

        <AnimatePresence>
          {status === 'ERROR' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-8 border border-red-900/50 bg-red-950/20 text-center"
            >
              <p className="text-red-500 font-black italic uppercase tracking-widest">Feed Synchronization Failure</p>
              <p className="text-zinc-500 text-xs font-mono uppercase mt-2">Could not establish a high-fidelity metric baseline from this source.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
