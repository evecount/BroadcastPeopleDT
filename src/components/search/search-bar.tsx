
'use client';

import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { SearchSuggestions } from '@/components/search/search-suggestions';

export function SearchBar() {
  return (
    <div className="mt-8 max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by film, genre, or filmmaker..."
          className="pl-10 h-12 text-base rounded-full shadow-sm"
        />
      </div>
      <SearchSuggestions />
    </div>
  );
}
