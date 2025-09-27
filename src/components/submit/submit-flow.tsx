
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Film, Briefcase, Calendar, Lightbulb, Send } from 'lucide-react';
import { useState } from 'react';
import { submitFilmAction, submitRfpAction, submitScreeningAction } from '@/app/actions';

const filmSchema = z.object({
  filmmakerName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  filmTitle: z.string().min(1, 'Film title is required'),
  filmUrl: z.string().url('Please enter a valid URL for your film'),
  synopsis: z.string().min(20, 'Synopsis should be at least 20 characters').max(500, 'Synopsis cannot exceed 500 characters'),
  genre: z.string().min(2, 'Genre is required'),
});

const rfpSchema = z.object({
  companyName: z.string().min(2, 'Company name is too short'),
  email: z.string().email('Invalid email address'),
  projectTitle: z.string().min(1, 'Project title is required'),
  projectBriefUrl: z.string().url('Please enter a valid URL for your brief'),
  description: z.string().min(20, 'Description should be at least 20 characters').max(500, 'Description cannot exceed 500 characters'),
  projectType: z.string().min(2, 'Project type is required'),
});

const screeningSchema = z.object({
  filmTitle: z.string().min(1, 'Film title is required'),
  location: z.string().min(3, 'Location is required'),
  date: z.string().min(1, 'Date is required (e.g., October 25, 2024)'),
  time: z.string().min(1, 'Time is required (e.g., 7:00 PM)'),
  ticketsUrl: z.string().url('Please enter a valid ticket URL'),
  contactEmail: z.string().email('Invalid email address for verification'),
});

