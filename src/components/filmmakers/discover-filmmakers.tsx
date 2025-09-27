
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { crawlFilmmakersAction } from '@/app/actions';
import type { Filmmaker } from '@/ai/flows/crawl-filmmaker-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Telescope, Loader2, MapPin, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

export function DiscoverFilmmakers() {
  const [filmmakers, setFilmmakers] = useState<Filmmaker[] | null>(null);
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
    setFilmmakers(null);
    try {
      const result = await crawlFilmmakersAction({ url: values.url });
      if (result.filmmakers.length > 0) {
        toast({
            title: 'Discovery Complete!',
            description: `Found and added ${result.filmmakers.length} new filmmaker(s) to the directory.`,
        });
      }
      setFilmmakers(result.filmmakers);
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
        <CardTitle className="text-3xl font-bold font-headline">Help Grow Our Directory</CardTitle>
        <CardDescription className="text-lg text-muted-foreground max-w-3xl mx-auto">
          This is a self-perpetuating, AI-powered system. Submit a URL (like a film festival or collective), and our agent will automatically find filmmakers and add them to our directory.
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
                {isLoading ? <Loader2 className="animate-spin" /> : <> <Search className="mr-2 h-4 w-4" /> Discover & Add</>}
              </Button>
            </form>
          </Form>
        </div>

        {isLoading && (
          <div className="mt-8 text-center animate-fade-in">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Our AI agent is on the job... searching for filmmakers...</p>
          </div>
        )}

        {filmmakers && (
          <div className="mt-8 max-w-3xl mx-auto animate-fade-in">
             <Separator className="my-6" />
             <h3 className="text-2xl font-bold mb-4 font-headline text-center">
                Discovery Report: Found {filmmakers.length} Filmmaker{filmmakers.length !== 1 ? 's' : ''}
             </h3>
            {filmmakers.length > 0 ? (
                <div className="space-y-4">
                {filmmakers.map((filmmaker, index) => (
                    <Card key={index} className="bg-card/80">
                        <CardHeader>
                            <CardTitle>{filmmaker.name}</CardTitle>
                            <CardDescription className="flex items-center gap-2 pt-1">
                                <MapPin className="w-4 h-4" /> {filmmaker.location}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>{filmmaker.bio}</p>
                        </CardContent>
                    </Card>
                ))}
                </div>
            ) : (
                <p className="text-center text-muted-foreground py-4">
                    Our agent couldn't find any filmmakers on that page. Try a different URL that has a public directory or list.
                </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
