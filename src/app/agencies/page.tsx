
import { agencies } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

export default function AgenciesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Agency Directory
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          Find marketing, PR, and advertising agencies that specialize in bringing films to the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {agencies.map((agency) => (
          <Card key={agency.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 bg-muted rounded-md overflow-hidden shrink-0">
                    <Image
                    src={agency.imageUrl}
                    alt={`${agency.name} Logo`}
                    fill
                    className="object-contain p-2"
                    data-ai-hint={agency.imageHint}
                    />
                </div>
                <div>
                    <CardTitle className="font-headline text-2xl">{agency.name}</CardTitle>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-4 h-4" />
                        <span>{agency.location}</span>
                    </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <Badge variant="secondary" className="mb-3">{agency.specialty}</Badge>
              <p className="text-muted-foreground">{agency.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
