
import Link from 'next/link';
import { Clapperboard } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted/60 text-muted-foreground mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Clapperboard className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg font-headline text-foreground">Broadcast People</span>
          </div>
          <div className="flex space-x-6 text-sm">
            <Link href="/" className="hover:text-primary transition-colors">Discover</Link>
            <Link href="/filmmakers" className="hover:text-primary transition-colors">Filmmakers</Link>
            <Link href="/agencies" className="hover:text-primary transition-colors">Agencies</Link>
            <Link href="/screenings" className="hover:text-primary transition-colors">Screenings</Link>
            <Link href="/partners" className="hover:text-primary transition-colors">Partners</Link>
            <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
            <Link href="/submit" className="hover:text-primary transition-colors">Submit Film</Link>
          </div>
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Broadcast People. All rights reserved.</p>
            <p className="text-xs mt-1">All content is for informational and promotional purposes only.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
