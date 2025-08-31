'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchBar from '../../components/SearchBar';
import {
  Movie,
  trendingMovies,
  comedyMovies,
  dramaMovies,
  horrorMovies,
  romanceMovies,
} from '../../../data/movies';

export default function SearchPage() {
  const [results, setResults] = useState<Movie[]>([]);

  const allMovies: Movie[] = [
    ...trendingMovies,
    ...comedyMovies,
    ...dramaMovies,
    ...horrorMovies,
    ...romanceMovies,
  ];

  const handleSearch = (query: string, category: string) => {
    const filtered = allMovies.filter((movie) => {
      const matchesQuery = movie.title.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category ? movie.category === category : true;
      return matchesQuery && matchesCategory;
    });
    setResults(filtered);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Search Movies & TV Shows</h1>

      <SearchBar onSearch={handleSearch} />

      <div className="mt-6 space-y-4">
        {results.length > 0 ? (
          results.map((movie) => (
            <Link key={movie.id} href={`/movies/${movie.id}`}>
              <div className="border p-4 rounded bg-gray-800 cursor-pointer hover:bg-gray-700">
                <p className="font-bold">{movie.title}</p>
                <p>
                  ⭐ {movie.rating} • {movie.category} • {movie.year}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-400">No results found.</p>
        )}
      </div>
    </div>
  );
}
