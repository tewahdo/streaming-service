'use client';
import { Movie } from '../../data/movies';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="w-48 flex-shrink-0 rounded-lg overflow-hidden bg-gray-800 cursor-pointer hover:scale-105 transition-transform">
      <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover" />
      <div className="p-2">
        <h3 className="font-bold">{movie.title}</h3>
        <p>⭐ {movie.rating}</p>
      </div>
    </div>
  );
}
