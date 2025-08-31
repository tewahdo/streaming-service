import { Movie } from '../../data/movies';
import MovieCard from './MovieCard';

interface Props {
  movie: Movie;
  similarMovies: Movie[];
}

export default function MovieDetails({ movie, similarMovies }: Props) {
  return (
    <div className="space-y-8 px-10 py-10">
      {/* Hero Banner */}
      <div
        className="relative h-[400px] bg-cover bg-center rounded-lg"
        style={{ backgroundImage: `url(${movie.image})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
          <h1 className="text-4xl font-bold">{movie.title}</h1>
          <p className="text-gray-300">{movie.category} • {movie.year}</p>
          <p className="text-yellow-400 mt-1">⭐ {movie.rating}</p>
        </div>
      </div>

      {/* Synopsis */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Synopsis</h2>
        <p className="text-gray-300">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor,
          dignissim sit amet, adipiscing nec, ultricies sed, dolor.
        </p>
      </section>

      {/* Cast */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Cast</h2>
        <p className="text-gray-300">Actor 1, Actor 2, Actor 3, Actor 4</p>
      </section>

      {/* Trailer */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Trailer</h2>
        <div className="aspect-video">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Trailer"
            className="w-full h-full rounded-lg"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Similar Movies */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Similar Recommendations</h2>
        <div className="flex space-x-4 overflow-x-auto">
          {similarMovies.map(sm => (
            <MovieCard key={sm.id} movie={sm} />
          ))}
        </div>
      </section>
    </div>
  );
}
