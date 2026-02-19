'use client';

import Link from 'next/link';
import { Shield, Binary } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-background/80 border-b border-primary/10 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="font-headline text-2xl font-black italic tracking-tighter uppercase hidden sm:block">
              <span className="text-primary group-hover:text-white transition-colors">Broadcast</span> <span className="text-white group-hover:text-primary transition-colors">People</span>
            </span>
          </Link>
          
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild className="font-mono text-xs uppercase tracking-widest hover:text-primary">
              <Link href="/creators">
                <Binary className="w-4 h-4 mr-2" /> Subjects
              </Link>
            </Button>
            <Button asChild className="rounded-none font-black italic uppercase text-xs px-6 bg-primary hover:bg-white hover:text-black">
              <Link href="/onboarding">
                <Shield className="w-4 h-4 mr-2" /> Initialize
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
