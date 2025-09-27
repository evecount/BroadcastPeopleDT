import type { Film, Filmmaker, Screening, Comment } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (!img) {
    return { imageUrl: 'https://picsum.photos/seed/default/400/600', imageHint: 'placeholder' };
  }
  return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const filmmakers: Filmmaker[] = [
  {
    id: 'filmmaker-1',
    name: 'Ava Chen',
    bio: 'An award-winning director known for her visually stunning and emotionally resonant storytelling. Based in San Francisco, Ava focuses on narratives that explore the human condition in urban landscapes.',
    location: 'San Francisco, CA',
    ...getImage('filmmaker-1-avatar'),
  },
  {
    id: 'filmmaker-2',
    name: 'Leo Rodriguez',
    bio: 'A documentary filmmaker from Austin, Texas, with a passion for social justice issues. Leos work is characterized by its raw honesty and deep empathy for its subjects.',
    location: 'Austin, TX',
    ...getImage('filmmaker-2-avatar'),
  },
  {
    id: 'filmmaker-3',
    name: 'Sofia Benali',
    bio: 'A Chicago-based experimental filmmaker who challenges conventional narrative structures. Sofias films are a vibrant collage of sound, image, and emotion.',
    location: 'Chicago, IL',
    ...getImage('filmmaker-3-avatar'),
  }
];

export const films: Film[] = [
  {
    id: 'film-1',
    title: 'Echoes of the Bay',
    synopsis: 'A sound engineer in San Francisco discovers a mysterious frequency that connects her to the citys past, forcing her to confront a forgotten history and her own familys secrets.',
    filmmakerId: 'filmmaker-1',
    genre: 'Mystery',
    year: 2023,
    ...getImage('film-1-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-2',
    title: 'The Last Harvest',
    synopsis: 'This documentary follows a family of farmers in rural Texas during a season of unprecedented drought, exploring themes of resilience, tradition, and the changing climate.',
    filmmakerId: 'filmmaker-2',
    genre: 'Documentary',
    year: 2022,
    ...getImage('film-2-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-3',
    title: 'City in Fragments',
    synopsis: 'An experimental film that captures the soul of Chicago through a series of disjointed but interconnected vignettes, exploring the beauty and chaos of urban life.',
    filmmakerId: 'filmmaker-3',
    genre: 'Experimental',
    year: 2024,
    ...getImage('film-3-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-4',
    title: 'Golden Gate Glow',
    synopsis: 'A short, poetic film capturing the interplay of light and fog on the Golden Gate Bridge over 24 hours. A visual love letter to a city landmark.',
    filmmakerId: 'filmmaker-1',
    genre: 'Short Film',
    year: 2021,
    ...getImage('film-4-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-5',
    title: 'Keep Austin Weird',
    synopsis: 'A quirky look at the vibrant and eccentric personalities that make Austin a unique cultural hub, told through the lens of its street performers and local artists.',
    filmmakerId: 'filmmaker-2',
    genre: 'Documentary',
    year: 2023,
    ...getImage('film-5-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-6',
    title: 'Windy City Blues',
    synopsis: 'A musician grapples with creative block and the pressures of fame in this moody, atmospheric drama set against the backdrop of Chicagos legendary blues scene.',
    filmmakerId: 'filmmaker-3',
    genre: 'Drama',
    year: 2022,
    ...getImage('film-6-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
    {
    id: 'film-7',
    title: 'Cable Car Rhapsody',
    synopsis: 'A romantic comedy where two strangers have a chance encounter on a San Francisco cable car, leading to a day of spontaneous adventure through the city.',
    filmmakerId: 'filmmaker-1',
    genre: 'Rom-Com',
    year: 2024,
    ...getImage('film-7-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-8',
    title: 'Concrete Canvas',
    synopsis: 'Exploring the underground world of graffiti and street art, this documentary highlights the talent and stories of artists who use the city itself as their canvas.',
    filmmakerId: 'filmmaker-3',
    genre: 'Documentary',
    year: 2023,
    ...getImage('film-8-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];

export const screenings: Screening[] = [
  {
    id: 'screening-1',
    filmId: 'film-1',
    location: 'The Roxie Theater, San Francisco',
    date: 'October 25, 2024',
    time: '7:00 PM',
    ticketsUrl: '#',
  },
  {
    id: 'screening-2',
    filmId: 'film-2',
    location: 'Austin Film Society Cinema, Austin',
    date: 'November 5, 2024',
    time: '8:30 PM',
    ticketsUrl: '#',
  },
  {
    id: 'screening-3',
    filmId: 'film-6',
    location: 'Music Box Theatre, Chicago',
    date: 'November 12, 2024',
    time: '9:00 PM',
    ticketsUrl: '#',
  },
];

export const comments: Comment[] = [
    {
        id: 'comment-1',
        filmId: 'film-1',
        author: 'FilmFan22',
        text: 'The sound design in this was incredible! It really felt like the city was a character. Amazing work.',
        timestamp: '2024-05-10T14:48:00.000Z'
    },
    {
        id: 'comment-2',
        filmId: 'film-1',
        author: 'Cinephile_Chris',
        text: 'A truly unique mystery. I was hooked from the first scene. Ava Chen is a master of atmosphere!',
        timestamp: '2024-05-11T18:21:00.000Z'
    },
    {
        id: 'comment-3',
        filmId: 'film-2',
        author: 'DocLover',
        text: 'Heartbreaking and important. This film should be required viewing. It really puts a human face on the climate crisis.',
        timestamp: '2024-05-12T10:05:00.000Z'
    }
];
