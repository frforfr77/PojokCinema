import { Hero } from '../components/Hero';
import { MediaRow } from '../components/MediaCard';
import { ErrorState, GridSkeleton } from '../components/State';
import { useTrending } from '../hooks/queries';

export default function HomePage() {
  const movies = useTrending('movie', 'week');
  const tv = useTrending('tv', 'week');

  return (
    <>
      {movies.data && movies.data.results.length > 0 && <Hero items={movies.data.results} type="movie" />}
      <div className="wrap">
        <section className="sec">
          <h2>Film trending minggu ini</h2>
          {movies.isPending && <GridSkeleton count={6} />}
          {movies.isError && <ErrorState error={movies.error} onRetry={() => movies.refetch()} />}
          {movies.data && <MediaRow items={movies.data.results} type="movie" />}
        </section>
        <section className="sec">
          <h2>Serial trending minggu ini</h2>
          {tv.isPending && <GridSkeleton count={6} />}
          {tv.isError && <ErrorState error={tv.error} onRetry={() => tv.refetch()} />}
          {tv.data && <MediaRow items={tv.data.results} type="tv" />}
        </section>
      </div>
    </>
  );
}
