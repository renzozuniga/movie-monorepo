'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addFavorite, fetchFavorites, removeFavorite } from '../lib/api';
import type { Movie } from '../lib/api';

export default function useFavorites() {
  const qc = useQueryClient();

  const query = useQuery<Movie[], Error>({
    queryKey: ['favorites'],
    queryFn: fetchFavorites,
    staleTime: 60_000
  });

  const addMut = useMutation<Movie, unknown, string, { previous: Movie[] | null }>({
    mutationFn: (imdbID: string) => addFavorite(imdbID),
    onMutate: async (imdbID: string) => {
      await qc.cancelQueries({ queryKey: ['favorites'] });
      const previous = qc.getQueryData<Movie[]>(['favorites']) ?? [];
      qc.setQueryData<Movie[]>(['favorites'], (old = []) => {
        if (old.some((m) => m.imdbID === imdbID)) return old;
        return [{ imdbID, Title: 'Loading...', Year: '', Poster: '' }, ...old];
      });
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(['favorites'], context.previous);
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['favorites'] })
  });

  const removeMut = useMutation<unknown, unknown, string, { previous: Movie[] | null }>({
    mutationFn: (imdbID: string) => removeFavorite(imdbID),
    onMutate: async (imdbID: string) => {
      await qc.cancelQueries({ queryKey: ['favorites'] });
      const previous = qc.getQueryData<Movie[]>(['favorites']) ?? [];
      qc.setQueryData<Movie[]>(['favorites'], (old = []) => old.filter((m) => m.imdbID !== imdbID));
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(['favorites'], context.previous);
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['favorites'] })
  });

  return {
    ...query,
    addFavorite: addMut.mutateAsync,
    removeFavorite: removeMut.mutateAsync
  };
}
