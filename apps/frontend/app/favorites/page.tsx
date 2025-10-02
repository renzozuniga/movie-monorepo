'use client';

import useFavorites from '../../src/hooks/useFavorites';
import MovieCard from '../../src/components/MovieCard/MovieCard';

export default function FavoritesPage() {
  const { data: favorites, isLoading, isError } = useFavorites();

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Favorites</h1>

      {isLoading && <div>Loading favorites...</div>}
      {isError && <div className="text-red-600">Error loading favorites</div>}

      {favorites && favorites.length === 0 && <div>No favorites yet. Add some from Search.</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites?.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </main>
  );
}
