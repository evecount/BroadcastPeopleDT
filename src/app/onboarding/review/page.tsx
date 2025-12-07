
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Creator } from '@/lib/schemas/creator';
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
  X, Plus, Loader2, Cpu, Video, ArrowRight, User
} from 'lucide-react';

import { createCreatorAction } from '@/app/actions'; 
import { useUser } from '@/firebase';

export default function ReviewPage() {
  const router = useRouter();
  const [data, setData] = useState<Creator | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    const draft = localStorage.getItem('onboarding_draft');
    if (draft) {
      try {
        const parsedData = JSON.parse(draft);
        if (!parsedData.stack) parsedData.stack = {};
        if (!parsedData.stack.hardware) parsedData.stack.hardware = [];
        if (!parsedData.stack.software) parsedData.stack.software = [];
        if (!parsedData.stack.aiModels) parsedData.stack.aiModels = [];
        if (!parsedData.portfolio) parsedData.portfolio = [];
        if (!parsedData.professional) parsedData.professional = {};
        setData(parsedData);
      } catch (e) {
        console.error("Corrupt draft data", e);
        router.push('/onboarding');
      }
    } else {
      console.warn('No onboarding draft found. Redirecting.');
      router.push('/onboarding');
    }
  }, [router]);
  
  // --- AUTHENTICATION ---
  useEffect(() => {
    // If auth is done loading and there's still no user, redirect to login/onboarding
    if (!isUserLoading && !user) {
      console.warn("User not authenticated. Redirecting.");
      // In a real app, you might want a dedicated login page.
      // For now, we send them back to the start of the onboarding.
      router.push('/onboarding');
    }
  }, [user, isUserLoading, router]);

  if (!data || isUserLoading || !user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-10 text-center text-zinc-500">
        <Loader2 className="w-8 h-8 animate-spin mr-4" />
        <p>Loading Console & Authenticating User...</p>
      </div>
    );
  }

  const updateIdentity = (field: keyof Creator['identity'], value: string) => {
    if (!data) return;
    setData({ 
      ...data, 
      identity: { ...data.identity, [field]: value } 
    });
  };

  const removeTag = (subField: 'hardware' | 'software' | 'aiModels', itemToRemove: string) => {
    if (!data) return;
    
    const currentArray = data.stack[subField] || [];
    const newArray = currentArray.filter((i: string) => i !== itemToRemove);
    
    setData({
      ...data,
      stack: {
        ...data.stack,
        [subField]: newArray
      }
    });
  };

  const addTag = (subField: 'hardware' | 'software' | 'aiModels') => {
    const fieldName = subField.replace(/([A-Z])/g, ' $1').toLowerCase();
    const newVal = window.prompt(`Add new ${fieldName.slice(0, -1)}:`);
    if (!newVal || !data) return;

    const currentStack = data.stack || {};
    const currentArray = currentStack[subField] || [];
    
    setData({
      ...data,
      stack: {
        ...currentStack,
        [subField]: [...currentArray, newVal]
      }
    });
  };
  
  const handleFinalize = async () => {
    if (!data || !user) return;
    setIsSaving(true);
    try {
      const result = await createCreatorAction(data, user.uid);
      
      if (result.success) {
        localStorage.removeItem('onboarding_draft');
        router.push(`/creators/${result.creatorId}`); 
      } else {
        alert("Save failed: " + result.error);
      }
    } catch (e) {
      console.error(e);
      alert("A system error occurred during saving.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-amber-500">Review & Signal Check</h1>
            <p className="text-zinc-400">Confirm the extracted data before broadcasting.</p>
          </div>
          <Button 
            onClick={handleFinalize} 
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6 h-auto w-full sm:w-auto"
          >
            {isSaving ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Establishing Uplink...</> : <>Initialize Profile <ArrowRight className="ml-2" /></>}
          </Button>
        </div>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle>Identity</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Display Name</Label>
              <Input 
                value={data.identity.displayName} 
                onChange={(e) => updateIdentity('displayName', e.target.value)}
                className="bg-zinc-950 border-zinc-700"
              />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input 
                value={data.identity.location} 
                onChange={(e) => updateIdentity('location', e.target.value)}
                className="bg-zinc-950 border-zinc-700"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Bio / Vibe</Label>
              <Textarea 
                value={data.identity.bio || ''} 
                onChange={(e) => updateIdentity('bio', e.target.value)}
                className="bg-zinc-950 border-zinc-700 min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="text-blue-500" /> The Stack
            </CardTitle>
            <CardDescription>
              These are the tools you are searchable by. Ensure accuracy.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">Hardware</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.hardware?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-zinc-700 text-zinc-300">
                    {item}
                    <button onClick={() => removeTag('hardware', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('hardware')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

            <Separator className="bg-zinc-800" />

            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">Software</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.software?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-blue-900/50 bg-blue-950/20 text-blue-200">
                    {item}
                    <button onClick={() => removeTag('software', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('software')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

            <Separator className="bg-zinc-800" />

            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">AI Models & Agents</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.aiModels?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-purple-900/50 bg-purple-950/20 text-purple-200">
                    {item}
                    <button onClick={() => removeTag('aiModels', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('aiModels')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="text-green-500" /> Recovered Credits
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.portfolio?.length > 0 ? data.portfolio.map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-black/40 rounded-lg border border-zinc-800">
                <div className="w-24 h-16 bg-zinc-800 rounded flex-shrink-0 flex items-center justify-center text-xs text-zinc-600">
                  {item.title ? item.title.substring(0,3) : 'N/A'}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-zinc-200 truncate">{item.title}</h4>
                    {item.linkUrl && item.linkUrl.includes('archive.org') && (
                      <Badge variant="secondary" className="text-[10px] bg-amber-900/30 text-amber-500">
                        ARCHIVE
                      </Badge>
                    )}
                  </div>
                  {item.linkUrl && (
                    <a href={item.linkUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline truncate block">
                      {item.linkUrl}
                    </a>
                  )}
                  <div className="flex gap-2 mt-2">
                    {item.rolesPerformed?.map((role, r) => (
                      <span key={r} className="text-[10px] uppercase bg-zinc-800 px-2 py-0.5 rounded text-zinc-400">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )) : <p className="text-zinc-400 text-center">No portfolio items were recovered.</p>}
             <p className="text-xs text-zinc-500 text-center pt-2">
               *You can add more recent projects later from your Dashboard.
             </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
