'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import type { Model } from '@/lib/schemas/model';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    MapPin, 
    ServerCrash, 
    Cpu, 
    Wrench,
    Bot,
    Activity,
    Binary,
    ShieldCheck,
    Radio
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function ModelSkeleton() {
    return (
        <div className="container mx-auto px-6 py-20 space-y-12">
            <Skeleton className="h-80 w-full bg-zinc-900 rounded-none" />
            <div className="grid lg:grid-cols-3 gap-12">
                <Skeleton className="h-[500px] bg-zinc-900 rounded-none" />
                <Skeleton className="h-[500px] lg:col-span-2 bg-zinc-900 rounded-none" />
            </div>
        </div>
    );
}

export default function ModelPage() {
    const params = useParams();
    const id = params.id as string;
    const firestore = useFirestore();

    const modelRef = useMemoFirebase(
      () => (firestore && id ? doc(firestore, 'models', id) : null),
      [firestore, id]
    );

    const { data: model, isLoading, error } = useDoc<Model>(modelRef);

    if (isLoading) return <ModelSkeleton />;

    if (error) {
        return (
             <div className="min-h-screen bg-black flex items-center justify-center p-12 text-center">
                <div className="space-y-8">
                    <ServerCrash className="w-20 h-20 mx-auto text-destructive" />
                    <h3 className="text-5xl font-black italic uppercase text-destructive">Node Offline</h3>
                    <p className="text-zinc-500 font-mono uppercase text-sm tracking-widest">Uplink failure. Identity signal could not be located.</p>
                </div>
            </div>
        );
    }
    
    if (!model) notFound();
    
    const { identity, professional, metrics, intent, legacyData } = model;

    return (
        <div className="min-h-screen bg-background matrix-grid py-24 px-6">
            <div className="max-w-6xl mx-auto space-y-16">
                
                {/* HERO: Model Identity */}
                <Card className="bg-zinc-900/50 border-zinc-800 rounded-none p-12 md:p-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 -rotate-45 translate-x-20 -translate-y-20" />
                    <div className="flex flex-col md:flex-row items-start gap-12">
                        <div className="relative w-56 h-56 border-2 border-primary/20 p-2 bg-black shrink-0 overflow-hidden shadow-2xl">
                            <Image
                                src={identity.avatarUrl || `https://i.pravatar.cc/256?u=${id}`}
                                alt=""
                                fill
                                className="object-cover grayscale"
                                sizes="224px"
                            />
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-center gap-6">
                                <span className="text-xs font-mono text-primary/60 tracking-[0.4em] uppercase">Status: Streaming</span>
                                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs rounded-none px-4 py-1.5 uppercase tracking-widest font-black italic">
                                    {professional.category}
                                </Badge>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white leading-none">{identity.displayName}</h1>
                            <div className="flex items-center gap-3 text-sm text-zinc-500 font-mono uppercase tracking-tight">
                                <MapPin className="w-5 h-5 text-primary" /> {identity.location}
                            </div>
                            <p className="text-xl text-zinc-400 font-mono uppercase leading-relaxed max-w-3xl">{identity.bio}</p>
                            
                            {intent?.isActive && (
                                <div className="mt-10 p-6 bg-primary/5 border border-primary/20 inline-flex items-center gap-6 group">
                                    <Radio className="w-6 h-6 text-primary animate-pulse" />
                                    <div className="space-y-2">
                                        <p className="text-xs font-black italic uppercase tracking-widest text-primary">Live Intent Pulse</p>
                                        <p className="text-sm font-mono uppercase text-white">{intent.message}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>

                <div className="grid lg:grid-cols-3 gap-16">
                    {/* LEFT: Metrics */}
                    <div className="space-y-12">
                        <Card className="bg-zinc-900/40 border-zinc-800 rounded-none p-10">
                            <CardHeader className="p-0 mb-8">
                                <CardTitle className="text-sm font-black italic uppercase tracking-[0.3em] text-zinc-300 flex items-center gap-4">
                                    <Binary className="w-5 h-5 text-primary" /> The Metric Matrix
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 space-y-10">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-3">
                                        <Wrench className="w-4 h-4"/> Cognitive Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        {metrics.cognitive.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-xs uppercase font-mono py-1.5 px-4">{m}</Badge>)}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-3">
                                        <Cpu className="w-4 h-4"/> Physical Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        {metrics.physical.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-xs uppercase font-mono py-1.5 px-4">{m}</Badge>)}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-500 flex items-center gap-3">
                                        <Bot className="w-4 h-4"/> Synthetic Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        {metrics.synthetic.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-xs uppercase font-mono py-1.5 px-4">{m}</Badge>)}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-zinc-900/40 border-zinc-800 rounded-none p-10 border-l-4 border-l-primary">
                            <h4 className="text-xs font-black italic uppercase tracking-widest text-primary mb-4 flex items-center gap-3">
                                <ShieldCheck className="w-5 h-5" /> Training Potential
                            </h4>
                            <p className="text-xs font-mono uppercase text-zinc-500 leading-relaxed">
                                This model is qualified for high-dimensional sync. Data signals indicate priority alignment for {professional.category} training protocols.
                            </p>
                        </Card>
                    </div>

                    {/* RIGHT: Data Fragments (Legacy) */}
                    <div className="lg:col-span-2 space-y-12">
                        <div className="flex items-center gap-6 border-b border-primary/10 pb-8">
                            <Activity className="w-8 h-8 text-primary" />
                            <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">Recovered <span className="text-primary">Signals</span></h2>
                        </div>
                        
                        {legacyData && legacyData.length > 0 ? (
                            <div className="grid md:grid-cols-2 gap-8">
                                {legacyData.map((item, i) => (
                                    <Card key={i} className="bg-zinc-900/30 border-zinc-800 rounded-none p-8 group hover:border-primary/50 transition-all duration-300">
                                        <div className="flex items-center justify-between mb-6">
                                            <span className="text-[11px] font-mono text-primary/40 uppercase tracking-[0.2em]">{item.metricType || 'Historical Data'}</span>
                                            {item.verified && <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-[10px] rounded-none px-3 font-black">VERIFIED</Badge>}
                                        </div>
                                        <h4 className="text-2xl font-black italic uppercase text-white group-hover:text-primary transition-colors">{item.title}</h4>
                                        {item.linkUrl && (
                                            <a href={item.linkUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-zinc-500 hover:text-primary mt-4 block truncate">
                                                {item.linkUrl}
                                            </a>
                                        )}
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="p-24 border border-zinc-800 bg-zinc-900/20 text-center">
                                <p className="text-zinc-600 font-mono text-sm uppercase tracking-widest">No historical fragments recovered for this node.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
