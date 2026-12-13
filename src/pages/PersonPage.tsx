import { useParams } from 'react-router-dom';
import { MediaCard } from '../components/MediaCard';
import { ErrorState } from '../components/State';
import { usePersonCredits, usePersonDetail } from '../hooks/queries';
import { profileUrl } from '../lib/images';

export default function PersonPage() {
  const { id } = useParams();
  const personId = Number(id);
  const q = usePersonDetail(personId);
  const credits = usePersonCredits(personId);
  if (q.isPending) return <div className="wrap"><div className="state">Memuat…</div></div>;
  if (q.isError) return <div className="wrap"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>;
  const d = q.data;
  const known = (credits.data?.cast ?? []).filter((c) => c.poster_path).slice(0, 18);

  return (
  <div className="wrap">
    <div className="person-layout">
      <div className="person-profile ph">
        {d.profile_path && (
          <img src={profileUrl(d.profile_path) ?? ''} alt={d.name} />
        )}
      </div>

      <div className="person-info">
        <h1>{d.name}</h1>
        <div className="meta">
          {[d.known_for_department, d.birthday, d.place_of_birth]
            .filter(Boolean)
            .join(' • ')}
        </div>

        
      </div>
    </div>

    {known.length > 0 && (
      <section className="sec">
        <h2>Dikenal lewat</h2>
        <div className="grid">
          {known.map((c) => (
            <MediaCard
              key={`${c.media_type}-${c.id}`}
              item={c}
              type={c.media_type}
            />
          ))}
        </div>
      </section>
    )}
  </div>
);
}
