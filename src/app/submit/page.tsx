'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

const submissionSchema = z.object({
  filmmakerName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  filmTitle: z.string().min(1, 'Film title is required'),
  filmUrl: z.string().url('Please enter a valid URL (e.g., from YouTube or Vimeo)'),
  synopsis: z.string().min(20, 'Synopsis should be at least 20 characters').max(500, 'Synopsis cannot exceed 500 characters'),
  genre: z.string().min(2, 'Genre is required'),
});

export default function SubmitPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof submissionSchema>>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      filmmakerName: '',
      email: '',
      filmTitle: '',
      filmUrl: '',
      synopsis: '',
      genre: '',
    },
  });

  function onSubmit(values: z.infer<typeof submissionSchema>) {
    setIsSubmitting(true);
    console.log("Film Submission:", values);
    
    // Simulate an API call
    setTimeout(() => {
      toast({
        title: 'Submission Received!',
        description: `Thank you for submitting "${values.filmTitle}". We'll review it shortly.`,
      });
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline">Submit Your Project</CardTitle>
            <CardDescription>
              Whether you are submitting a finished film for directory consideration or an RFP for a commercial project, you've come to the right place. We connect talented creators with opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="filmmakerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name / Company Name</FormLabel>
                      <FormControl><Input placeholder="Jane Doe / Acme Inc." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input type="email" placeholder="jane.doe@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="filmTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Title</FormLabel>
                      <FormControl><Input placeholder="My Awesome Film / Q4 Brand Campaign" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="filmUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project/Reference URL</FormLabel>
                      <FormControl><Input type="url" placeholder="https://vimeo.com/123456789" {...field} /></FormControl>
                      <FormDescription>Link to a completed film, creative brief, or relevant materials.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="synopsis"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Synopsis / Brief Description</FormLabel>
                      <FormControl><Textarea placeholder="A short description of your project or creative needs..." {...field} rows={5} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="genre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Genre / Project Type</FormLabel>
                      <FormControl><Input placeholder="e.g., Documentary, Branded Content, Music Video" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isSubmitting} className="w-full" size="lg" variant="accent">
                  {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Project for Review'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