export function SubmitFlow() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filmForm = useForm<z.infer<typeof filmSchema>>({
    resolver: zodResolver(filmSchema),
    defaultValues: { filmmakerName: '', email: '', filmTitle: '', filmUrl: '', synopsis: '', genre: '' },
  });

  const rfpForm = useForm<z.infer<typeof rfpSchema>>({
    resolver: zodResolver(rfpSchema),
    defaultValues: { companyName: '', email: '', projectTitle: '', projectBriefUrl: '', description: '', projectType: '' },
  });

  const screeningForm = useForm<z.infer<typeof screeningSchema>>({
    resolver: zodResolver(screeningSchema),
    defaultValues: { filmTitle: '', location: '', date: '', time: '', ticketsUrl: '', contactEmail: '' },
  });

  async function handleFilmSubmit(values: z.infer<typeof filmSchema>) {
    setIsSubmitting(true);
    try {
      await submitFilmAction(values);
      toast({ title: 'Film Submission Received!', description: `Thank you for submitting "${values.filmTitle}". We'll review it shortly.` });
      filmForm.reset();
      setIsModalOpen(false);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Submission Failed', description: error instanceof Error ? error.message : 'An unknown error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRfpSubmit(values: z.infer<typeof rfpSchema>) {
    setIsSubmitting(true);
    try {
      await submitRfpAction(values);
      toast({ title: 'RFP Received!', description: `Thank you for your RFP for "${values.projectTitle}". We'll be in touch.` });
      rfpForm.reset();
      setIsModalOpen(false);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Submission Failed', description: error instanceof Error ? error.message : 'An unknown error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleScreeningSubmit(values: z.infer<typeof screeningSchema>) {
    setIsSubmitting(true);
    try {
      await submitScreeningAction(values);
      toast({ title: 'Screening Submitted!', description: `Thanks for adding a screening for "${values.filmTitle}".` });
      screeningForm.reset();
      setIsModalOpen(false);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Submission Failed', description: error instanceof Error ? error.message : 'An unknown error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <Card className="bg-gradient-to-br from-primary/10 to-transparent text-center">
        <CardHeader>
          <div className="mx-auto bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
            <Lightbulb className="w-7 h-7" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline">Need a Creative Partner?</CardTitle>
          <CardDescription className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Have a commercial project, branded content, or a creative brief? Submit an RFP to connect with our network of talented local filmmakers and production houses.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <DialogTrigger asChild>
                <Button size="lg" variant="accent">
                    Submit an RFP <Send className="ml-2 h-4 w-4" />
                </Button>
            </DialogTrigger>
        </CardContent>
      </Card>

      <DialogContent className="max-w-2xl p-0">
        <Card className="border-none shadow-none">
            <DialogHeader className="p-6 pb-0 text-center">
              <DialogTitle className="text-3xl font-bold font-headline">Submit to the Directory</DialogTitle>
              <CardDescription>
                Connect with the community by submitting your film, posting a commercial project (RFP), or announcing a local screening.
              </CardDescription>
            </DialogHeader>
            <CardContent className="p-6">
                <Tabs defaultValue="rfp" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="film"><Film className="mr-2 h-4 w-4" />Film</TabsTrigger>
                    <TabsTrigger value="rfp"><Briefcase className="mr-2 h-4 w-4" />RFP</TabsTrigger>
                    <TabsTrigger value="screening"><Calendar className="mr-2 h-4 w-4" />Screening</TabsTrigger>
                </TabsList>
                <TabsContent value="film" className="pt-6">
                    <Form {...filmForm}>
                    <form onSubmit={filmForm.handleSubmit(handleFilmSubmit)} className="space-y-6">
                        <FormField control={filmForm.control} name="filmmakerName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={filmForm.control} name="email" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input type="email" placeholder="jane.doe@example.com" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={filmForm.control} name="filmTitle" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Film Title</FormLabel>
                            <FormControl><Input placeholder="My Awesome Film" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={filmForm.control} name="filmUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Film URL</FormLabel>
                            <FormControl><Input type="url" placeholder="https://vimeo.com/123456789" {...field} /></FormControl>
                            <FormDescription>Link to your film on a platform like YouTube or Vimeo.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={filmForm.control} name="synopsis" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Synopsis</FormLabel>
                            <FormControl><Textarea placeholder="A short description of your film..." {...field} rows={4} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={filmForm.control} name="genre" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Genre</FormLabel>
                            <FormControl><Input placeholder="e.g., Documentary, Drama, Comedy" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg" variant="accent">
                        {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Film'}
                        </Button>
                    </form>
                    </Form>
                </TabsContent>
                <TabsContent value="rfp" className="pt-6">
                    <Form {...rfpForm}>
                    <form onSubmit={rfpForm.handleSubmit(handleRfpSubmit)} className="space-y-6">
                        <FormField control={rfpForm.control} name="companyName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl><Input placeholder="Acme Inc." {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={rfpForm.control} name="email" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Contact Email</FormLabel>
                            <FormControl><Input type="email" placeholder="contact@acme.com" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={rfpForm.control} name="projectTitle" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Project Title</FormLabel>
                            <FormControl><Input placeholder="Q4 Brand Campaign" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={rfpForm.control} name="projectBriefUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Creative Brief URL</FormLabel>
                            <FormControl><Input type="url" placeholder="https://link.to/your/brief.pdf" {...field} /></FormControl>
                            <FormDescription>Link to your creative brief or relevant materials.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={rfpForm.control} name="description" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Brief Description</FormLabel>
                            <FormControl><Textarea placeholder="A short description of your creative needs..." {...field} rows={4} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={rfpForm.control} name="projectType" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Project Type</FormLabel>
                            <FormControl><Input placeholder="e.g., Branded Content, Commercial, Music Video" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg" variant="accent">
                        {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit RFP'}
                        </Button>
                    </form>
                    </Form>
                </TabsContent>
                <TabsContent value="screening" className="pt-6">
                    <Form {...screeningForm}>
                    <form onSubmit={screeningForm.handleSubmit(handleScreeningSubmit)} className="space-y-6">
                        <FormField control={screeningForm.control} name="filmTitle" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Film Title</FormLabel>
                            <FormControl><Input placeholder="The title of the film being screened" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={screeningForm.control} name="location" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Screening Venue</FormLabel>
                            <FormControl><Input placeholder="e.g., The Roxie Theater, San Francisco" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={screeningForm.control} name="date" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Date</FormLabel>
                            <FormControl><Input placeholder="October 25, 2024" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={screeningForm.control} name="time" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Time</FormLabel>
                            <FormControl><Input placeholder="7:00 PM" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={screeningForm.control} name="ticketsUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Ticket URL</FormLabel>
                            <FormControl><Input type="url" placeholder="https://link.to/tickets" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <FormField control={screeningForm.control} name="contactEmail" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Contact Email</FormLabel>
                            <FormControl><Input type="email" placeholder="organizer@example.com" {...field} /></FormControl>
                            <FormDescription>We may use this to verify the screening details.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )} />
                        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg" variant="accent">
                        {isSubmitting ? <Loader2 className="animate-spin" /> : 'Add Screening Event'}
                        </Button>
                    </form>
                    </Form>
                </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
