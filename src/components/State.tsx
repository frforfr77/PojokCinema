import { ApiError } from '../api/client';

export function GridSkeleton({ count = 12 }: { count?: number }) {
  return <div className="grid" aria-busy="true">{Array.from({ length: count }, (_, i) => <div key={i} className="skel" />)}</div>;
}
export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const msg = error instanceof ApiError ? error.message : 'Terjadi kesalahan tak terduga.';
  return (
    <div className="state" role="alert">
      <h3>Gagal memuat data</h3><p>{msg}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Coba lagi</button>}
    </div>
  );
}
export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return <div className="state"><h3>{title}</h3>{hint && <p>{hint}</p>}</div>;
}
