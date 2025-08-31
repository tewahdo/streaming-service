'use client';

import { useState } from 'react';

interface Props {
  onSearch: (query: string, category: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = () => {
    onSearch(query, category);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center p-4 bg-gray-800 rounded-lg">
      <input
        type="text"
        placeholder="Search movies or TV shows..."
        className="flex-1 px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        className="px-4 py-2 rounded-md bg-gray-700 text-white"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
        <option value="Drama">Drama</option>
        <option value="Horror">Horror</option>
        <option value="Sci-Fi">Sci-Fi</option>
        <option value="Romance">Romance</option>
      </select>
      <button
        onClick={handleSearch}
        className="px-6 py-2 bg-red-600 rounded-md hover:bg-red-700"
      >
        Search
      </button>
    </div>
  );
}
