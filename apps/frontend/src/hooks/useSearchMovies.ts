'use client';

import { useQuery } from '@tanstack/react-query';
import { searchMovies } from '../lib/api';

export default function useSearchMovies(query: string, page: number, options = { enabled: true }) {
  return useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => searchMovies(query, page),
    staleTime: 30_000,
    enabled: options.enabled && query.trim().length > 0
  });
}
