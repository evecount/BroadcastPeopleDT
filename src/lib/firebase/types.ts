export type FilmSubmission = {
  filmmakerName: string;
  email: string;
  filmTitle: string;
  filmUrl: string;
  synopsis: string;
  genre: string;
};

export type RfpSubmission = {
  companyName: string;
  email: string;
  projectTitle: string;
  projectBriefUrl: string;
  description: string;
  projectType: string;
};

export type ScreeningSubmission = {
  filmTitle: string;
  location: string;
  date: string;
  time: string;
  ticketsUrl: string;
  contactEmail: string;
};
