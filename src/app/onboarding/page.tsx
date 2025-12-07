// src/app/onboarding/page.tsx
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
import { Search, History, ArrowRight, CheckCircle2, AlertCircle, Loader2, Globe, BrainCircuit } from 'lucide-react';
import { checkWaybackAction, extractProfileAction } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
        alert(`Extraction failed: ${result.error}`);
        setStatus('ERROR');
      }
    } catch (e) {
      console.error(e);
      alert("A system error occurred during extraction.");
      setStatus('ERROR');
    } finally {
      setIsExtracting(false);
    }
  };


  // Legacy URL check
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
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter text-amber-500">
            Initialize Signal
          </h1>
          <p className="text-zinc-400">
            Your history is part of your future. Let's retrieve it.
          </p>
        </div>

        <Tabs defaultValue="detective" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900">
            <TabsTrigger value="detective" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BrainCircuit className="w-4 h-4 mr-2" />
              AI Detective
            </TabsTrigger>
            <TabsTrigger value="legacy" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
              <History className="w-4 h-4 mr-2" />
              Legacy Site
            </TabsTrigger>
            <TabsTrigger value="live" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Search className="w-4 h-4 mr-2" />
              Live Site
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: DETECTIVE MODE */}
          <TabsContent value="detective">
            <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 mt-4">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <BrainCircuit className="text-purple-500" />
                      AI Detective Mode
                  </CardTitle>
                  <CardDescription className="text-zinc-400">
                      Enter a name, an old company, or a topic. Our AI will perform a deep search across public archives to build a profile.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('DETECTIVE', { name: detectiveQuery }); }} className="space-y-4">
                      <div className="space-y-2">
                          <Label htmlFor="detective-query">Enter Your Name or Query</Label>
                          <Input 
                              id="detective-query" 
                              name="detective-query"
                              placeholder="e.g. Stephen Hawking or 'Gwen Lim Motion and Still'" 
                              className="bg-zinc-950 border-zinc-700 h-12 text-base"
                              value={detectiveQuery}
                              onChange={e => setDetectiveQuery(e.target.value)}
                              disabled={isExtracting}
                          />
                      </div>
                      <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 h-12" disabled={isExtracting || !detectiveQuery}>
                          {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Investigating...</> : 'Find My Legacy'}
                      </Button>
                  </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: TIME MACHINE */}
          <TabsContent value="legacy">
            <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 mt-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="text-amber-500" />
                  The Time Machine
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Enter the URL of a lost portfolio, Behance, Vimeo, or blog. We'll search the Internet Archive.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="legacy-url">Paste the Link (Profile or Website)</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="legacy-url" 
                      placeholder="e.g., behance.net/your_old_profile" 
                      className="bg-zinc-950 border-zinc-700"
                      value={legacyUrl}
                      onChange={(e) => setLegacyUrl(e.target.value)}
                    />
                    <Button 
                      onClick={handleTimeTravel} 
                      disabled={status === 'SCANNING'}
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      {status === 'SCANNING' ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Scanning...</> : 'Search Archive'}
                    </Button>
                  </div>
                </div>
                <AnimatePresence mode='wait'>
                  {status === 'FOUND' && snapshotData && (
                    <motion.div
                      key="found"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-green-950/30 border border-green-900 rounded-lg p-4 flex flex-col gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-green-400">Snapshot Located</h3>
                          <p className="text-sm text-zinc-300">
                            We found a version of <strong>{legacyUrl}</strong> from <strong>{snapshotData.date}</strong>.
                          </p>
                        </div>
                      </div>
                      <Button 
                        onClick={() => handleAIExtraction('LEGACY', { url: snapshotData.url })}
                        disabled={isExtracting}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                      >
                        {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Extracting...</> : <>Extract Credits & Skills <ArrowRight className="w-4 h-4 ml-2" /></>}
                      </Button>
                    </motion.div>
                  )}
                  {status === 'ERROR' && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-red-950/30 border border-red-900 rounded-lg p-4 flex items-center gap-3"
                    >
                      <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-red-400">No Archive Found</h3>
                        <p className="text-sm text-zinc-300">
                          The archive doesn't have this URL. Try the AI Detective mode instead.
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
            <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 mt-4">
              <CardHeader>
                <CardTitle>Current Transmission</CardTitle>
                <CardDescription>
                  If your portfolio is online now, enter it here. We will extract your current "Stack" and roles.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e) => { e.preventDefault(); handleAIExtraction('LIVE', { url: liveUrl }); }} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="live-url">Portfolio URL</Label>
                    <Input 
                      id="live-url" 
                      name="live-url"
                      placeholder="e.g., vimeo.com/username or yoursite.com" 
                      className="bg-zinc-950 border-zinc-700"
                      value={liveUrl}
                      onChange={e => setLiveUrl(e.target.value)}
                      disabled={isExtracting}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isExtracting || !liveUrl}>
                     {isExtracting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Scanning...</> : 'Scan & Build Profile'}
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
