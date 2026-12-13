export type MediaType = 'movie' | 'tv';
export type SortKey = 'popularity' | 'top_rated' | 'newest' | 'oldest';
export type TimeWindow = 'day' | 'week';

/** Error TMDB: {status_code, status_message, success:false} pada 4xx/5xx. */
export interface TmdbErrorBody { status_code: number; status_message: string; success: false }

export interface Genre { id: number; name: string }

export interface Country {
  iso_3166_1: string;
  english_name: string;
  native_name: string;
}

export interface DiscoverFilters {
  genreId: number | null;
  country: string | null;
  year: number | null;
}

/** Item ringkas dari discover/trending/search/recommendations. */
export interface MediaSummary {
  id: number;
  media_type?: MediaType;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
}
export interface Paginated<T> { page: number; results: T[]; total_pages: number; total_results: number }

export interface CastMember { id: number; name: string; character: string; profile_path: string | null; order: number }
export interface CrewMember { id: number; name: string; job: string; department: string; profile_path: string | null }
export interface Credits { cast: CastMember[]; crew: CrewMember[] }

export interface MovieDetail {
  id: number; title: string; tagline: string | null; overview: string;
  release_date: string | null; runtime: number | null;
  poster_path: string | null; backdrop_path: string | null;
  vote_average: number; vote_count: number;
  genres: Genre[];
  production_companies: { id: number; name: string; logo_path: string | null }[];
  production_countries: { iso_3166_1: string; name: string }[];
  status: string;
  credits: Credits;
}

export interface EpisodeSummary {
  id: number; episode_number: number; name: string; overview: string;
  still_path: string | null; air_date: string | null; vote_average: number;
}
export interface SeasonSummary { id: number; season_number: number; name: string; episode_count: number; poster_path: string | null; air_date: string | null }
export interface SeasonDetail { id: number; season_number: number; name: string; overview: string; episodes: EpisodeSummary[] }

export interface TvDetail {
  id: number; name: string; tagline: string | null; overview: string;
  first_air_date: string | null; number_of_seasons: number; number_of_episodes: number;
  poster_path: string | null; backdrop_path: string | null;
  vote_average: number; vote_count: number;
  genres: Genre[]; status: string;
  seasons: SeasonSummary[];
  credits: Credits;
}

export interface PersonDetail {
  id: number; name: string; biography: string; profile_path: string | null;
  birthday: string | null; place_of_birth: string | null; known_for_department: string;
}
export interface PersonCombinedCredits { cast: (MediaSummary & { media_type: MediaType })[] }
