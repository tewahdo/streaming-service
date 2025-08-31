import { trendingMovies } from '../../../../data/movies';
import Player from '../../../components/Player';

interface Props {
  params: { id: string };
}

export default function WatchPage({ params }: Props) {
  const movieId = parseInt(params.id);
  const movie = trendingMovies.find(m => m.id === movieId);

  if (!movie) return <p className="text-center text-gray-300 mt-20">Movie not found.</p>;

  return (
    <div className="px-10 py-10 space-y-6">
      <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
      <Player
        videoSrc="/sample-video.mp4" // Place a sample video in /public folder
        subtitles={['/sample-subtitles.vtt']} // Place a sample .vtt file in /public
      />
    </div>
  );
}
