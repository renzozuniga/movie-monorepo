'use client';

import { useState } from 'react';
import useSearchMovies from '../../src/hooks/useSearchMovies';
import MovieCard from '../../src/components/MovieCard/MovieCard';
import Pagination from '../../src/components/Pagination';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useSearchMovies(query, page, { enabled: query.trim().length > 0 });

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Search Movies</h1>

      <div className="mb-4 flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Search movies e.g. Batman"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => {
            setPage(1);
          }}
        >
          Search
        </button>
      </div>

      {isLoading && <div>Loading...</div>}
      {isError && <div className="text-red-600">Error loading movies</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data?.movies?.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>

      <div className="mt-6">
        <Pagination
          page={page}
          totalResults={data?.totalResults ?? 0}
          onPageChange={(p) => setPage(p)}
        />
      </div>
    </main>
  );
}
