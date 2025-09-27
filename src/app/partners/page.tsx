
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Handshake, Mail, Film, DollarSign } from 'lucide-react';
import Image from 'next/image';

const partners = [
  { name: 'Creative Alliance Foundation', logo: 'https://picsum.photos/seed/p1/200/100', imageHint: 'organization logo' },
  { name: 'City Arts Council', logo: 'https://picsum.photos/seed/p2/200/100', imageHint: 'organization logo' },
  { name: 'Indie Film Fund', logo: 'https://picsum.photos/seed/p3/200/100', imageHint: 'organization logo' },
  { name: 'State Film Commission', logo: 'https://picsum.photos/seed/p4/200/100', imageHint: 'organization logo' },
];

const sponsors = [
    { name: 'CineLenses Pro', logo: 'https://picsum.photos/seed/s1/200/100', imageHint: 'sponsor logo' },
    { name: 'SoundStage Rentals', logo: 'https://picsum.photos/seed/s2/200/100', imageHint: 'sponsor logo' },
];


export default function PartnersPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Partners & Sponsors
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          We are powered by a community of partners and sponsors dedicated to uplifting local filmmakers and fostering a vibrant creative ecosystem.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center font-headline">Our Valued Partners</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center">
              <Image 
                src={partner.logo} 
                alt={`${partner.name} Logo`} 
                width={200}
                height={100}
                className="object-contain" 
                data-ai-hint={partner.imageHint}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center font-headline">Sponsorship Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card>
                <CardHeader>
                    <CardTitle>Community Sponsor</CardTitle>
                    <CardDescription>Support local screenings and workshops.</CardDescription>
                </CardHeader>
            </Card>
             <Card className="border-2 border-primary shadow-lg">
                <CardHeader>
                    <CardTitle>Industry Partner</CardTitle>
                    <CardDescription>Help us provide resources and tools to filmmakers.</CardDescription>
                </CardHeader>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Presenting Partner</CardTitle>
                    <CardDescription>Become a title sponsor for our annual film showcase.</CardDescription>
                </CardHeader>
            </Card>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <Card className="bg-gradient-to-br from-primary/10 to-transparent text-center">
          <CardHeader>
             <div className="mx-auto bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
                <Handshake className="w-7 h-7" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">Become a Partner</CardTitle>
            <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Interested in supporting our mission? Let's work together to empower the next generation of storytellers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" variant="accent" asChild>
                <a href="mailto:partners@broadcastpeople.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Get in Touch
                </a>
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-secondary/20 to-transparent text-center">
          <CardHeader>
             <div className="mx-auto bg-secondary text-secondary-foreground rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
                <DollarSign className="w-7 h-7" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">Become a Producer</CardTitle>
            <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Invest directly in a film project. As a producer, you can help bring a creative vision to life and share in its success.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" asChild>
                <a href="mailto:invest@broadcastpeople.com">
                    <Film className="mr-2 h-4 w-4" />
                    Explore Opportunities
                </a>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
