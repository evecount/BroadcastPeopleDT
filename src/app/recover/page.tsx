
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { crawlFilmmakersAction } from '@/app/actions';
import type { Creator } from '@/lib/schemas/creator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Hourglass, Loader2, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const formSchema = z.object({
  url: z.string().min(1, { message: 'Please enter a URL.' }).transform((val) => {
    if (!val.startsWith('http')) {
      return `https://` + val;
    }
    return val;
  }),
});

export default function RecoveryPage() {
  const [creator, setCreator] = useState<Creator | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setCreator(null);
    try {
      // We explicitly call this in 'LEGACY' mode. This is the "Time Machine".
      const result = await crawlFilmmakersAction({ url: values.url, mode: 'LEGACY' });
      if (result) {
        toast({
            title: 'Legacy Recovered!',
            description: `We've resurrected the profile for ${result.identity.displayName}.`,
        });
      }
      setCreator(result);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Recovery Failed',
        description: error.message || "We couldn't find a recoverable snapshot for this URL in the archives, or the AI had trouble reading it.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
     <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Card className="max-w-3xl mx-auto border-amber-500/20 border-2 border-dashed bg-transparent">
        <CardHeader className="text-center">
            <div className="mx-auto bg-amber-500 text-black rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/10">
            <Hourglass className="w-7 h-7" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline text-amber-500">Legacy Recovery</CardTitle>
            <CardDescription className="text-lg text-zinc-400">
                Have an old portfolio, blog, or social profile that went offline? Enter the URL and our AI archivist will attempt to recover your creative legacy.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="max-w-xl mx-auto">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2 items-start">
                <FormField
                    control={form.control}
                    name="url"
                    render={({ field }) => (
                    <FormItem className="flex-grow">
                        <FormControl>
                        <Input placeholder="e.g., behance.net/your-old-profile" {...field} className="h-11 bg-zinc-900 border-zinc-700" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" disabled={isLoading} size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Recover'}
                </Button>
                </form>
            </Form>
             <p className="text-xs text-muted-foreground mt-3 text-center">
                Note: We search public archives for your content. Self-hosted videos may be lost, but we will find every credit and skill we can.
            </p>
            </div>

            {isLoading && (
            <div className="mt-8 text-center animate-fade-in">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-amber-500" />
                <p className="mt-4 text-muted-foreground">Searching the archives... this may take a moment.</p>
            </div>
            )}

            {creator && (
            <div className="mt-8 max-w-3xl mx-auto animate-fade-in">
                <Separator className="my-6 bg-zinc-800" />
                <h3 className="text-2xl font-bold mb-4 font-headline text-center">
                    Recovery Complete: 1 Profile Resurrected
                </h3>
                    <Card className="bg-zinc-900/50 border-zinc-800">
                        <CardHeader>
                            <CardTitle>{creator.identity.displayName}</CardTitle>
                            <CardDescription className="flex items-center gap-2 pt-1">
                                <MapPin className="w-4 h-4" /> {creator.identity.location}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4 italic text-zinc-400">{creator.identity.bio}</p>
                            <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-sm text-zinc-500">Recovered Stack:</h4>
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {creator.stack.hardware?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                                    {creator.stack.software?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                                    {creator.stack.aiModels?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                                </div>
                            </div>
                            {creator.portfolioLinks && creator.portfolioLinks.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-sm text-zinc-500">Recovered Links:</h4>
                                    <div className="flex flex-col gap-1 mt-1">
                                        {creator.portfolioLinks?.map(link => (
                                            <Link href={link} key={link} target="_blank" rel="noopener noreferrer" className="text-sm text-amber-500 hover:underline truncate">
                                                {link}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                            </div>
                        </CardContent>
                    </Card>
            </div>
            )}
        </CardContent>
        </Card>
     </div>
  );
}
