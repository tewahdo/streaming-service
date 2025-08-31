import { trendingMovies } from '../../data/movies';
import MovieCard from './MovieCard';

export default function Trending() {
  return (
    <section className="px-10 py-6">
      <h2 className="text-2xl font-bold mb-4">Trending Now</h2>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {trendingMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
