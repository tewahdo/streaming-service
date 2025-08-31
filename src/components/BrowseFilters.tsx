'use client';

import { useState } from 'react';

interface Props {
  onFilter: (genre: string, year: string, language: string) => void;
}

export default function BrowseFilters({ onFilter }: Props) {
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [language, setLanguage] = useState('');

  const handleFilter = () => {
    onFilter(genre, year, language);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-800 rounded-lg items-center">
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="px-4 py-2 rounded-md bg-gray-700 text-white"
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
  min={1900}                    // minimum year
  max={new Date().getFullYear()} // maximum year (e.g., 2025)
  step={1}                       // increment/decrement step
  value={year}
  onChange={(e) => setYear(e.target.value)}
  className="px-4 py-2 bg-gray-700 text-white rounded w-32"
/>


      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="px-4 py-2 rounded-md bg-gray-700 text-white"
      >
        <option value="">All Languages</option>
        <option value="English">English</option>
        <option value="French">French</option>
        <option value="Spanish">Spanish</option>
        <option value="Amharic">Amharic</option>
      </select>

      <button
        onClick={handleFilter}
        className="px-6 py-2 bg-red-600 rounded-md hover:bg-red-700"
      >
        Filter
      </button>
    </div>
  );
}
