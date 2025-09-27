import type { Film, Filmmaker, Screening, Comment, Agency } from './types';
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
  },
  {
    id: 'filmmaker-4',
    name: 'Tan Ah Loke',
    bio: 'Tan Ah Loke is a director from Singapore, known for his poignant dramas.',
    location: 'Singapore',
    ...getImage('filmmaker-4-avatar'),
  },
  {
    id: 'filmmaker-5',
    name: 'Bong Joon-ho',
    bio: 'Bong Joon-ho is a South Korean film director, producer and screenwriter. He rose to international prominence for his film Parasite (2019), which won the Academy Awards for Best Picture, Best Director, and Best Original Screenplay.',
    location: 'Seoul, South Korea',
    ...getImage('filmmaker-5-avatar'),
  },
  {
    id: 'filmmaker-6',
    name: 'Hayao Miyazaki',
    bio: 'Hayao Miyazaki is a Japanese animated film director, producer, screenwriter, animator, author, and manga artist. A co-founder of Studio Ghibli, he has attained international acclaim as a masterful storyteller and as a maker of animated feature films.',
    location: 'Tokyo, Japan',
    ...getImage('filmmaker-6-avatar'),
  },
  {
    id: 'filmmaker-7',
    name: 'Zhang Yimou',
    bio: 'Zhang Yimou is a Chinese film director, producer, writer and actor, and former cinematographer. He is part of the Fifth Generation of Chinese filmmakers, and has made a name for himself with films like "Hero" and "House of Flying Daggers".',
    location: 'Beijing, China',
    ...getImage('filmmaker-7-avatar'),
  },
  {
    id: 'filmmaker-8',
    name: 'Satyajit Ray',
    bio: 'Satyajit Ray was an Indian filmmaker, screenwriter, documentary filmmaker, author, essayist, lyricist, magazine editor, illustrator, calligrapher, and music composer. He is celebrated for works such as "The Apu Trilogy".',
    location: 'Kolkata, India',
    ...getImage('filmmaker-8-avatar'),
  },
  {
    id: 'filmmaker-9',
    name: 'Anthony Chen',
    bio: "Anthony Chen is a Singaporean film director, screenwriter and producer. He is the first Singaporean to be awarded the Caméra d'Or in the Cannes Film Festival for his debut feature film 'Ilo Ilo' (2013). His films often explore family dynamics and Singaporean identity.",
    location: 'Singapore',
    ...getImage('filmmaker-9-avatar'),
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
  },
  {
    id: 'film-9',
    title: 'Forever Fever',
    synopsis: 'A classic Singaporean film about a man obsessed with John Travolta who enters a dance competition.',
    filmmakerId: 'filmmaker-4',
    genre: 'Comedy',
    year: 1998,
    ...getImage('film-9-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'film-10',
    title: 'Parasite',
    synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    filmmakerId: 'filmmaker-5',
    genre: 'Thriller',
    year: 2019,
    ...getImage('film-10-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
   {
    id: 'film-11',
    title: 'Ilo Ilo',
    synopsis: 'A story of the relationship between a family of three and their newly-arrived Filipino maid, Teresa, who has come to Singapore in search of a better life.',
    filmmakerId: 'filmmaker-9',
    genre: 'Drama',
    year: 2013,
    ...getImage('film-11-poster'),
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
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

export const agencies: Agency[] = [
  {
    id: 'agency-1',
    name: 'Starlight PR',
    bio: 'A leading public relations firm specializing in promoting independent films and securing festival placements. We get your story seen.',
    location: 'Los Angeles, CA',
    specialty: 'Public Relations',
    ...getImage('agency-1-logo'),
  },
  {
    id: 'agency-2',
    name: 'Reel Impact Marketing',
    bio: 'We design and execute data-driven marketing campaigns to connect films with their target audience. From social media to grassroots outreach.',
    location: 'New York, NY',
    specialty: 'Marketing',
    ...getImage('agency-2-logo'),
  },
  {
    id: 'agency-3',
    name: 'Cine-Ad Creative',
    bio: 'Specialists in creating stunning trailers, posters, and key art that capture the essence of a film and entice audiences.',
    location: 'London, UK',
    specialty: 'Advertising',
    ...getImage('agency-3-logo'),
  },
   {
    id: 'agency-4',
    name: 'Indie Buzz',
    bio: 'We help independent filmmakers navigate the complex world of distribution and PR, with a focus on digital strategy and community building.',
    location: 'Austin, TX',
    specialty: 'PR & Marketing',
    ...getImage('agency-4-logo'),
  },
];
