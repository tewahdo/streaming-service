'use client';
import { useState } from "react";
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Movie } from "../../data/movies";
import VideoModal from '../components/VideoModal';

export const metadata = {
  title: 'StreamX',
  description: 'Watch Movies & TV Shows Online',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  return (
    <html lang="en">
      <body className="bg-gray-900 text-white flex flex-col min-h-screen">
        <Navbar />

        {/* Pass setSelectedMovie to children via context or props */}
        <div className="flex-1">
          {children}
        </div>

        <Footer />

        <VideoModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      </body>
    </html>
  );
}
