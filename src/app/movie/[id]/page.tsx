'use client';

import { useParams } from 'next/navigation';
import {
  Movie,
  trendingMovies,
  comedyMovies,
  dramaMovies,
  horrorMovies,
  romanceMovies,
} from '../../../../data/movies';

export default function MoviePage() {
  const params = useParams();
  const movieIdStr = Array.isArray(params.id) ? params.id[0] : params.id;
  const movieId = parseInt(movieIdStr || '0');

  const allMovies: Movie[] = [
    ...trendingMovies,
    ...comedyMovies,
    ...dramaMovies,
    ...horrorMovies,
    ...romanceMovies,
  ];

  const movie = allMovies.find((m) => m.id === movieId);

  if (!movie) return <p className="p-6 text-white">Movie not found</p>;

  return (
    <div className="p-6 flex flex-col items-center bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      <video
        src={movie.video}
        controls
        autoPlay
        className="w-full max-w-3xl rounded-lg"
      />
      <p className="mt-4 text-gray-300">
        Category: {movie.category} • Year: {movie.year} • ⭐ {movie.rating}
      </p>
    </div>
  );
}
