import WatchlistItem from '../../components/WatchlistItem';
import { trendingMovies } from '../../../data/movies';

export default function ProfilePage() {
  const watchlist = trendingMovies.slice(0, 2); // dummy watchlist
  const history = trendingMovies.slice(1);      // dummy viewing history

  return (
    <div className="px-10 py-10 space-y-10">
      <h1 className="text-4xl font-bold">Your Profile</h1>

      {/* Watchlist */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Watchlist</h2>
        <div className="flex flex-col md:flex-row gap-6">
          {watchlist.map(movie => (
            <WatchlistItem key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Viewing History */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Viewing History</h2>
        <div className="flex flex-col md:flex-row gap-6">
          {history.map(movie => (
            <WatchlistItem key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
