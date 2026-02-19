'use client';

import Link from 'next/link';
import { Shield, Binary, Cpu, Radio } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 py-12 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand and Description */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="font-headline text-xl font-black italic tracking-tighter uppercase">
                <span className="text-primary group-hover:text-white transition-colors">Broadcast</span> <span className="text-white group-hover:text-primary transition-colors">People</span>
              </span>
            </Link>
            <p className="text-sm font-mono uppercase tracking-tight text-muted-foreground max-w-sm">
              Quantifying human domain expertise as high-fidelity data signals for the next generation of expert AI models.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2 px-2 py-1 rounded-none border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary uppercase animate-pulse">
                <Radio className="w-3 h-3" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary" /> System: Online
              </div>
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                Node: Matrix-01
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-black italic uppercase text-xs tracking-[0.2em] text-primary/60">Navigation</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/creators" className="text-sm font-mono uppercase hover:text-primary transition-colors">Scan Subjects</Link>
              <Link href="/onboarding" className="text-sm font-mono uppercase hover:text-primary transition-colors">Initialize Signal</Link>
              <Link href="/" className="text-sm font-mono uppercase hover:text-primary transition-colors">Pulse Feed</Link>
            </nav>
          </div>

          {/* Secondary Links */}
          <div className="space-y-4">
            <h4 className="font-black italic uppercase text-xs tracking-[0.2em] text-primary/60">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#" className="text-sm font-mono uppercase hover:text-primary transition-colors">Privacy Protocol</Link>
              <Link href="#" className="text-sm font-mono uppercase hover:text-primary transition-colors">Terms of Sync</Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            &copy; 2026 Broadcast People // All Metrics Reserved
          </p>
          <div className="flex items-center gap-6">
             <Shield className="w-4 h-4 text-muted-foreground/30" />
             <Binary className="w-4 h-4 text-muted-foreground/30" />
             <Cpu className="w-4 h-4 text-muted-foreground/30" />
          </div>
        </div>
      </div>
    </footer>
  );
}
