'use client';

import Link from 'next/link';
import { Binary, Cpu, Radio, Layers, Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 py-20 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand and Description */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <span className="font-headline text-xl font-black italic tracking-tighter uppercase">
                <span className="text-primary">Broadcast</span> <span className="text-white">People</span>
              </span>
            </Link>
            <p className="text-xs font-mono uppercase tracking-tight text-muted-foreground max-w-sm leading-relaxed">
              Quantifying human domain expertise as high-fidelity data signals for the training of specialized expert AI models.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 px-2 py-1 rounded-none border border-primary/20 bg-primary/5 text-[9px] font-mono text-primary uppercase">
                <Radio className="w-3 h-3 animate-pulse" />
                <span>Matrix Node: 0x01</span>
              </div>
              <div className="text-[9px] font-mono text-muted-foreground uppercase tracking-[0.3em] opacity-50">
                Latent Logic Protocol v2.5
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-6">
            <h4 className="font-black italic uppercase text-[10px] tracking-[0.4em] text-primary/60">Matrix // Paths</h4>
            <nav className="flex flex-col gap-4">
              <Link href="/protocol" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Data Protocol</Link>
              <Link href="/creators" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Model Directory</Link>
              <Link href="/onboarding" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Initialize Signal</Link>
              <Link href="/faq" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Protocol FAQ</Link>
            </nav>
          </div>

          {/* Secondary Links */}
          <div className="space-y-6">
            <h4 className="font-black italic uppercase text-[10px] tracking-[0.4em] text-primary/60">Security // Sync</h4>
            <nav className="flex flex-col gap-4">
              <Link href="/partnerships" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Partnerships</Link>
              <Link href="#" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Privacy Protocol</Link>
              <Link href="#" className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Terms of Sync</Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-[0.4em]">
            &copy; 2026 Broadcast People // Human-AI Data Alignment // Node-Matrix-72
          </p>
          <div className="flex items-center gap-8 opacity-20 group">
             <Layers className="w-4 h-4 text-primary group-hover:opacity-100 transition-opacity" />
             <Binary className="w-4 h-4 text-primary group-hover:opacity-100 transition-opacity" />
             <Cpu className="w-4 h-4 text-primary group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
}
