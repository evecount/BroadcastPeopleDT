'use client';

import Link from 'next/link';
import { Shield, Binary, Radio, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-black/80 border-b border-primary/10 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="font-headline text-2xl font-black italic tracking-tighter uppercase hidden sm:block">
              <span className="text-primary transition-colors">Broadcast</span> <span className="text-white transition-colors">People</span>
            </span>
          </Link>
          
          <nav className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 mr-4 px-3 py-1 border border-primary/20 bg-primary/5 rounded-none">
              <Radio className="w-3 h-3 text-primary animate-pulse" />
              <span className="text-[10px] font-mono text-primary uppercase tracking-[0.2em]">Uplink: Active</span>
            </div>
            
            <Button variant="ghost" asChild className="font-mono text-[10px] uppercase tracking-[0.3em] hover:text-primary rounded-none">
              <Link href="/protocol">
                <Terminal className="w-3 h-3 mr-2" /> Protocol
              </Link>
            </Button>
            
            <Button variant="ghost" asChild className="font-mono text-[10px] uppercase tracking-[0.3em] hover:text-primary rounded-none">
              <Link href="/creators">
                <Binary className="w-3 h-3 mr-2" /> Models
              </Link>
            </Button>
            
            <Button asChild className="rounded-none font-black italic uppercase text-[10px] tracking-[0.2em] px-6 h-10 bg-primary text-black hover:bg-white transition-all duration-300">
              <Link href="/onboarding">
                <Shield className="w-3 h-3 mr-2" /> Initialize
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
