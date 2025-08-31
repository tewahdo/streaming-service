import Image from "next/image";
import { Movie } from "../../data/movies";

interface Props {
  movie: Movie;
}

export default function Hero({ movie }: Props) {
  return (
    <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-8">
      <Image
        src={movie.image}
        alt={movie.title}
        fill
        className="object-cover"
      />
      <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 p-4 rounded">
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p className="text-gray-300">{movie.category} • {movie.year} • ⭐ {movie.rating}</p>
      </div>
    </div>
  );
}
