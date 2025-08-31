import { Movie } from '../../data/movies';

interface Props {
  movie: Movie;
}

export default function WatchlistItem({ movie }: Props) {
  return (
    <div className="flex items-center bg-gray-800 rounded-lg p-4 space-x-4 shadow hover:scale-105 transition-transform">
      <img src={movie.image} alt={movie.title} className="w-24 h-32 object-cover rounded" />
      <div>
        <h3 className="text-lg font-bold">{movie.title}</h3>
        <p className="text-gray-300">{movie.category} • {movie.year}</p>
        <p className="text-yellow-400">⭐ {movie.rating}</p>
      </div>
    </div>
  );
}
