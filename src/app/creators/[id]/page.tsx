'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import type { Subject } from '@/lib/schemas/subject';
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

function NodeSkeleton() {
    return (
        <div className="container mx-auto px-6 py-20 space-y-12">
            <Skeleton className="h-64 w-full bg-zinc-900 rounded-none" />
            <div className="grid lg:grid-cols-3 gap-8">
                <Skeleton className="h-96 bg-zinc-900 rounded-none" />
                <Skeleton className="h-96 lg:col-span-2 bg-zinc-900 rounded-none" />
            </div>
        </div>
    );
}

export default function SubjectPage() {
    const params = useParams();
    const id = params.id as string;
    const firestore = useFirestore();

    const subjectRef = useMemoFirebase(
      () => (firestore && id ? doc(firestore, 'subjects', id) : null),
      [firestore, id]
    );

    const { data: subject, isLoading, error } = useDoc<Subject>(subjectRef);

    if (isLoading) return <NodeSkeleton />;

    if (error) {
        return (
             <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center">
                <div className="space-y-6">
                    <ServerCrash className="w-16 h-16 mx-auto text-destructive" />
                    <h3 className="text-4xl font-black italic uppercase text-destructive">Node Offline</h3>
                    <p className="text-zinc-500 font-mono uppercase text-xs">Uplink failure. Identity signal could not be located.</p>
                </div>
            </div>
        );
    }
    
    if (!subject) notFound();
    
    const { identity, professional, metrics, intent, legacyData } = subject;

    return (
        <div className="min-h-screen bg-background matrix-grid py-20 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                
                {/* HERO: Subject Identity */}
                <Card className="bg-zinc-900/50 border-zinc-800 rounded-none p-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -rotate-45 translate-x-16 -translate-y-16" />
                    <div className="flex flex-col md:flex-row items-start gap-10">
                        <div className="relative w-48 h-48 border-2 border-primary/20 p-2 bg-black shrink-0 overflow-hidden shadow-2xl">
                            <Image
                                src={identity.avatarUrl || `https://i.pravatar.cc/200?u=${id}`}
                                alt=""
                                fill
                                className="object-cover grayscale"
                                sizes="192px"
                            />
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-mono text-primary/60 tracking-[0.4em] uppercase">Status: Streaming</span>
                                <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] rounded-none px-3 uppercase tracking-widest font-black italic">
                                    {professional.category}
                                </Badge>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white">{identity.displayName}</h1>
                            <div className="flex items-center gap-2 text-zinc-500 font-mono uppercase text-xs tracking-tight">
                                <MapPin className="w-4 h-4 text-primary" /> {identity.location}
                            </div>
                            <p className="text-lg text-zinc-400 font-mono uppercase leading-relaxed max-w-2xl">{identity.bio}</p>
                            
                            {intent?.isActive && (
                                <div className="mt-8 p-4 bg-primary/5 border border-primary/20 inline-flex items-center gap-4 group">
                                    <Radio className="w-5 h-5 text-primary animate-pulse" />
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black italic uppercase tracking-widest text-primary">Live Intent Pulse</p>
                                        <p className="text-xs font-mono uppercase text-white">{intent.message}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* LEFT: Metrics */}
                    <div className="space-y-10">
                        <Card className="bg-zinc-900/40 border-zinc-800 rounded-none p-8">
                            <CardHeader className="p-0 mb-6">
                                <CardTitle className="text-xs font-black italic uppercase tracking-[0.3em] text-zinc-300 flex items-center gap-3">
                                    <Binary className="w-4 h-4 text-primary" /> The Metric Matrix
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 space-y-8">
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                                        <Wrench className="w-3 h-3"/> Cognitive Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {metrics.cognitive.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-[10px] uppercase font-mono py-1 px-3">{m}</Badge>)}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4 flex items-center gap-2">
                                        <Cpu className="w-3 h-3"/> Physical Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {metrics.physical.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-[10px] uppercase font-mono py-1 px-3">{m}</Badge>)}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-500 mb-4 flex items-center gap-2">
                                        <Bot className="w-3 h-3"/> Synthetic Metrics
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {metrics.synthetic.map(m => <Badge key={m} variant="outline" className="rounded-none border-zinc-800 bg-black text-zinc-500 text-[10px] uppercase font-mono py-1 px-3">{m}</Badge>)}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-zinc-900/40 border-zinc-800 rounded-none p-8 border-l-4 border-l-primary">
                            <h4 className="text-[10px] font-black italic uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" /> Training Potential
                            </h4>
                            <p className="text-[11px] font-mono uppercase text-zinc-500 leading-relaxed">
                                This subject is qualified for high-dimensional sync. Data signals indicate priority alignment for {professional.category} training protocols.
                            </p>
                        </Card>
                    </div>

                    {/* RIGHT: Data Fragments (Legacy) */}
                    <div className="lg:col-span-2 space-y-10">
                        <div className="flex items-center gap-4 border-b border-primary/10 pb-6">
                            <Activity className="w-6 h-6 text-primary" />
                            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Recovered <span className="text-primary">Signals</span></h2>
                        </div>
                        
                        {legacyData && legacyData.length > 0 ? (
                            <div className="grid md:grid-cols-2 gap-6">
                                {legacyData.map((item, i) => (
                                    <Card key={i} className="bg-zinc-900/30 border-zinc-800 rounded-none p-6 group hover:border-primary/50 transition-all duration-300">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[9px] font-mono text-primary/40 uppercase tracking-[0.2em]">{item.metricType || 'Historical Data'}</span>
                                            {item.verified && <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-[8px] rounded-none">VERIFIED</Badge>}
                                        </div>
                                        <h4 className="text-xl font-black italic uppercase text-white group-hover:text-primary transition-colors">{item.title}</h4>
                                        {item.linkUrl && (
                                            <a href={item.linkUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono text-zinc-500 hover:text-primary mt-2 block truncate">
                                                {item.linkUrl}
                                            </a>
                                        )}
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="p-20 border border-zinc-800 bg-zinc-900/20 text-center">
                                <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">No historical fragments recovered for this node.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
