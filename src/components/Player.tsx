'use client';

import { useState } from 'react';

interface Props {
  videoSrc: string;
  subtitles?: string[];
}

export default function Player({ videoSrc, subtitles = [] }: Props) {
  const [quality, setQuality] = useState('720p');

  return (
    <div className="w-full max-w-5xl mx-auto">
      <video
        controls
        className="w-full rounded-lg bg-black"
        src={videoSrc}
        crossOrigin="anonymous"
      >
        {subtitles.map((sub, idx) => (
          <track
            key={idx}
            src={sub}
            kind="subtitles"
            srcLang="en"
            label="English"
            default={idx === 0}
          />
        ))}
      </video>

      <div className="mt-4 flex items-center gap-4">
        <span className="text-gray-300">Quality:</span>
        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          className="px-3 py-1 bg-gray-700 text-white rounded-md"
        >
          <option value="480p">480p</option>
          <option value="720p">720p</option>
          <option value="1080p">1080p</option>
        </select>
      </div>
    </div>
  );
}
