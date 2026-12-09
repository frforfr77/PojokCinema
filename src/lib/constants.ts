import type { SortKey } from '../types/tmdb';
export const SORTS: { key: SortKey; label: string }[] = [
  { key: 'popularity', label: 'Populer' },
  { key: 'top_rated', label: 'Rating tertinggi' },
  { key: 'newest', label: 'Terbaru' },
  { key: 'oldest', label: 'Terlama' },
];
/** Meniru floor vote_count di Fetcher.js asli supaya hasil tidak berisik, disederhanakan. */
export const toSortBy = (type: 'movie' | 'tv', sort: SortKey) => {
  if (sort === 'top_rated') return 'vote_average.desc';
  if (sort === 'newest') return type === 'movie' ? 'primary_release_date.desc' : 'first_air_date.desc';
  if (sort === 'oldest') return type === 'movie' ? 'primary_release_date.asc' : 'first_air_date.asc';
  return 'popularity.desc';
};
