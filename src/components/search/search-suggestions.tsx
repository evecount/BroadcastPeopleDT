'use client';

import { Badge } from '@/components/ui/badge';

export function SearchSuggestions() {
  const searchSuggestions = [
    'Feel Good',
    'Thriller',
    'Documentary',
    'Classic',
    'Rom-Com',
    'Social Impact',
    'Community Stories',
    'Culture',
  ];

  const handleSuggestionClick = (suggestion: string) => {
    const input = document.querySelector('input[type="search"]') as HTMLInputElement;
    if (input) {
      input.value = suggestion;
      // Optionally, you could trigger a search event here
    }
  };

  return (
    <div className="mt-4 flex flex-wrap gap-2 justify-center items-center">
      <span className="text-sm text-muted-foreground">Try:</span>
      {searchSuggestions.map((suggestion) => (
        <Badge
          key={suggestion}
          variant="secondary"
          className="cursor-pointer hover:bg-primary/20 hover:text-primary transition-colors"
          onClick={() => handleSuggestionClick(suggestion)}
        >
          {suggestion}
        </Badge>
      ))}
    </div>
  );
}
