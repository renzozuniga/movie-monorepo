import { render, screen } from '@testing-library/react';
import MovieCard from './MovieCard';
import { describe, it, expect } from 'vitest';
import React from 'react';

vi.mock('../../src/hooks/useFavorites', () => {
  return {
    default: () => ({
      data: [],
      addFavorite: vi.fn(),
      removeFavorite: vi.fn()
    })
  };
});

describe('MovieCard', () => {
  it('renders movie title and year', () => {
    render(
      <MovieCard
        movie={{
          imdbID: 'tt123',
          Title: 'Test Movie',
          Year: '2020',
          Poster: 'N/A'
        }}
      />
    );
    expect(screen.getByText('Test Movie')).toBeDefined();
    expect(screen.getByText('2020')).toBeDefined();
  });
});
