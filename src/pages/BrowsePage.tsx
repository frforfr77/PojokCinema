
import { useSearchParams } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { MediaGrid } from '../components/MediaCard';
import { Pagination } from '../components/Pagination';
import {
  EmptyState,
  ErrorState,
  GridSkeleton,
} from '../components/State';
import { useDiscover } from '../hooks/queries';

import type { MediaType, SortKey } from '../types/tmdb';

export default function BrowsePage({ type }: { type: MediaType }) {
  const [sp, setSp] = useSearchParams();

  const isTV = type === 'tv';

  const genreId = sp.get('genre')
    ? Number(sp.get('genre'))
    : null;

  const sort = (sp.get('sort') as SortKey) || 'popularity';

  const page = Math.max(
    1,
    parseInt(sp.get('page') ?? '1', 10) || 1
  );

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp);

    Object.entries(patch).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });

    if (!('page' in patch)) next.delete('page');

    setSp(next);
  };

 

  // Data khusus Hero: selalu populer dan tidak terpengaruh filter katalog.
  const heroList = useDiscover(type, null, 'popularity', 1);

  // Data katalog: mengikuti filter, sorting, dan pagination.
  const list = useDiscover(type, genreId, sort, page);

  return (
    <>
      {/* HERO BANNER */}
      {heroList.data?.results.length ? (
        <Hero items={heroList.data.results} type={type} />
      ) : null}

      <main className="browse-page">
        <div className="wrap">

          {/* RESULTS */}
          <section className="browse-results">
            <div className="browse-results-heading">
              <h2>
                {isTV ? 'Daftar Serial' : 'Daftar Film'}
              </h2>

              {list.data && <span>Halaman {page}</span>}
            </div>

            {list.isPending && <GridSkeleton />}

            {list.isError && (
              <ErrorState
                error={list.error}
                onRetry={() => list.refetch()}
              />
            )}

            {list.isSuccess && list.data.results.length === 0 && (
              <EmptyState
                title="Tidak ada judul"
                hint="Coba pilih genre atau urutan lainnya."
              />
            )}

            {list.data && list.data.results.length > 0 && (
              <>
                <MediaGrid
                  items={list.data.results}
                  type={type}
                />

                <Pagination
                  page={page}
                  totalPages={Math.min(list.data.total_pages, 500)}
                  onChange={(p) => set({ page: String(p) })}
                />
              </>
            )}
          </section>

        </div>
      </main>
    </>
  );
}
