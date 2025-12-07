
'use client';

import { doc, collection } from 'firebase/firestore';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import type { Creator } from '@/lib/schemas/creator';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    MapPin, 
    Loader2, 
    ServerCrash, 
    Cpu, 
    Wrench,
    Bot,
    Briefcase,
    GraduationCap,
    Lightbulb
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function ProfileSkeleton() {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Card className="mb-12 p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <Skeleton className="w-40 h-40 rounded-full shrink-0" />
                    <div className="text-center md:text-left w-full">
                        <Skeleton className="h-10 w-3/4 mb-4" />
                        <Skeleton className="h-6 w-1/4 mb-6" />
                        <Skeleton className="h-5 w-full mb-2" />
                        <Skeleton className="h-5 w-5/6" />
                    </div>
                </div>
            </Card>
            <Skeleton className="h-8 w-1/3 mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
            </div>
        </div>
    );
}

export default function CreatorPage() {
    const params = useParams();
    const id = params.id as string;
    const firestore = useFirestore();

    const creatorRef = useMemoFirebase(
      () => (firestore && id ? doc(firestore, 'creators', id) : null),
      [firestore, id]
    );

    const { data: creator, isLoading, error } = useDoc<Creator>(creatorRef);

    if (isLoading) {
        return <ProfileSkeleton />;
    }

    if (error) {
        return (
             <div className="container mx-auto text-center py-16">
                <ServerCrash className="w-16 h-16 mx-auto text-destructive" />
                <h3 className="mt-4 text-2xl font-bold text-destructive-foreground">Profile Not Found</h3>
                <p className="text-muted-foreground mt-2">Could not load the creator's profile due to an error or invalid ID.</p>
                <p className="text-xs text-muted-foreground mt-4 font-mono">{error.message}</p>
            </div>
        );
    }
    
    if (!creator) {
        notFound();
    }
    
    const { identity, professional, stack, portfolio, intent } = creator;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Card className="mb-12 p-6 md:p-8 border-zinc-800 bg-zinc-900/50">
                <div className="grid md:grid-cols-[160px_1fr] items-start gap-8">
                    <div className="relative w-40 h-40 rounded-full overflow-hidden shrink-0 shadow-lg border-4 border-card mx-auto">
                        <Image
                            src={identity.avatarUrl || `https://i.pravatar.cc/160?u=${id}`}
                            alt={`Portrait of ${identity.displayName}`}
                            fill
                            className="object-cover"
                            sizes="160px"
                        />
                    </div>
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-bold tracking-tighter mb-2 font-headline">{identity.displayName}</h1>
                        <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
                            <MapPin className="w-4 h-4" />
                            <span>{identity.location}</span>
                        </div>
                        <p className="text-lg text-foreground/80 max-w-2xl">{identity.bio}</p>
                        
                         {intent?.isActive && (
                            <div className="mt-4 inline-block bg-primary/10 text-primary border border-primary/20 rounded-lg px-4 py-2">
                               <p className="font-bold flex items-center gap-2"><Lightbulb className="w-4 h-4" /> Current Intent:</p>
                               <p className="text-sm">{intent.message}</p>
                            </div>
                        )}
                    </div>
                </div>
            </Card>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Stack */}
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Briefcase/>Professional</CardTitle></CardHeader>
                        <CardContent className="space-y-2">
                             <p><span className="font-semibold text-muted-foreground">Primary Role:</span> {professional?.primaryRole || 'N/A'}</p>
                            <p><span className="font-semibold text-muted-foreground">Category:</span> {professional?.category || 'N/A'}</p>
                             {professional?.isOpenToMentoring && (
                                <p className="flex items-center gap-2 text-purple-400">
                                    <GraduationCap className="w-4 h-4" /> Open to Mentoring
                                </p>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Cpu/>The Stack</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-muted-foreground"><Wrench className="w-4"/>Hardware</h4>
                                <div className="flex flex-wrap gap-2">
                                {stack?.hardware?.length ? stack.hardware.map(s => <Badge key={s} variant="secondary">{s}</Badge>) : <p className="text-sm text-muted-foreground">N/A</p>}
                                </div>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-muted-foreground"><Cpu className="w-4"/>Software</h4>
                                <div className="flex flex-wrap gap-2">
                                {stack?.software?.length ? stack.software.map(s => <Badge key={s} variant="secondary">{s}</Badge>) : <p className="text-sm text-muted-foreground">N/A</p>}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-muted-foreground"><Bot className="w-4"/>AI Models</h4>
                                <div className="flex flex-wrap gap-2">
                                {stack?.aiModels?.length ? stack.aiModels.map(s => <Badge key={s} variant="secondary">{s}</Badge>) : <p className="text-sm text-muted-foreground">N/A</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Portfolio */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold mb-6 font-headline">Projects & Credits</h2>
                     {portfolio && portfolio.length > 0 ? (
                        <div className="space-y-6">
                            {portfolio.map((item, i) => (
                                <Card key={i} className="hover:border-primary/50 transition-colors">
                                    <CardHeader>
                                        <CardTitle>{item.title}</CardTitle>
                                        {item.linkUrl && <a href={item.linkUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline truncate">{item.linkUrl}</a>}
                                    </CardHeader>
                                    <CardContent>
                                        <h4 className="font-semibold text-muted-foreground mb-2">Roles Performed</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {item.rolesPerformed?.map(role => <Badge key={role}>{role}</Badge>)}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                     ) : (
                        <div className="text-center py-16 bg-muted/30 rounded-lg">
                            <p className="text-muted-foreground text-lg">This creator hasn't added any projects yet.</p>
                        </div>
                     )}
                </div>
            </div>
        </div>
    );
}
