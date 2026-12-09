
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MediaRow } from '../components/MediaCard';
import { ErrorState } from '../components/State';
import { HeroPlayer } from '../components/HeroPlayer';
import { useTvDetail, useTvRecommendations, useTvSeason } from '../hooks/queries';

export default function TvDetailPage() {
  const { id } = useParams();
  const tvId = Number(id);

  const q = useTvDetail(tvId);
  const recs = useTvRecommendations(tvId);

  const [season, setSeason] = useState<number | null>(null);
  const [episode, setEpisode] = useState<number | null>(null);

  // Tentukan musim pertama secara otomatis.
  const activeSeason =
    season ??
    q.data?.seasons.find((s) => s.season_number > 0)?.season_number ??
    q.data?.seasons[0]?.season_number;

  // Gunakan activeSeason agar episode musim pertama langsung dimuat.
  const seasonQ = useTvSeason(tvId, activeSeason);

  if (q.isPending) {
    return <div className="wrap"><div className="state">Memuat…</div></div>;
  }

  if (q.isError) {
    return (
      <div className="wrap">
        <ErrorState error={q.error} onRetry={() => q.refetch()} />
      </div>
    );
  }

  const d = q.data;
  if (!d) return null;



  return (
    <>
      <HeroPlayer
        type="tv"
        id={d.id}
        season={activeSeason}
        episode={episode ?? undefined}
        backdrop={d.backdrop_path}
        title={d.name}
        active={episode != null}
        hint="Pilih episode di bawah untuk mulai menonton"
      />

      <div className="wrap det">
       
        <div className="tv-detail-content">
          <h1>{d.name}</h1>

          {d.tagline && (
            <p className="tv-tagline">{d.tagline}</p>
          )}

          <div className="meta">
            {[
              d.first_air_date?.slice(0, 4),
              `${d.number_of_seasons} musim`,
              `${d.number_of_episodes} episode`,
              `★ ${d.vote_average.toFixed(1)}`,
              d.status,
            ].filter(Boolean).join(' • ')}
          </div>

          {d.genres.length > 0 && (
            <div className="tags">
              {d.genres.map((g) => (
                <span key={g.id}>{g.name}</span>
              ))}
            </div>
          )}

          <p>{d.overview || 'Sinopsis belum tersedia.'}</p>

          {/* MUSIM DAN EPISODE */}
          <section className="sec tv-section">
            <h2>Musim</h2>

            <div className="seasons">
              {d.seasons
                .filter((s) => s.season_number > 0)
                .map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="season-btn"
                    aria-pressed={activeSeason === s.season_number}
                    onClick={() => {
                      setSeason(s.season_number);
                      setEpisode(null);
                    }}
                  >
                    {s.name}
                  </button>
                ))}
            </div>

            {seasonQ.isPending && (
              <p className="tv-loading">Memuat episode…</p>
            )}

            {seasonQ.isError && (
              <ErrorState
                error={seasonQ.error}
                onRetry={() => seasonQ.refetch()}
              />
            )}

            {seasonQ.data && (
              <div className="episodes">
                {seasonQ.data.episodes.map((e) => (
                  <button
                    type="button"
                    className="ep"
                    key={e.id}
                    aria-pressed={episode === e.episode_number}
                    onClick={() => setEpisode(e.episode_number)}
                  >
                    <div className="still">
                      {e.still_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w300${e.still_path}`}
                          alt=""
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="ep-info">
                      <b className="ep-number">
                        E{e.episode_number}
                      </b>
                      <span className="ep-title">{e.name}</span>
                      <p className="s">
                        {e.overview || 'Tidak ada sinopsis.'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* PEMERAN */}
          {d.credits.cast.length > 0 && (
            <section className="sec tv-section">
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
                    <div className="s cast-character">
                      {c.character}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* REKOMENDASI */}
          {recs.data && recs.data.length > 0 && (
            <section className="sec tv-section">
              <h2>Rekomendasi serupa</h2>
              <MediaRow items={recs.data} type="tv" />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
