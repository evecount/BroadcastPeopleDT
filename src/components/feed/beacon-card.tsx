
'use client';

import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader 
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Zap, 
  Clock, 
  Users, 
  Radio, 
  Banknote,
  Cpu
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Beacon } from '@/lib/schemas/beacon';
import { useEffect, useState } from 'react';

interface BeaconCardProps {
  beacon: Beacon;
}

function TimeAgo({ date }: { date: string }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(new Date(date)));
  }, [date]);

  if (!timeAgo) {
    return null; // Don't render on the server or initial client render
  }

  return <span>Broadcasted {timeAgo} ago</span>;
}


export function BeaconCard({ beacon }: BeaconCardProps) {
  const isCommercial = beacon.project.compensation === 'COMMERCIAL';
  const isCollab = beacon.project.compensation === 'COLLAB';

  return (
    <Card className="w-full max-w-2xl bg-zinc-900 border-zinc-800 text-zinc-100 shadow-xl overflow-hidden hover:border-zinc-700 transition-colors duration-200 group">
      
      {/* HEADER: The Broadcaster Identity */}
      <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10 border border-zinc-700">
            <AvatarImage src={beacon.broadcaster.avatarUrl} />
            <AvatarFallback className="bg-zinc-800 text-zinc-400">
              {beacon.broadcaster.name.substring(0,2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-zinc-200">
                {beacon.broadcaster.name}
              </h3>
              <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-zinc-800 text-zinc-400 font-normal">
                {beacon.broadcaster.role}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-500 mt-0.5">
              <Clock className="w-3 h-3" />
              <TimeAgo date={beacon.createdAt} />
            </div>
          </div>
        </div>

        {/* The Live Pulse Indicator */}
        {beacon.status === 'ACTIVE' && (
          <div className="flex items-center gap-1.5 bg-green-950/30 border border-green-900/50 px-2 py-1 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-bold text-green-500 tracking-wider">LIVE SIGNAL</span>
          </div>
        )}
      </CardHeader>

      {/* BODY: The Mission Brief */}
      <CardContent className="space-y-4 pt-4">
        <div>
          <h2 className="text-xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
            {beacon.project.title}
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {beacon.project.description}
          </p>
        </div>

        {/* The Filter: Stack & Roles */}
        <div className="space-y-3 pt-2">
          
          {/* Roles Needed */}
          <div className="flex flex-wrap gap-2 items-center">
            <Users className="w-4 h-4 text-zinc-500" />
            {beacon.requirements.roles.map((role, i) => (
              <Badge key={i} className="bg-zinc-100 text-zinc-900 hover:bg-white border-none font-bold">
                {role}
              </Badge>
            ))}
          </div>

          {/* Tech Stack Required (The Search Engine fuel) */}
          <div className="flex flex-wrap gap-2 items-center">
            <Cpu className="w-4 h-4 text-blue-500" />
            {beacon.requirements.stack.map((tool, i) => (
              <Badge key={i} variant="outline" className="border-blue-900 text-blue-400 bg-blue-950/10">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      {/* FOOTER: The Contract & Action */}
      <CardFooter className="bg-zinc-950/50 border-t border-zinc-800 p-4 flex justify-between items-center">
        
        {/* Compensation Indicator */}
        <div className="flex items-center gap-2">
          {isCommercial ? (
            <Badge variant="outline" className="border-green-800 text-green-400 bg-green-950/10 gap-1">
              <Banknote className="w-3 h-3" /> Paid Rates
            </Badge>
          ) : isCollab ? (
            <Badge variant="outline" className="border-purple-800 text-purple-400 bg-purple-950/10 gap-1">
              <Zap className="w-3 h-3" /> Collab / RevShare
            </Badge>
          ) : (
            <Badge variant="outline" className="border-zinc-700 text-zinc-400 gap-1">
              Hybrid
            </Badge>
          )}
        </div>

        <Button size="sm" className="bg-white text-black hover:bg-amber-500 hover:text-white transition-colors">
          <Radio className="w-3 h-3 mr-2" />
          Tune In / Connect
        </Button>

      </CardFooter>
    </Card>
  );
}
