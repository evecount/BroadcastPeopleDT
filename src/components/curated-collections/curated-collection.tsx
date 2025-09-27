'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateCollectionAction } from '@/app/actions';
import type { GenerateCuratedCollectionsOutput } from '@/ai/flows/generate-curated-collections';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters long.' }),
});

export function CuratedCollection() {
  const [collection, setCollection] = useState<GenerateCuratedCollectionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setCollection(null);
    try {
      const result = await generateCollectionAction({ topic: values.topic, numberOfFilms: 3 });
      setCollection(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="border-primary/20 border-2 border-dashed bg-transparent">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
          <Wand2 className="w-7 h-7" />
        </div>
        <CardTitle className="text-3xl font-bold font-headline">Create a Curated Collection</CardTitle>
        <CardDescription className="text-lg text-muted-foreground">
          Let AI generate a film collection based on any topic, trend, or idea.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="max-w-md mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2 items-start">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormControl>
                      <Input placeholder="e.g., '90s nostalgia' or 'rainy day movies'" {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? <Loader2 className="animate-spin" /> : 'Generate'}
              </Button>
            </form>
          </Form>
        </div>

        {isLoading && (
          <div className="mt-8 text-center animate-fade-in">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Curating your collection...</p>
          </div>
        )}

        {collection && (
          <div className="mt-8 max-w-3xl mx-auto bg-card p-6 rounded-lg shadow-sm border animate-fade-in">
            <h3 className="text-2xl font-bold font-headline text-primary">{collection.collectionName}</h3>
            <p className="text-muted-foreground my-4 text-base">{collection.description}</p>
            <ul className="space-y-2">
              {collection.filmTitles.map((title) => (
                <li key={title} className="font-medium bg-muted/50 p-3 rounded-md">{title}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
