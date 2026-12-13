
import { Hero } from '../components/Hero';
import { MediaRow } from '../components/MediaCard';
import { ErrorState, GridSkeleton } from '../components/State';
import {
  useTrending,
  useTvRecommendations,
  usePopularIndonesia,
  useDiscover,
} from '../hooks/queries';
import type { DiscoverFilters } from '../types/tmdb';
import { AdBanner } from '../components/AdBanner';

const emptyFilters: DiscoverFilters = {
  genreId: null,
  country: null,
  year: null,
};

export default function HomePage() {
  // Trending
  const movies = useTrending('movie', 'week');
  const tv = useTrending('tv', 'week');

  // Rekomendasi serial berdasarkan serial trending pertama
  const recommendationId = tv.data?.results[0]?.id;
  const recommendations = useTvRecommendations(recommendationId);

  // Populer di Indonesia
  const popularIndonesia = usePopularIndonesia();

  // Film dan serial dengan tanggal rilis terbaru
  const latestMovies = useDiscover('movie', emptyFilters, 'newest', 1);
  const latestTV = useDiscover('tv', emptyFilters, 'newest', 1);

  return (
    <>
      {movies.data && movies.data.results.length > 0 && (
        <Hero items={movies.data.results} type="movie" />
      )}

      <div className="wrap">

        {/* REKOMENDASI UNTUKMU */}
        <section className="sec">
          <h2>Rekomendasi Untukmu</h2>

          {tv.isPending && <GridSkeleton count={6} />}

          {tv.isError && (
            <ErrorState
              error={tv.error}
              onRetry={() => tv.refetch()}
            />
          )}

          {recommendationId && recommendations.isPending && (
            <GridSkeleton count={6} />
          )}

          {recommendationId && recommendations.isError && (
            <ErrorState
              error={recommendations.error}
              onRetry={() => recommendations.refetch()}
            />
          )}

          {recommendations.data && (
            <MediaRow
              items={recommendations.data}
              type="tv"
            />
          )}
        </section>

        {/* POPULER DI INDONESIA */}
        <section className="sec">
          <h2>Populer di Indonesia</h2>

          {popularIndonesia.isPending && <GridSkeleton count={6} />}

          {popularIndonesia.isError && (
            <ErrorState
              error={popularIndonesia.error}
              onRetry={() => popularIndonesia.refetch()}
            />
          )}

          {popularIndonesia.data && (
            <MediaRow
              items={popularIndonesia.data.results}
              type="movie"
            />
          )}
        </section>

        <AdBanner src="/ads/Mie Ayam Khas Solo Delight.png" />

        {/* FILM TERBARU */}
        <section className="sec">
          <h2>Film Terbaru</h2>

          {latestMovies.isPending && <GridSkeleton count={6} />}

          {latestMovies.isError && (
            <ErrorState
              error={latestMovies.error}
              onRetry={() => latestMovies.refetch()}
            />
          )}

          {latestMovies.data && (
            <MediaRow
              items={latestMovies.data.results}
              type="movie"
            />
          )}
        </section>

        

        {/* SERIAL TERBARU */}
        <section className="sec">
          <h2>Serial Terbaru</h2>

          {latestTV.isPending && <GridSkeleton count={6} />}

          {latestTV.isError && (
            <ErrorState
              error={latestTV.error}
              onRetry={() => latestTV.refetch()}
            />
          )}

          {latestTV.data && (
            <MediaRow
              items={latestTV.data.results}
              type="tv"
            />
          )}
        </section>

      </div>
    </>
  );
}
