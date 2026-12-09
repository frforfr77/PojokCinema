import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MediaCard } from '../components/MediaCard';
import { Pagination } from '../components/Pagination';
import { EmptyState, ErrorState, GridSkeleton } from '../components/State';
import { useSearch } from '../hooks/queries';

export default function SearchPage() {
  const [sp, setSp] = useSearchParams();
  const q = (sp.get('q') ?? '').trim();
  const page = Math.max(1, parseInt(sp.get('page') ?? '1', 10) || 1);
  const [text, setText] = useState(q);
  useEffect(() => setText(q), [q]);
  useEffect(() => {
    const t = setTimeout(() => { if (text.trim() !== q) setSp(text.trim() ? { q: text.trim() } : {}, { replace: true }); }, 400);
    return () => clearTimeout(t);
  }, [text, q, setSp]);
  const res = useSearch(q, page);
  // search/multi juga mengembalikan 'person'; tampilkan hanya film & serial.
  const items = (res.data?.results ?? []).filter((r) => r.media_type === 'movie' || r.media_type === 'tv');

  return (
    <div className="wrap">
      <div className="bar"><input className="sbox" style={{ width: 'min(480px,100%)' }} autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Ketik judul (min. 2 karakter)" aria-label="Kata kunci" /></div>
      {q.length < 2 && <EmptyState title="Cari film atau serial" hint="Masukkan minimal 2 karakter." />}
      {q.length >= 2 && res.isPending && <GridSkeleton />}
      {res.isError && <ErrorState error={res.error} onRetry={() => res.refetch()} />}
      {res.isSuccess && items.length === 0 && <EmptyState title={`Tidak ada hasil untuk “${q}”`} hint="Coba kata kunci lain." />}
      {items.length > 0 && res.data && (
        <>
          <p style={{ color: 'var(--muted)' }}>{res.data.total_results} hasil</p>
          <div className="grid">{items.map((i) => <MediaCard key={`${i.media_type}-${i.id}`} item={i} type={i.media_type!} />)}</div>
          <Pagination page={page} totalPages={Math.min(res.data.total_pages, 500)} onChange={(p) => setSp({ q, page: String(p) })} />
        </>
      )}
    </div>
  );
}
