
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
import { Telescope, Loader2, MapPin, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Badge } from '../ui/badge';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

export function DiscoverFilmmakers() {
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
      const result = await crawlFilmmakersAction({ url: values.url });
      if (result) {
        toast({
            title: 'Discovery Complete!',
            description: `Found and added ${result.identity.displayName} to the directory.`,
        });
      }
      setCreator(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Discovery Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="bg-transparent">
      <CardHeader className="text-center">
        <div className="mx-auto bg-secondary text-secondary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
          <Telescope className="w-7 h-7" />
        </div>
        <CardTitle className="text-3xl font-bold font-headline">Discover New Filmmakers</CardTitle>
        <CardDescription className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Help grow our directory by submitting a URL (e.g. a film festival or collective) and we'll automatically add any new filmmakers found.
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
                      <Input placeholder="e.g., https://singaporefilms.com/directory" {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? <Loader2 className="animate-spin" /> : <> <Search className="mr-2 h-4 w-4" /> Crawl & Add</>}
              </Button>
            </form>
          </Form>
        </div>

        {isLoading && (
          <div className="mt-8 text-center animate-fade-in">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Searching for filmmakers...</p>
          </div>
        )}

        {creator && (
          <div className="mt-8 max-w-3xl mx-auto animate-fade-in">
             <Separator className="my-6" />
             <h3 className="text-2xl font-bold mb-4 font-headline text-center">
                Discovery Report: Found 1 Creator
             </h3>
                <Card className="bg-card/80">
                    <CardHeader>
                        <CardTitle>{creator.identity.displayName}</CardTitle>
                        <CardDescription className="flex items-center gap-2 pt-1">
                            <MapPin className="w-4 h-4" /> {creator.identity.location}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="mb-4">{creator.identity.bio}</p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-sm">Stack:</h4>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {creator.stack.hardware?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                                {creator.stack.software?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                                {creator.stack.aiModels?.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                            </div>
                          </div>
                           <div>
                            <h4 className="font-semibold text-sm">Status:</h4>
                            <div className="flex flex-wrap gap-1 mt-1">
                                <Badge variant="outline">{creator.professional.workStatus}</Badge>
                            </div>
                          </div>
                        </div>
                    </CardContent>
                </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
