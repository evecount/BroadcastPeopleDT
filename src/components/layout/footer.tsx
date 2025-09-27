
import Link from 'next/link';
import { Clapperboard } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted/60 text-muted-foreground mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center space-x-2 text-xl font-bold text-primary">
              <Clapperboard className="w-7 h-7" />
              <span className="font-headline text-foreground">Broadcast People</span>
            </Link>
             <p className="text-sm mt-1 max-w-xs">
              All content is for informational and promotional purposes only.
            </p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-base">
            <Link href="/" className="hover:text-primary transition-colors">Discover</Link>
            <Link href="/filmmakers" className="hover:text-primary transition-colors">Filmmakers</Link>
            <Link href="/agencies" className="hover:text-primary transition-colors">Agencies</Link>
            <Link href="/screenings" className="hover:text-primary transition-colors">Screenings</Link>
            <Link href="/partners" className="hover:text-primary transition-colors">Partners</Link>
            <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
            <Link href="/submit" className="hover:text-primary transition-colors">Submit</Link>
          </div>
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Broadcast People. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
