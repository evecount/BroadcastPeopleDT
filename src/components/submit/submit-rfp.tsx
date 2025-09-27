

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Send } from 'lucide-react';
import Link from 'next/link';

export function SubmitRfp() {
  return (
    <Card className="bg-gradient-to-br from-primary/10 to-transparent">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
          <Lightbulb className="w-7 h-7" />
        </div>
        <CardTitle className="text-3xl font-bold font-headline">Need a Creative Partner?</CardTitle>
        <CardDescription className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Have a commercial project, branded content, or a creative brief? Submit an RFP to connect with our network of talented local filmmakers and production houses. These are professionals who bring visions to life through dedicated funding and expertise.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button asChild size="lg" variant="accent">
          <Link href="/submit">
            Submit an RFP <Send className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
