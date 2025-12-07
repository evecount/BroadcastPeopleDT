
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Radio, 
  Search, 
  Filter, 
  ArrowUpRight, 
  Zap, 
  Globe 
} from 'lucide-react';
import { BeaconCard } from '@/components/feed/beacon-card';
import type { Beacon } from '@/lib/schemas/beacon';

// --- DUMMY DATA (The "Live" Simulation) ---
const DEMO_BEACONS: Beacon[] = [
  {
    id: 'b_001',
    status: 'ACTIVE' as const,
    createdAt: new Date().toISOString(), // Just now
    broadcaster: {
      id: 'user_1',
      name: 'Alex Chen',
      role: 'Creative Technologist',
      avatarUrl: 'https://i.pravatar.cc/150?u=alex', // random avatar
    },
    project: {
      title: 'Neon Horizon (UE5 Short)',
      description: 'Prototyping a high-speed cyberpunk chase sequence using Luma Dream Machine for textures and Unreal Engine 5.4 for physics. Need a sound designer who understands "glitch" aesthetics.',
      compensation: 'COLLAB' as const,
    },
    requirements: {
      roles: ['Sound Designer', 'Foley Artist'],
      stack: ['Unreal Engine 5', 'FMOD', 'Ableton'],
    },
  },
  {
    id: 'b_002',
    status: 'ACTIVE' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    broadcaster: {
      id: 'user_2',
      name: 'Sarah Jenkins',
      role: 'Virtual Production Supervisor',
      avatarUrl: 'https://i.pravatar.cc/150?u=sarah',
    },
    project: {
      title: 'Fintech Commercial - Virtual Set',
      description: 'Looking for a frantic operator for a paid commercial shoot next Tuesday. We are shooting on an LED volume. Need someone familiar with Disguise servers.',
      compensation: 'COMMERCIAL' as const,
    },
    requirements: {
      roles: ['Volume Operator', 'Media Server Tech'],
      stack: ['Disguise', 'Notch', 'TouchDesigner'],
    },
  },
  {
    id: 'b_003',
    status: 'ACTIVE' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    broadcaster: {
      id: 'user_3',
      name: 'Davide Russo',
      role: 'Documentary Director',
      avatarUrl: 'https://i.pravatar.cc/150?u=davide',
    },
    project: {
      title: 'The Last Hawker (Color Grade)',
      description: 'Feature doc needs a final color grade. We shot on Red Komodo in low light. Seeking a stylized, gritty look, not clean commercial.',
      compensation: 'HYBRID' as const,
    },
    requirements: {
      roles: ['Colorist'],
      stack: ['DaVinci Resolve', 'Dehancer'],
    },
  },
];

export default function HomePage() {
  const [filter, setFilter] = useState<'ALL' | 'COMMERCIAL' | 'COLLAB'>('ALL');

  const filteredBeacons = DEMO_BEACONS.filter(beacon => {
    if (filter === 'ALL') return true;
    return beacon.project.compensation === filter;
  });

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-amber-500/30">
      
      {/* 1. HERO SECTION: The "Signal Tower" Vibe */}
      <section className="relative border-b border-zinc-800 bg-zinc-950/50 pt-20 pb-16 px-4 md:px-6 overflow-hidden">
        {/* Background ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <Badge variant="outline" className="border-amber-500/50 text-amber-500 bg-amber-950/10 px-3 py-1 mb-4">
            <Radio className="w-3 h-3 mr-2 animate-pulse" /> Signal Tower Online
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            Broadcast <span className="text-zinc-600">Your</span> Intent.
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Stop posting resumes. Start broadcasting signals. <br/>
            Connect with creators based on what they are building <em>right now</em>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* PRIMARY CTA: Broadcast */}
            <Button asChild size="lg" className="h-14 px-8 text-lg bg-amber-500 hover:bg-amber-600 text-black font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Link href="/onboarding"> 
                <Radio className="w-5 h-5 mr-2" />
                Broadcast Signal
              </Link>
            </Button>
            
            {/* SECONDARY CTA: Recover */}
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg border-zinc-700 hover:bg-zinc-800 hover:text-white">
              <Link href="/onboarding">
                <Globe className="w-5 h-5 mr-2" />
                Recover Legacy Site
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. THE CONTROL BAR: Filters & Search */}
      <div className="sticky top-16 z-30 bg-black/80 backdrop-blur-md border-b border-zinc-800 px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Status Filters */}
          <div className="flex items-center gap-2 bg-zinc-900/50 p-1 rounded-lg border border-zinc-800">
            <Button 
              variant={filter === 'ALL' ? 'secondary' : 'ghost'} 
              size="sm" onClick={() => setFilter('ALL')}
              className="text-xs"
            >
              All Signals
            </Button>
            <Button 
              variant={filter === 'COMMERCIAL' ? 'secondary' : 'ghost'} 
              size="sm" onClick={() => setFilter('COMMERCIAL')}
              className="text-xs text-green-400 hover:text-green-300"
            >
              <Zap className="w-3 h-3 mr-1" /> Commercial
            </Button>
            <Button 
              variant={filter === 'COLLAB' ? 'secondary' : 'ghost'} 
              size="sm" onClick={() => setFilter('COLLAB')}
              className="text-xs text-purple-400 hover:text-purple-300"
            >
              <Zap className="w-3 h-3 mr-1" /> Collab
            </Button>
          </div>

          {/* Stack Search */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input 
              placeholder="Filter by Stack (e.g. 'Unreal Engine', 'Red')" 
              className="pl-9 bg-zinc-900 border-zinc-800 focus:border-amber-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* 3. THE LIVE FEED: Beacon Cards */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Active Beacons */}
          {filteredBeacons.map((beacon) => (
            <BeaconCard key={beacon.id} beacon={beacon} />
          ))}

          {/* The "Broadcasting" Promo Card (Fills empty space) */}
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-4 hover:bg-zinc-900/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center">
              <Radio className="w-6 h-6 text-zinc-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Your Turn?</h3>
              <p className="text-zinc-500 text-sm max-w-xs mx-auto mt-2">
                Join 1,240 creators broadcasting their projects. The feed moves fast.
              </p>
            </div>
             <Button asChild variant="link" className="text-amber-500">
                <Link href="/onboarding">
                    Create Beacon <ArrowUpRight className="w-4 h-4 ml-1" />
                </Link>
            </Button>
          </div>

        </div>
      </main>

    </div>
  );
}

    