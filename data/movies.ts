export interface Movie {
  id: number;
  title: string;
  image: string;
  category: string;
  rating: number;
  year: number;
  video: string; // Video path
}

// Trending / Action / Sci-Fi
export const trendingMovies: Movie[] = [
  { id: 1, title: 'Avengers: Endgame', image: '/movies/avengers.jpg', category: 'Action', rating: 8.4, year: 2019, video: '/videos/avengers.mp4' },
  { id: 2, title: 'The Batman', image: '/movies/batman.jpg', category: 'Action', rating: 7.9, year: 2022, video: '/videos/batman.mp4' },
  { id: 3, title: 'Everything Everywhere All at Once', image: '/movies/eeaa.jpg', category: 'Sci-Fi', rating: 8.1, year: 2022, video: '/videos/eeaa.mp4' },
];

// Comedy
export const comedyMovies: Movie[] = [
  { id: 4, title: 'The Hangover', image: '/movies/hangover.jpg', category: 'Comedy', rating: 7.7, year: 2009, video: '/videos/hangover.mp4' },
  { id: 5, title: 'Superbad', image: '/movies/superbad.jpg', category: 'Comedy', rating: 7.6, year: 2007, video: '/videos/superbad.mp4' },
  { id: 6, title: 'Step Brothers', image: '/movies/stepbrothers.jpg', category: 'Comedy', rating: 6.9, year: 2008, video: '/videos/stepbrothers.mp4' },
  { id: 7, title: 'Bridesmaids', image: '/movies/bridesmaids.jpg', category: 'Comedy', rating: 6.8, year: 2011, video: '/videos/bridesmaids.mp4' },
  { id: 8, title: '21 Jump Street', image: '/movies/21jump.jpg', category: 'Comedy', rating: 7.2, year: 2012, video: '/videos/21jump.mp4' },
];

// Drama
export const dramaMovies: Movie[] = [
  { id: 9, title: 'The Godfather', image: '/movies/godfather.jpg', category: 'Drama', rating: 9.2, year: 1972, video: '/videos/godfather.mp4' },
  { id: 10, title: 'Forrest Gump', image: '/movies/forrestgump.jpg', category: 'Drama', rating: 8.8, year: 1994, video: '/videos/forrestgump.mp4' },
  { id: 11, title: 'Fight Club', image: '/movies/fightclub.jpg', category: 'Drama', rating: 8.8, year: 1999, video: '/videos/fightclub.mp4' },
  { id: 12, title: 'The Shawshank Redemption', image: '/movies/shawshank.jpg', category: 'Drama', rating: 9.3, year: 1994, video: '/videos/shawshank.mp4' },
  { id: 13, title: 'A Beautiful Mind', image: '/movies/beautifulmind.jpg', category: 'Drama', rating: 8.2, year: 2001, video: '/videos/beautifulmind.mp4' },
];

// Horror
export const horrorMovies: Movie[] = [
  { id: 14, title: 'It', image: '/movies/it.jpg', category: 'Horror', rating: 7.3, year: 2017, video: '/videos/it.mp4' },
  { id: 15, title: 'The Conjuring', image: '/movies/conjuring.jpg', category: 'Horror', rating: 7.5, year: 2013, video: '/videos/conjuring.mp4' },
  { id: 16, title: 'Insidious', image: '/movies/insidious.jpg', category: 'Horror', rating: 6.8, year: 2010, video: '/videos/insidious.mp4' },
  { id: 17, title: 'A Quiet Place', image: '/movies/quietplace.jpg', category: 'Horror', rating: 7.5, year: 2018, video: '/videos/quietplace.mp4' },
  { id: 18, title: 'Hereditary', image: '/movies/hereditary.jpg', category: 'Horror', rating: 7.3, year: 2018, video: '/videos/hereditary.mp4' },
];

// Romance
export const romanceMovies: Movie[] = [
  { id: 19, title: 'The Notebook', image: '/movies/notebook.jpg', category: 'Romance', rating: 7.8, year: 2004, video: '/videos/notebook.mp4' },
  { id: 20, title: 'Pride & Prejudice', image: '/movies/pride.jpg', category: 'Romance', rating: 7.8, year: 2005, video: '/videos/pride.mp4' },
  { id: 21, title: 'La La Land', image: '/movies/lalaland.jpg', category: 'Romance', rating: 8.0, year: 2016, video: '/videos/lalaland.mp4' },
  { id: 22, title: 'Titanic', image: '/movies/titanic.jpg', category: 'Romance', rating: 7.8, year: 1997, video: '/videos/titanic.mp4' },
  { id: 23, title: 'A Star is Born', image: '/movies/starisborn.jpg', category: 'Romance', rating: 7.6, year: 2018, video: '/videos/starisborn.mp4' },
];

// All categories
export const categories = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance'];
