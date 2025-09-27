export type Film = {
  id: string;
  title: string;
  synopsis: string;
  filmmakerId: string;
  genre: string;
  year: number;
  imageUrl: string;
  imageHint: string;
  videoUrl: string;
};

export type Filmmaker = {
  id: string;
  name: string;
  bio: string;
  location: string;
  imageUrl: string;
  imageHint: string;
};

export type Agency = {
  id: string;
  name: string;
  bio: string;
  location: string;
  specialty: string;
  imageUrl: string;
  imageHint: string;
};

export type Screening = {
  id: string;
  filmId: string;
  location: string;
  date: string;
  time: string;
  ticketsUrl: string;
};

export type Comment = {
  id: string;
  filmId: string;
  author: string;
  text: string;
  timestamp: string;
};
