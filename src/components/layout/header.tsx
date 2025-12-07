
import Link from 'next/link';
import { Clapperboard, Users, Hourglass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-black/80 border-b border-zinc-800 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
              <Clapperboard className="w-8 h-8 text-amber-500" />
              <span className="font-headline">Broadcast People</span>
            </Link>
          </div>
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/creators">
                <Users className="mr-2 h-4 w-4" /> Directory
              </Link>
            </Button>
            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <Link href="/onboarding">
                <Hourglass className="mr-2 h-4 w-4" /> Recover Legacy
              </Link>
            </Button>
          </nav>
          {/* A mobile menu could be added here using a Sheet component */}
        </div>
      </div>
    </header>
  );
}
