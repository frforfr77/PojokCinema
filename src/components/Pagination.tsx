export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  return (
    <nav className="pager" aria-label="Halaman">
      <button className="btn ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>Sebelumnya</button>
      <span>Halaman {page} dari {Math.max(1, totalPages)}</span>
      <button className="btn ghost" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Berikutnya</button>
    </nav>
  );
}
