import { useState } from 'react';

interface MoviePosterProps {
  title: string;
  poster: string;
}

/** Shows the poster, or a placeholder if there is no image or it fails to load. */
export function MoviePoster({ title, poster }: MoviePosterProps) {
  const [failedSrc, setFailedSrc] = useState('');
  const src = !poster || poster.startsWith('http') ? poster : `${import.meta.env.BASE_URL}${poster}`;

  if (!src || src === failedSrc)
    return (
      <div className="poster poster-empty" role="img" aria-label={`No poster for ${title}`}>
        No poster
      </div>
    );

  return (
    <img className="poster" src={src} alt={`Poster for ${title}`} loading="lazy" onError={() => setFailedSrc(src)} />
  );
}
