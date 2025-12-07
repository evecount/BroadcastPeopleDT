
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
  X, Plus, Save, Cpu, Layers, Video, ArrowRight 
} from 'lucide-react';

// This will be created in the next step
// import { createCreatorAction } from '@/app/actions'; 

export default function ReviewPage() {
  const router = useRouter();
  const [data, setData] = useState<Creator | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // 1. LOAD THE DRAFT (From LocalStorage)
  useEffect(() => {
    const draft = localStorage.getItem('onboarding_draft');
    if (draft) {
      try {
        const parsedData = JSON.parse(draft);
        // Ensure all arrays exist to prevent runtime errors
        if (!parsedData.stack.hardware) parsedData.stack.hardware = [];
        if (!parsedData.stack.software) parsedData.stack.software = [];
        if (!parsedData.stack.aiModels) parsedData.stack.aiModels = [];
        if (!parsedData.portfolio) parsedData.portfolio = [];
        setData(parsedData);
      } catch (e) {
        console.error("Corrupt draft data", e);
        router.push('/onboarding');
      }
    } else {
      // If no data, send them back to start
      // router.push('/onboarding');
      console.warn('No onboarding draft found. You may want to redirect.');
    }
  }, [router]);

  if (!data) return <div className="min-h-screen bg-black text-white flex items-center justify-center p-10 text-center text-zinc-500">Loading Console... Make sure you have completed the extraction step.</div>;

  // --- HELPER FUNCTIONS FOR EDITING ---
  
  const updateIdentity = (field: keyof Creator['identity'], value: string) => {
    if (!data) return;
    setData({ 
      ...data, 
      identity: { ...data.identity, [field]: value } 
    });
  };

  const removeTag = (section: 'stack', subField: 'hardware' | 'software' | 'aiModels', itemToRemove: string) => {
    if (!data) return;
    
    const currentArray = data[section][subField] || [];
    const newArray = currentArray.filter((i: string) => i !== itemToRemove);
    
    setData({
      ...data,
      [section]: {
        ...data[section],
        [subField]: newArray
      }
    });
  };

  const addTag = (section: 'stack', subField: 'hardware' | 'software' | 'aiModels') => {
    const newVal = prompt(`Add new ${subField.slice(0, -1)}:`);
    if (!newVal || !data) return;

    const currentArray = data[section][subField] || [];
    
    setData({
      ...data,
      [section]: {
        ...data[section],
        [subField]: [...currentArray, newVal]
      }
    });
  };

  // --- SUBMISSION HANDLER ---
  const handleFinalize = async () => {
    setIsSaving(true);
    alert("Saving profile... (Next step: implement createCreatorAction to save to Firestore)");
    // try {
    //   // Call the Server Action to write to Firestore
    //   const result = await createCreatorAction(data);
      
    //   if (result.success) {
    //     // Clear draft and go to dashboard
    //     localStorage.removeItem('onboarding_draft');
    //     router.push('/dashboard'); 
    //   } else {
    //     alert("Save failed: " + result.error);
    //   }
    // } catch (e) {
    //   console.error(e);
    //   alert("System Error");
    // } finally {
    //   setIsSaving(false);
    // }
    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-amber-500">Review & Signal Check</h1>
            <p className="text-zinc-400">Confirm the extracted data before broadcasting.</p>
          </div>
          <Button 
            onClick={handleFinalize} 
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6 h-auto"
          >
            {isSaving ? 'Establishing Uplink...' : 'Initialize Profile'} <ArrowRight className="ml-2" />
          </Button>
        </div>

        {/* SECTION 1: IDENTITY */}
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

        {/* SECTION 2: THE STACK (The Critical Part) */}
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
            
            {/* HARDWARE */}
            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">Hardware</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.hardware?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-zinc-700 text-zinc-300">
                    {item}
                    <button onClick={() => removeTag('stack', 'hardware', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('stack', 'hardware')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

            <Separator className="bg-zinc-800" />

            {/* SOFTWARE */}
            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">Software</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.software?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-blue-900/50 bg-blue-950/20 text-blue-200">
                    {item}
                    <button onClick={() => removeTag('stack', 'software', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('stack', 'software')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

            <Separator className="bg-zinc-800" />

            {/* AI MODELS */}
            <div>
              <Label className="text-zinc-400 text-xs uppercase tracking-wider mb-2 block">AI Models & Agents</Label>
              <div className="flex flex-wrap gap-2">
                {data.stack.aiModels?.map((item, i) => (
                  <Badge key={i} variant="outline" className="pl-3 pr-1 py-1 border-purple-900/50 bg-purple-950/20 text-purple-200">
                    {item}
                    <button onClick={() => removeTag('stack', 'aiModels', item)} className="ml-2 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button 
                  variant="ghost" size="sm" 
                  onClick={() => addTag('stack', 'aiModels')}
                  className="h-7 text-xs border border-dashed border-zinc-700 text-zinc-500"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* SECTION 3: RECOVERED PORTFOLIO */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="text-green-500" /> Recovered Credits
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.portfolio?.map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-black/40 rounded-lg border border-zinc-800">
                {/* Fake Thumbnail if none exists */}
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
            ))}
             <p className="text-xs text-zinc-500 text-center pt-2">
               *You can add more recent projects later from your Dashboard.
             </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

    