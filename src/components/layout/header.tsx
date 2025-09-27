import Link from 'next/link';
import { Clapperboard, Film, Calendar, Users, Handshake, BookOpen, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  return (
    <header className="bg-card/80 border-b backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
              <Clapperboard className="w-8 h-8" />
              <span className="font-headline">Broadcast People</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <Users className="mr-2 h-4 w-4" /> Directory <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                   <Link href="/filmmakers">Filmmakers</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/agencies">Agencies</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" asChild>
              <Link href="/screenings">
                <Calendar className="mr-2 h-4 w-4" /> Screenings
              </Link>
            </Button>
             <Button variant="ghost" asChild>
              <Link href="/partners">
                <Handshake className="mr-2 h-4 w-4" /> Partners
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/resources">
                <BookOpen className="mr-2 h-4 w-4" /> Resources
              </Link>
            </Button>
            <Button asChild variant="accent">
              <Link href="/submit">
                <Film className="mr-2 h-4 w-4" /> Submit Film
              </Link>
            </Button>
          </nav>
          {/* A mobile menu could be added here using a Sheet component */}
        </div>
      </div>
    </header>
  );
}
