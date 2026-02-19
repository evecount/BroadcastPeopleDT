'use client';

import Link from 'next/link';
import { Binary, Cpu, Radio, Layers } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 py-20 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand and Description */}
          <div className="md:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <span className="font-headline text-3xl font-black italic tracking-tighter uppercase">
                <span className="text-primary">Broadcast</span> <span className="text-white">People</span>
              </span>
            </Link>
            <p className="text-sm md:text-base font-mono uppercase tracking-tight text-muted-foreground max-w-sm leading-relaxed">
              Quantifying human domain expertise as high-fidelity data signals for the training of specialized expert AI models.
            </p>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3 px-3 py-1.5 border border-primary/20 bg-primary/5 text-xs font-mono text-primary uppercase">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>Matrix Node: 0x01</span>
              </div>
              <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.3em] opacity-60">
                Latent Logic Protocol v2.5
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-8">
            <h4 className="font-black italic uppercase text-xs tracking-[0.4em] text-primary/60">Matrix // Paths</h4>
            <nav className="flex flex-col gap-6">
              <Link href="/protocol" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Data Protocol</Link>
              <Link href="/creators" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Model Directory</Link>
              <Link href="/onboarding" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Initialize Signal</Link>
              <Link href="/faq" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Protocol FAQ</Link>
            </nav>
          </div>

          {/* Secondary Links */}
          <div className="space-y-8">
            <h4 className="font-black italic uppercase text-xs tracking-[0.4em] text-primary/60">Security // Sync</h4>
            <nav className="flex flex-col gap-6">
              <Link href="/partnerships" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Partnerships</Link>
              <Link href="#" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Privacy Protocol</Link>
              <Link href="#" className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Terms of Sync</Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.4em]">
            &copy; 2026 Broadcast People // Human-AI Data Alignment // Node-Matrix-72
          </p>
          <div className="flex items-center gap-10 opacity-30 group">
             <Layers className="w-5 h-5 text-primary group-hover:opacity-100 transition-opacity" />
             <Binary className="w-5 h-5 text-primary group-hover:opacity-100 transition-opacity" />
             <Cpu className="w-5 h-5 text-primary group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
}
