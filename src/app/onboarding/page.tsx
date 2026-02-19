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
import { Search, History, ArrowRight, CheckCircle2, AlertCircle, Loader2, BrainCircuit, ShieldCheck, Database, Layers } from 'lucide-react';
import { checkWaybackAction, extractProfileAction } from '@/app/actions';

type ScanMode = 'LIVE' | 'LEGACY' | 'DETECTIVE';

export default function OnboardingPage() {
  const router = useRouter();
  const [liveUrl, setLiveUrl] = useState('');
  const [legacyUrl, setLegacyUrl] = useState('');
  const [detectiveQuery, setDetectiveQuery] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'FOUND' | 'ERROR'>('IDLE');
  const [snapshotData, setSnapshotData] = useState<{ url: string; date: string } | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  
  const handleAIExtraction = async (
    mode: ScanMode,
    input: { url?: string, name?: string }
  ) => {
    setIsExtracting(true);
    setStatus('SCANNING');
    try {
      const result = await extractProfileAction(input, mode);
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

  const handleTimeTravel = async () => {
    if (!legacyUrl) return;
    setStatus('SCANNING');
    setSnapshotData(null);
    
    const result = await checkWaybackAction({ url: legacyUrl });
    
    if (result.success && result.archiveUrl) {
      const archiveUrl = result.archiveUrl;
      const dateMatch = archiveUrl.match(/\/web\/(\d{4})(\d{2})(\d{2})/);
      const formattedDate = dateMatch 
        ? `${dateMatch[3]}/${dateMatch[2]}/${dateMatch[1]}` 
        : 'an unknown date';

      setSnapshotData({ url: archiveUrl, date: formattedDate });
      setStatus('FOUND');
    } else {
      setStatus('ERROR');
    }
  };
  
  return (
    <div className="min-h-screen bg-background matrix-grid py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* HEADER: Deep Tech Narrative */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary animate-pulse">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-[0.5em]">Protocol: Initialization // Metric Baseline</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white">
            Initialize <span className="text-primary">Signal</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-500 font-mono uppercase tracking-tight leading-relaxed">
            Quantifying your domain expertise as high-fidelity data signals. This baseline allows your unique professional shape to be indexed for expert AI model training and dataset population.
          </p>
        </div>

        {/* VALUE PROPOSITION: Dataset Explanation */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-zinc-900/50 border-zinc-800 rounded-none p-6 border-l-4 border-l-primary">
            <div className="flex gap-4 items-start">
              <Database className="w-6 h-6 text-primary shrink-0" />
              <div className="space-y-2">
                <h4 className="text-[10px] font-black italic uppercase tracking-widest text-primary">Dataset Eligibility</h4>
                <p className="text-xs font-mono text-zinc-400 leading-relaxed uppercase">
                  Verified metrics quantify your professional proof-of-work, qualifying your profile as a primary node for specialized expert training datasets.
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
                  Convert your proprietary workflows and domain-specific mastery into commercial signals. Let the matrix identify the synthetic value of your expertise.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="detective" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900/50 h-16 rounded-none p-1 border border-zinc-800">
            <TabsTrigger value="detective" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black">
              <BrainCircuit className="w-4 h-4 mr-2" />
              AI Detective
            </TabsTrigger>
            <TabsTrigger value="legacy" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-accent data-[state=active]:text-black">
              <History className="w-4 h-4 mr-2" />
              Legacy Recovery
            </TabsTrigger>
            <TabsTrigger value="live" className="rounded-none font-black italic uppercase text-[10px] tracking-widest data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Search className="w-4 h-4 mr-2" />
              Live Quantify
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: DETECTIVE MODE */}
          <TabsContent value="detective">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-primary">
              <CardHeader className="p-10 pb-4">
                  <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Cross-Matrix Deep Scan</CardTitle>
                  <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Uplink to public archives and professional indices to build a metric baseline from existing digital footprints.
                  </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('DETECTIVE', { name: detectiveQuery }); }} className="space-y-6">
                      <div className="space-y-3">
                          <Label htmlFor="detective-query" className="text-[10px] uppercase tracking-[0.3em] text-primary">Identity Query / Professional Name</Label>
                          <Input 
                              id="detective-query" 
                              name="detective-query"
                              placeholder="Enter full name or professional entity signature..." 
                              className="bg-black border-zinc-800 rounded-none h-14 font-mono text-lg focus:border-primary"
                              value={detectiveQuery}
                              onChange={e => setDetectiveQuery(e.target.value)}
                              disabled={isExtracting}
                          />
                      </div>
                      <Button type="submit" className="w-full bg-primary text-black hover:bg-white h-14 font-black italic uppercase tracking-widest rounded-none transition-all" disabled={isExtracting || !detectiveQuery}>
                          {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />ANALYZING SIGNAL...</> : 'ESTABLISH BASELINE'}
                      </Button>
                  </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: LEGACY RECOVERY */}
          <TabsContent value="legacy">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-accent">
              <CardHeader className="p-10 pb-4">
                <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Historical Signal Recovery</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Recover latent expertise metrics from inactive nodes, legacy repositories, or archived portfolio sites.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6 space-y-8">
                <div className="space-y-4">
                  <Label htmlFor="legacy-url" className="text-[10px] uppercase tracking-[0.3em] text-accent">Inactive Node URL</Label>
                  <div className="flex gap-4">
                    <Input 
                      id="legacy-url" 
                      placeholder="Enter URL of a historical or inactive professional node..." 
                      className="bg-black border-zinc-800 rounded-none h-14 font-mono focus:border-accent"
                      value={legacyUrl}
                      onChange={(e) => setLegacyUrl(e.target.value)}
                    />
                    <Button 
                      onClick={handleTimeTravel} 
                      disabled={status === 'SCANNING'}
                      className="bg-accent text-black hover:bg-white h-14 px-8 font-black italic uppercase tracking-widest rounded-none"
                    >
                      {status === 'SCANNING' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'SCAN ARCHIVE'}
                    </Button>
                  </div>
                </div>
                <AnimatePresence mode='wait'>
                  {status === 'FOUND' && snapshotData && (
                    <motion.div
                      key="found"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-accent/5 border border-accent/20 rounded-none p-8 space-y-6"
                    >
                      <div className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-accent mt-1 shrink-0" />
                        <div>
                          <h3 className="font-black italic uppercase text-accent tracking-tighter">Node Signal Located</h3>
                          <p className="text-[10px] font-mono uppercase text-zinc-400 mt-1">
                            Historical data baseline identified at <strong>{legacyUrl}</strong>. Node is ready for quantification.
                          </p>
                        </div>
                      </div>
                      <Button 
                        onClick={() => handleAIExtraction('LEGACY', { url: snapshotData.url })}
                        disabled={isExtracting}
                        className="w-full bg-accent text-black hover:bg-white h-14 font-black italic uppercase tracking-widest rounded-none"
                      >
                        {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />QUANTIFYING...</> : <>EXTRACT EXPERT METRICS <ArrowRight className="w-4 h-4 ml-2" /></>}
                      </Button>
                    </motion.div>
                  )}
                  {status === 'ERROR' && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-red-950/20 border border-red-900/50 rounded-none p-8 flex items-center gap-4"
                    >
                      <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                      <div>
                        <h3 className="font-black italic uppercase text-red-500 tracking-tighter">Signal Dead</h3>
                        <p className="text-[10px] font-mono uppercase text-zinc-500 mt-1">
                          The archive has no record of this node. Re-verify the URL or pivot to AI Detective scan mode.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: LIVE SCAN */}
          <TabsContent value="live">
            <Card className="bg-zinc-900/30 border-zinc-800 rounded-none text-zinc-100 mt-6 border-t-4 border-t-blue-600">
              <CardHeader className="p-10 pb-4">
                <CardTitle className="text-xl font-black italic uppercase tracking-tight text-white">Real-Time Transmission Scan</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Direct quantification of an active portfolio, repository, or project node to extract current professional metrics.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-6">
                <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('LIVE', { url: liveUrl }); }} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="live-url" className="text-[10px] uppercase tracking-[0.3em] text-blue-500">Active Node URL</Label>
                    <Input 
                      id="live-url" 
                      name="live-url"
                      placeholder="Enter URL of an active project or portfolio node..." 
                      className="bg-black border-zinc-800 rounded-none h-14 font-mono focus:border-blue-600"
                      value={liveUrl}
                      onChange={e => setLiveUrl(e.target.value)}
                      disabled={isExtracting}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 text-white hover:bg-white hover:text-black h-14 font-black italic uppercase tracking-widest rounded-none transition-all" disabled={isExtracting || !liveUrl}>
                     {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />EXTRACTING SIGNAL...</> : 'INITIATE LIVE SCAN'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
