import { tmdb } from '../client';
import { toSortBy } from '../../lib/constants';
import type {
  Country, Credits, DiscoverFilters, Genre, MediaType, MovieDetail, Paginated, MediaSummary, PersonCombinedCredits,
  PersonDetail, SeasonDetail, SortKey, TimeWindow, TvDetail,
} from '../../types/tmdb';

const today = () => new Date().toISOString().slice(0, 10);

export const genreService = {
  // GET /genre/{movie|tv}/list
  list: async (type: MediaType) => (await tmdb.get<{ genres: Genre[] }>(`/genre/${type}/list`)).data.genres,
};

export const discoverService = {
  // Daftar negara yang didukung TMDB
  countries: async () =>
    (await tmdb.get<Country[]>('/configuration/countries', { params: { language: 'id-ID' } })).data,

  // GET /discover/movie — populer dengan konteks region Indonesia
  popularInIndonesia: async () =>
    (await tmdb.get<Paginated<MediaSummary>>('/discover/movie', {
      params: {
        language: 'id-ID',
        region: 'ID',
        sort_by: 'popularity.desc',
        include_adult: false,
        page: 1,
      },
    })).data,

  // GET /discover/{movie|tv}
  browse: async (type: MediaType, filters: DiscoverFilters, sort: SortKey, page: number) => {
    const sortBy = toSortBy(type, sort);
    const params: Record<string, string | number | boolean> = {
      page, sort_by: sortBy, include_adult: false,
    };

    if (filters.genreId) params.with_genres = filters.genreId;
    if (filters.country) params.with_origin_country = filters.country;

    if (filters.year) {
      params[type === 'movie' ? 'primary_release_year' : 'first_air_date_year'] = filters.year;
    }

    if (sortBy.startsWith('vote_average')) params['vote_count.gte'] = 300;
    else if (sortBy !== 'popularity.desc') params['vote_count.gte'] = 50;

    if (sortBy.endsWith('.desc') && sortBy.includes('date')) {
      params[type === 'movie' ? 'primary_release_date.lte' : 'first_air_date.lte'] = today();
    }

    const res = await tmdb.get<Paginated<MediaSummary>>(`/discover/${type}`, { params });
    return res.data;
  },
};

export const trendingService = {
  // GET /trending/{movie|tv}/{time_window}
  get: async (type: MediaType, window: TimeWindow, page: number) =>
    (await tmdb.get<Paginated<MediaSummary>>(`/trending/${type}/${window}`, { params: { page } })).data,
};

export const searchService = {
  // GET /search/multi
  multi: async (query: string, page: number) =>
    (await tmdb.get<Paginated<MediaSummary>>('/search/multi', { params: { query, page, include_adult: false } })).data,
};

export const movieService = {
  // GET /movie/{id}?append_to_response=credits
  detail: async (id: number) => (await tmdb.get<MovieDetail>(`/movie/${id}`, { params: { append_to_response: 'credits' } })).data,
  // GET /movie/{id}/recommendations
  recommendations: async (id: number) => (await tmdb.get<Paginated<MediaSummary>>(`/movie/${id}/recommendations`)).data.results,
};

export const tvService = {
  // GET /tv/{id}?append_to_response=credits
  detail: async (id: number) => (await tmdb.get<TvDetail>(`/tv/${id}`, { params: { append_to_response: 'credits' } })).data,
  // GET /tv/{id}/season/{season_number}
  season: async (id: number, seasonNumber: number) =>
    (await tmdb.get<SeasonDetail>(`/tv/${id}/season/${seasonNumber}`)).data,
  // GET /tv/{id}/recommendations
  recommendations: async (id: number) => (await tmdb.get<Paginated<MediaSummary>>(`/tv/${id}/recommendations`)).data.results,
};

export const personService = {
  // GET /person/{id}
  detail: async (id: number) => (await tmdb.get<PersonDetail>(`/person/${id}`)).data,
  // GET /person/{id}/combined_credits
  combinedCredits: async (id: number) => (await tmdb.get<PersonCombinedCredits>(`/person/${id}/combined_credits`)).data,
};

export type { Credits };
