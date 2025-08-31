// components/VideoModal.tsx
'use client';

import { Movie } from '../../data/movies';

interface VideoModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export default function VideoModal({ movie, onClose }: VideoModalProps) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-gray-900 rounded-lg p-4 max-w-3xl w-full relative">
        <button
          className="absolute top-2 right-2 text-white text-2xl font-bold"
          onClick={onClose}
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-4">{movie.title}</h2>
        <video
          src={movie.video}
          controls
          autoPlay
          className="w-full rounded-lg"
        />
        <p className="mt-2 text-gray-300">
          Category: {movie.category} • Year: {movie.year} • ⭐ {movie.rating}
        </p>
      </div>
    </div>
  );
}
