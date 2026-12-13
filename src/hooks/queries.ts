import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { discoverService, genreService, movieService, personService, searchService, trendingService, tvService } from '../api/services';
import type { DiscoverFilters, MediaType, SortKey, TimeWindow } from '../types/tmdb';

export const useGenres = (type: MediaType) =>
  useQuery({ queryKey: ['genres', type], queryFn: () => genreService.list(type), staleTime: 24 * 3_600_000 });

export const useCountries = () =>
  useQuery({ queryKey: ['countries'], queryFn: () => discoverService.countries(), staleTime: 7 * 24 * 3_600_000 });

export const useTrending = (type: MediaType, window: TimeWindow, page = 1) =>
  useQuery({ queryKey: ['trending', type, window, page], queryFn: () => trendingService.get(type, window, page), placeholderData: keepPreviousData });

export const usePopularIndonesia = () =>
  useQuery({
    queryKey: ['popular', 'indonesia'],
    queryFn: () => discoverService.popularInIndonesia(),
    placeholderData: keepPreviousData,
  });

export const useDiscover = (type: MediaType, filters: DiscoverFilters, sort: SortKey, page: number) =>
  useQuery({
    queryKey: ['discover', type, filters, sort, page],
    queryFn: () => discoverService.browse(type, filters, sort, page),
    placeholderData: keepPreviousData,
  });

export const useSearch = (query: string, page: number) =>
  useQuery({ queryKey: ['search', query, page], queryFn: () => searchService.multi(query, page), enabled: query.trim().length >= 2, placeholderData: keepPreviousData });

export const useMovieDetail = (id: number | undefined) =>
  useQuery({ queryKey: ['movie', id], queryFn: () => movieService.detail(id!), enabled: !!id });
export const useMovieRecommendations = (id: number | undefined) =>
  useQuery({ queryKey: ['movie', id, 'recs'], queryFn: () => movieService.recommendations(id!), enabled: !!id });

export const useTvDetail = (id: number | undefined) =>
  useQuery({ queryKey: ['tv', id], queryFn: () => tvService.detail(id!), enabled: !!id });
export const useTvSeason = (id: number | undefined, seasonNumber: number | undefined) =>
  useQuery({ queryKey: ['tv', id, 'season', seasonNumber], queryFn: () => tvService.season(id!, seasonNumber!), enabled: !!id && seasonNumber != null });
export const useTvRecommendations = (id: number | undefined) =>
  useQuery({ queryKey: ['tv', id, 'recs'], queryFn: () => tvService.recommendations(id!), enabled: !!id });

export const usePersonDetail = (id: number | undefined) =>
  useQuery({ queryKey: ['person', id], queryFn: () => personService.detail(id!), enabled: !!id });
export const usePersonCredits = (id: number | undefined) =>
  useQuery({ queryKey: ['person', id, 'credits'], queryFn: () => personService.combinedCredits(id!), enabled: !!id });