
import Link from 'next/link';
import { Clapperboard } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-500 border-t border-zinc-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center space-x-2 text-xl font-bold text-amber-500">
              <Clapperboard className="w-7 h-7" />
              <span className="font-headline text-white">Broadcast People</span>
            </Link>
             <p className="text-sm mt-1 max-w-xs text-zinc-400">
              An Archivist for the Creator Economy.
            </p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-base">
            <Link href="/" className="hover:text-amber-500 transition-colors">Feed</Link>
            <Link href="/creators" className="hover:text-amber-500 transition-colors">Creators</Link>
            <Link href="/onboarding" className="hover:text-amber-500 transition-colors">Broadcast</Link>
          </div>
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Broadcast People. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

    