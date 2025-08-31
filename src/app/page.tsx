'use client';

import Link from 'next/link';
import Hero from '../components/Hero';
import MovieCard from '../components/MovieCard';
import CategoryCard from '../components/CategoryCard';
import {
  trendingMovies,
  comedyMovies,
  dramaMovies,
  horrorMovies,
  romanceMovies,
  categories,
} from '../../data/movies';

export default function Home() {
  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 py-10 space-y-12">

      {/* Hero */}
      <Hero movie={trendingMovies[0]} />

      {/* Trending Movies */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Trending Now</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {trendingMovies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <MovieCard movie={movie} />
            </Link>
          ))}
        </div>
      </section>

      {/* Other categories */}
      {[
        { title: 'Comedy', data: comedyMovies },
        { title: 'Drama', data: dramaMovies },
        { title: 'Horror', data: horrorMovies },
        { title: 'Romance', data: romanceMovies },
      ].map((section) => (
        <section key={section.title}>
          <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {section.data.map((movie) => (
              <Link key={movie.id} href={`/movie/${movie.id}`}>
                <MovieCard movie={movie} />
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* Browse by Category (clickable) */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat} href={`/browse/${cat}`}>
              <CategoryCard name={cat} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
