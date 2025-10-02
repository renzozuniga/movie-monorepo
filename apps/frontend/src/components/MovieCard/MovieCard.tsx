'use client';

import React from 'react';
import type { Movie } from '../../lib/api';
import useFavorites from '../../hooks/useFavorites';
import clsx from 'clsx';

export default function MovieCard({ movie }: { movie: Movie }) {
  const { data: favorites, addFavorite, removeFavorite } = useFavorites();
  const favs = favorites ?? [];
  const isFav = favs.some((m) => m.imdbID === movie.imdbID);

  const toggle = async () => {
    try {
      if (isFav) {
        await removeFavorite(movie.imdbID);
      } else {
        await addFavorite(movie.imdbID);
      }
    } catch (err) {
      console.error('Failed to toggle favorite', err);
    }
  };

  return (
    <article className="card">
      <div className="poster">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={`${movie.Title} poster`} className="object-cover w-full h-full rounded-md" loading="lazy" />
        ) : (
          <div className="text-sm text-gray-500 p-4">No poster available</div>
        )}
      </div>

      <div className="mt-3 flex-1">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <button
          onClick={toggle}
          className={clsx(
            'btn',
            isFav ? 'bg-red-600 text-white px-3 py-2 rounded-md' : 'btn-ghost'
          )}
          aria-pressed={isFav}
        >
          {isFav ? 'Remove' : 'Add'}
        </button>

        <a
          href={`https://www.imdb.com/title/${movie.imdbID}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          IMDB
        </a>
      </div>
    </article>
  );
}
