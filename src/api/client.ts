import axios, { AxiosError } from 'axios';
import type { TmdbErrorBody } from '../types/tmdb';

export class ApiError extends Error {
  constructor(message: string, public status: number | null) { super(message); this.name = 'ApiError'; }
}

const API_KEY = import.meta.env.VITE_TMDB_API;

export const tmdb = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3',
  timeout: 15_000,
  params: { api_key: API_KEY },
});

tmdb.interceptors.response.use(
  (r) => r,
  (err: AxiosError<Partial<TmdbErrorBody>>) => {
    if (!API_KEY) throw new ApiError('VITE_TMDB_API belum diisi di file .env.', null);
    if (err.response) {
      const status = err.response.status;
      const msg = err.response.data?.status_message;
      if (status === 401) throw new ApiError('API key TMDB tidak valid. Periksa VITE_TMDB_API di .env.', 401);
      if (status === 404) throw new ApiError('Data tidak ditemukan.', 404);
      throw new ApiError(msg || `Permintaan ke TMDB gagal (${status}).`, status);
    }
    if (err.code === 'ECONNABORTED') throw new ApiError('Permintaan melewati batas waktu.', null);
    throw new ApiError('Tidak dapat menghubungi TMDB. Periksa koneksi internet Anda.', null);
  },
);
