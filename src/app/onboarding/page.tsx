// src/app/onboarding/page.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // For that cinematic reveal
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
import { Search, History, ArrowRight, CheckCircle2, AlertCircle, Loader2, Globe } from 'lucide-react';
import { checkWaybackAction, extractProfileAction } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function OnboardingPage() {
  const router = useRouter();
  const [liveUrl, setLiveUrl] = useState('');
  const [legacyUrl, setLegacyUrl] = useState('');
  const [detectiveQuery, setDetectiveQuery] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'FOUND' | 'ERROR'>('IDLE');
  const [snapshotData, setSnapshotData] = useState<{ url: string; date: string } | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [searchLinks, setSearchLinks] = useState< { text: string; url: string }[] >([]);


  // THE TIME MACHINE LOGIC
  const handleTimeTravel = async () => {
    if (!legacyUrl) return;
    setStatus('SCANNING');
    setSnapshotData(null);
    
    try {
      const result = await checkWaybackAction({ url: legacyUrl });
      
      if (result.success && result.archiveUrl) {
        const archiveUrl = result.archiveUrl;
        // Extract date from standard Wayback URL format: /web/YYYYMMDD...
        const dateMatch = archiveUrl.match(/\/web\/(\d{4})(\d{2})(\d{2})/);
        const formattedDate = dateMatch 
          ? `${dateMatch[3]}/${dateMatch[2]}/${dateMatch[1]}` 
          : 'an unknown date';

        setSnapshotData({ url: archiveUrl, date: formattedDate });
        setStatus('FOUND');
      } else {
        setStatus('ERROR');
      }
    } catch (e) {
      console.error(e);
      setStatus('ERROR');
    }
  };

  const handleAIExtraction = async () => {
    if (!snapshotData) return;
    setIsExtracting(true);

    try {
      const result = await extractProfileAction(snapshotData.url, 'LEGACY');

      if (result.success && result.data) {
        console.log("AI Gold:", result.data);
        localStorage.setItem('onboarding_draft', JSON.stringify(result.data));
        router.push('/onboarding/review');
      } else {
        console.error("Extraction failed:", result.error);
        alert(`Extraction failed: ${result.error}`);
      }
    } catch (e) {
      console.error(e);
      alert("A system error occurred during extraction.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleLiveScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!liveUrl) return;
    setIsExtracting(true);
    try {
        const result = await extractProfileAction(liveUrl, 'LIVE');
        if (result.success && result.data) {
            localStorage.setItem('onboarding_draft', JSON.stringify(result.data));
            router.push('/onboarding/review');
        } else {
            console.error("Extraction failed:", result.error);
            alert(`Extraction failed: ${result.error}`);
        }
    } catch(e) {
        console.error(e);
        alert("A system error occurred during extraction.");
    } finally {
        setIsExtracting(false);
    }
  }

  const generateSearchLinks = () => {
    if (!detectiveQuery) return;
    const query = encodeURIComponent(detectiveQuery);
    const platforms = ['vimeo.com', 'behance.net', 'artstation.com', 'github.com', 'tumblr.com'];
    const links = platforms.map(platform => ({
        text: `Search for "${detectiveQuery}" on ${platform}`,
        url: `https://www.google.com/search?q=${query}+site%3A${platform}`
    }));
    links.push({
        text: `Search for "${detectiveQuery}" from 2015-2019`,
        url: `https://www.google.com/search?q=${query}+2015..2019`
    });
    setSearchLinks(links);
  };


  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        
        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter text-amber-500">
            Initialize Signal
          </h1>
          <p className="text-zinc-400">
            Your history is part of your future. Let's retrieve it.
          </p>
        </div>

        <Tabs defaultValue="legacy" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-900">
            <TabsTrigger value="legacy" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
              <History className="w-4 h-4 mr-2" />
              Recover Legacy (Offline)
            </TabsTrigger>
            <TabsTrigger value="live" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Search className="w-4 h-4 mr-2" />
              Scan Live Portfolio
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: THE TIME MACHINE */}
          <TabsContent value="legacy">
            <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 mt-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="text-amber-500" />
                  The Time Machine
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Enter the URL of your lost portfolio, Behance, Vimeo, or blog. We'll search the Internet Archive for a snapshot.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                
                <div className="bg-zinc-800/50 p-4 rounded-lg border border-zinc-700">
                    <h3 className="text-amber-500 font-bold mb-2 flex items-center gap-2">
                        <Globe className="w-4 h-4" /> What can we recover?
                    </h3>
                    <ul className="text-sm text-zinc-400 space-y-1 list-disc pl-4">
                        <li>Old Websites (e.g., <em>yourname.com</em>)</li>
                        <li><strong>Behance / ArtStation</strong> Profiles</li>
                        <li><strong>Vimeo / YouTube</strong> Channels</li>
                        <li><strong>Tumblr / Blogspot</strong> Blogs</li>
                        <li className="text-zinc-600 italic">Facebook/LinkedIn are difficult, but worth a try.</li>
                    </ul>
                </div>

                <Accordion type="single" collapsible>
                    <AccordionItem value="help-find" className="border-b-0">
                        <AccordionTrigger className="text-zinc-400 hover:text-white hover:no-underline -mb-2">
                        I forgot my old URL. Can you help me find it?
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pt-4">
                        <Label htmlFor="detective-name">Enter your Name & Old Role</Label>
                        <div className="flex gap-2">
                            <Input 
                                placeholder="e.g. Alex Chen Editor" 
                                id="detective-name" 
                                className="bg-zinc-950 border-zinc-700"
                                value={detectiveQuery}
                                onChange={(e) => setDetectiveQuery(e.target.value)}
                            />
                            <Button variant="outline" onClick={generateSearchLinks}>
                                Generate Search Links
                            </Button>
                        </div>
                        {searchLinks.length > 0 && (
                            <div className="flex flex-col gap-2 pt-2">
                                {searchLinks.map((link, i) => (
                                    <a href={link.url} target="_blank" rel="noopener noreferrer" key={i} className="text-sm text-blue-400 hover:underline">
                                        {link.text} ↗
                                    </a>
                                ))}
                            </div>
                        )}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>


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

                {/* ANIMATED STATUS AREA */}
                <AnimatePresence mode='wait'>
                  
                  {status === 'SCANNING' && (
                    <motion.div 
                      key="scanning"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col items-center justify-center py-8 text-amber-500/80"
                    >
                      <Loader2 className="animate-spin h-8 w-8 text-amber-500 mb-4" />
                      <p className="font-mono text-sm">ACCESSING WAYBACK MACHINE API...</p>
                      <p className="font-mono text-xs text-zinc-500">Retrieving CDX Index...</p>
                    </motion.div>
                  )}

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
                            We found a working version of <strong>{legacyUrl}</strong> from <strong>{snapshotData.date}</strong>.
                          </p>
                          <p className="text-xs text-zinc-500 mt-1 break-all">
                            Source: {snapshotData.url}
                          </p>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handleAIExtraction}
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
                          The Wayback Machine doesn't have a record of this URL. Try a different domain or check the spelling.
                        </p>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: LIVE SCAN (Standard) */}
          <TabsContent value="live">
            <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 mt-4">
              <CardHeader>
                <CardTitle>Current Transmission</CardTitle>
                <CardDescription>
                  If your portfolio is currently online, enter it here. We will extract your current "Stack" and roles.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLiveScan} className="space-y-4">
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
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isExtracting}>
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
