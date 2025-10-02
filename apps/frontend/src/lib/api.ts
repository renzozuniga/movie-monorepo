import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

export type Movie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

export async function searchMovies(query: string, page = 1) {
  const res = await axiosInstance.get('/movies', { params: { query, page } });
  return res.data as { page: number; totalResults: number; movies: Movie[] };
}

export async function fetchFavorites() {
  const res = await axiosInstance.get('/favorites');
  return res.data as Movie[];
}

export async function addFavorite(imdbID: string) {
  const res = await axiosInstance.post('/favorites', { imdbID });
  return res.data as Movie;
}

export async function removeFavorite(imdbID: string) {
  const res = await axiosInstance.delete(`/favorites/${imdbID}`);
  return res.data;
}
