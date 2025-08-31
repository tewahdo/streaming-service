"use client";

import Link from "next/link";
import { useState } from "react";
import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import CategoryCard from "../components/CategoryCard";
import {
  trendingMovies,
  comedyMovies,
  dramaMovies,
  horrorMovies,
  romanceMovies,
  categories,
} from "../../data/movies";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const allMovies = [
    ...trendingMovies,
    ...comedyMovies,
    ...dramaMovies,
    ...horrorMovies,
    ...romanceMovies,
  ];

  const displayedMovies = selectedCategory
    ? allMovies.filter((movie) => movie.category === selectedCategory)
    : trendingMovies;

  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 py-10 space-y-12">
      <Hero movie={trendingMovies[0]} />

      {/* Browse by Category */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
        <div className="flex gap-4 flex-wrap mb-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat}
              name={cat}
              onClick={() =>
                setSelectedCategory(selectedCategory === cat ? null : cat)
              }
            />
          ))}
        </div>

        {selectedCategory && (
          <>
            <h3 className="text-2xl font-semibold mb-4">
              {selectedCategory} Movies
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {displayedMovies.map((movie) => (
                <Link key={movie.id} href={`/movies/${movie.id}`}>
                  <MovieCard movie={movie} />
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
