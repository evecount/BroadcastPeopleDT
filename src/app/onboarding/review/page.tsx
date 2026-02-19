'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Subject } from '@/lib/schemas/subject';
import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  X, Plus, Loader2, Cpu, Video, ArrowRight, Activity
} from 'lucide-react';

import { saveSubjectAction } from '@/app/actions'; 
import { useUser } from '@/firebase';

export default function ReviewPage() {
  const router = useRouter();
  const [data, setData] = useState<Subject | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    const draft = localStorage.getItem('onboarding_draft');
    if (draft) {
      try {
        const parsedData = JSON.parse(draft);
        // Ensure default structures exist
        if (!parsedData.metrics) parsedData.metrics = { cognitive: [], physical: [], synthetic: [] };
        if (!parsedData.legacyData) parsedData.legacyData = [];
        if (!parsedData.professional) parsedData.professional = { category: 'LOGIC_FLOW' };
        setData(parsedData);
      } catch (e) {
        console.error("Corrupt draft data", e);
        router.push('/onboarding');
      }
    } else {
      router.push('/onboarding');
    }
  }, [router]);
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/onboarding');
    }
  }, [user, isUserLoading, router]);

  if (!data || isUserLoading || !user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-10 text-center text-zinc-500">
        <Loader2 className="w-8 h-8 animate-spin mr-4" />
        <p className="font-mono uppercase tracking-widest">Establishing Uplink & Validating Identity...</p>
      </div>
    );
  }

  const updateIdentity = (field: keyof Subject['identity'], value: string) => {
    if (!data) return;
    setData({ 
      ...data, 
      identity: { ...data.identity, [field]: value } 
    });
  };

  const removeMetric = (subField: keyof Subject['metrics'], itemToRemove: string) => {
    if (!data) return;
    const currentArray = data.metrics[subField] || [];
    const newArray = currentArray.filter((i: string) => i !== itemToRemove);
    setData({
      ...data,
      metrics: { ...data.metrics, [subField]: newArray }
    });
  };

  const addMetric = (subField: keyof Subject['metrics']) => {
    const newVal = window.prompt(`Add new ${subField} metric:`);
    if (!newVal || !data) return;
    const currentArray = data.metrics[subField] || [];
    setData({
      ...data,
      metrics: { ...data.metrics, [subField]: [...currentArray, newVal] }
    });
  };
  
  const handleFinalize = async () => {
    if (!data || !user) return;
    setIsSaving(true);
    try {
      const result = await saveSubjectAction(data, user.uid);
      if (result.success) {
        localStorage.removeItem('onboarding_draft');
        router.push(`/creators/${result.subjectId}`); 
      } else {
        alert("Sync failed: " + result.error);
      }
    } catch (e) {
      console.error(e);
      alert("A system error occurred during synchronization.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 selection:bg-primary/30">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-primary">Metric Review</h1>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Confirm quantified signals before broadcasting to Matrix.</p>
          </div>
          <Button 
            onClick={handleFinalize} 
            disabled={isSaving}
            className="bg-primary text-black hover:bg-white font-black italic uppercase text-lg px-8 py-6 h-auto w-full sm:w-auto rounded-none transition-all duration-300"
          >
            {isSaving ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />SYNCING NODE...</> : <>INITIALIZE BROADCAST <ArrowRight className="ml-2" /></>}
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="bg-zinc-900/50 border-zinc-800 rounded-none">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-300">Identity Protocol</CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-zinc-500">Subject Name</Label>
                  <Input 
                    value={data.identity.displayName} 
                    onChange={(e) => updateIdentity('displayName', e.target.value)}
                    className="bg-black border-zinc-800 rounded-none font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-zinc-500">Matrix Handle</Label>
                  <Input 
                    value={data.identity.signature || ''} 
                    onChange={(e) => updateIdentity('signature', e.target.value)}
                    placeholder="@node_id"
                    className="bg-black border-zinc-800 rounded-none font-mono"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-zinc-500">Domain Narrative / Bio</Label>
                  <Textarea 
                    value={data.identity.bio || ''} 
                    onChange={(e) => updateIdentity('bio', e.target.value)}
                    className="bg-black border-zinc-800 rounded-none min-h-[100px] font-mono text-sm"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-zinc-800 rounded-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-300">
                  <Cpu className="w-4 h-4 text-primary" /> The Metric Matrix
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Cognitive Metrics */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-zinc-500 text-[10px] uppercase tracking-[0.3em]">Cognitive (Software/Mental)</Label>
                    <Button variant="ghost" size="sm" onClick={() => addMetric('cognitive')} className="h-6 text-[10px] uppercase font-bold text-primary">Add Signal</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.metrics.cognitive.map((item, i) => (
                      <Badge key={i} variant="outline" className="rounded-none border-primary/20 bg-primary/5 text-primary py-1 px-3">
                        {item}
                        <button onClick={() => removeMetric('cognitive', item)} className="ml-2 hover:text-white"><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Physical Metrics */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-zinc-500 text-[10px] uppercase tracking-[0.3em]">Physical (Hardware/Gear)</Label>
                    <Button variant="ghost" size="sm" onClick={() => addMetric('physical')} className="h-6 text-[10px] uppercase font-bold text-accent">Add Signal</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.metrics.physical.map((item, i) => (
                      <Badge key={i} variant="outline" className="rounded-none border-accent/20 bg-accent/5 text-accent py-1 px-3">
                        {item}
                        <button onClick={() => removeMetric('physical', item)} className="ml-2 hover:text-white"><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Synthetic Metrics */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-zinc-500 text-[10px] uppercase tracking-[0.3em]">Synthetic (AI Models/Agents)</Label>
                    <Button variant="ghost" size="sm" onClick={() => addMetric('synthetic')} className="h-6 text-[10px] uppercase font-bold text-blue-500">Add Signal</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.metrics.synthetic.map((item, i) => (
                      <Badge key={i} variant="outline" className="rounded-none border-blue-500/20 bg-blue-500/5 text-blue-400 py-1 px-3">
                        {item}
                        <button onClick={() => removeMetric('synthetic', item)} className="ml-2 hover:text-white"><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-zinc-900/50 border-zinc-800 rounded-none border-l-primary border-l-4">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary">Training Potential</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-[10px] font-mono text-zinc-500 uppercase leading-relaxed">
                  AI analysis of your proof-of-work history indicates high alignment for expert model training in <span className="text-white">{data.professional.category}</span>.
                </p>
                <div className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-black italic uppercase tracking-widest text-primary">Signal Verified</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-zinc-800 rounded-none">
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-zinc-300">Recovered Fragments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.legacyData && data.legacyData.length > 0 ? data.legacyData.map((item, i) => (
                  <div key={i} className="p-3 border border-zinc-800 bg-black/40">
                    <h4 className="text-[11px] font-bold text-zinc-200 truncate">{item.title}</h4>
                    <p className="text-[9px] font-mono text-zinc-500 uppercase mt-1">Fragment Origin: {item.metricType || 'Historical'}</p>
                  </div>
                )) : <p className="text-[10px] font-mono text-zinc-600 uppercase">No historical fragments recovered.</p>}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
