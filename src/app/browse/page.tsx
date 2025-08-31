// app/browse/page.tsx
'use client';

import { useState } from 'react';
import { trendingMovies, comedyMovies, dramaMovies, horrorMovies, romanceMovies, Movie } from '../../../data/movies';
import MovieCard from '../../components/MovieCard';

export default function BrowsePage() {
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');

  const allMovies: Movie[] = [
    ...trendingMovies,
    ...comedyMovies,
    ...dramaMovies,
    ...horrorMovies,
    ...romanceMovies,
  ];

  const filteredMovies = allMovies.filter((movie) => {
    const matchCategory = category ? movie.category === category : true;
    const matchYear = year ? movie.year.toString() === year : true;
    return matchCategory && matchYear;
  });

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4">Browse Movies & TV Shows</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 text-white"
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Horror">Horror</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Romance">Romance</option>
        </select>

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 text-white"
        />
      </div>

      {/* Movies Grid */}
      <div className="flex flex-wrap gap-4">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p className="text-gray-400 mt-6">No movies found.</p>
      )}
    </div>
  );
}
