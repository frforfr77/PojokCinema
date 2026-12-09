import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MediaRow } from '../components/MediaCard';
import { ErrorState } from '../components/State';
import { HeroPlayer } from '../components/HeroPlayer';
import { useMovieDetail, useMovieRecommendations } from '../hooks/queries';


export default function MovieDetailPage() {
  const { id } = useParams();
  const movieId = Number(id);

  const [isPlaying, setIsPlaying] = useState(false);

  const q = useMovieDetail(movieId);
  const recs = useMovieRecommendations(movieId);

  if (q.isPending) {
    return <div className="wrap"><div className="state">Memuat…</div></div>;
  }
  if (q.isError) {
    return <div className="wrap"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>;
  }

  const d = q.data;


  return (
    <>
      {/* Menggantikan posisi hero banner. Klik untuk mulai putar. */}
      <HeroPlayer
        type="movie"
        id={d.id}
        backdrop={d.backdrop_path}
        title={d.title}
        active={isPlaying}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="wrap det">
        

        <div>
          <h1>{d.title}</h1>

          {d.tagline && (
            <p style={{ color: 'var(--amber)', fontStyle: 'italic' }}>{d.tagline}</p>
          )}

          <div className="meta">
            {[
              d.release_date?.slice(0, 4),
              d.runtime ? `${d.runtime} mnt` : null,
              `★ ${d.vote_average.toFixed(1)} (${d.vote_count})`,
              d.status,
            ].filter(Boolean).join(' • ')}
          </div>

          {d.genres.length > 0 && (
            <div className="tags">
              {d.genres.map((g) => <span key={g.id}>{g.name}</span>)}
            </div>
          )}

          <p>{d.overview || 'Sinopsis belum tersedia.'}</p>

          {d.credits.cast.length > 0 && (
            <section className="sec detail-section">
  <h2>Pemeran</h2>

  <div className="cast">
    {d.credits.cast.slice(0, 12).map((c) => (
      <Link
        to={`/person/${c.id}`}
        key={c.id}
        className="cast-item"
      >
        {c.profile_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w185${c.profile_path}`}
            alt={c.name}
            loading="lazy"
          />
        ) : (
          <div className="nop" />
        )}

        <div className="cast-name">{c.name}</div>
        <div className="s cast-character">{c.character}</div>
      </Link>
    ))}
  </div>
</section>
          )}

          {recs.data && recs.data.length > 0 && (
            <section className="sec">
              <h2>Rekomendasi serupa</h2>
              <MediaRow items={recs.data} type="movie" />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
