
import { useSearchParams } from 'react-router-dom';
import { MediaCard } from '../components/MediaCard';
import { Pagination } from '../components/Pagination';
import {
  EmptyState,
  ErrorState,
  GridSkeleton,
} from '../components/State';
import { useSearch } from '../hooks/queries';

export default function SearchPage() {
  const [sp, setSp] = useSearchParams();

  const q = (sp.get('q') ?? '').trim();

  const page = Math.max(
    1,
    parseInt(sp.get('page') ?? '1', 10) || 1
  );

  const res = useSearch(q, page);

  // Tampilkan hanya film dan serial
  const items = (res.data?.results ?? []).filter(
    (r) =>
      r.media_type === 'movie' ||
      r.media_type === 'tv'
  );

  return (
    <div className="wrap">

      {/* STATUS PENCARIAN */}
      {q.length >= 2 && res.isPending && (
        <GridSkeleton />
      )}

      {/* ERROR */}
      {res.isError && (
        <ErrorState
          error={res.error}
          onRetry={() => res.refetch()}
        />
      )}

      {/* TIDAK ADA HASIL */}
      {res.isSuccess && items.length === 0 && (
        <EmptyState
          title={`Tidak ada hasil untuk “${q}”`}
          hint="Coba kata kunci lain."
        />
      )}

      {/* HASIL PENCARIAN */}
      {items.length > 0 && res.data && (
        <>
          <p style={{ color: 'var(--muted)' }}>
            {res.data.total_results} hasil
          </p>

          <div className="grid">
            {items.map((item) => (
              <MediaCard
                key={`${item.media_type}-${item.id}`}
                item={item}
                type={item.media_type!}
              />
            ))}
          </div>

          {/* PAGINATION */}
          <Pagination
            page={page}
            totalPages={Math.min(
              res.data.total_pages,
              500
            )}
            onChange={(p) =>
              setSp({
                q,
                page: String(p),
              })
            }
          />
        </>
      )}
    </div>
  );
}
