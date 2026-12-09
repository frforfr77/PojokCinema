const IMG = import.meta.env.VITE_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p';
export const posterUrl = (path: string | null, size: 'w185' | 'w300' | 'w500' = 'w300') => (path ? `${IMG}/${size}${path}` : null);
export const backdropUrl = (path: string | null, size: 'w780' | 'w1280' = 'w1280') => (path ? `${IMG}/${size}${path}` : null);
export const profileUrl = (path: string | null) => (path ? `${IMG}/w185${path}` : null);
