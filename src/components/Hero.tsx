
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGenres } from '../hooks/queries';
import { backdropUrl } from '../lib/images';
import type { MediaSummary, MediaType } from '../types/tmdb';

const AUTO_MS = 6000;

export function Hero({
  items,
  type,
}: {
  items: MediaSummary[];
  type: MediaType;
}) {
  const slides = items.slice(0, 8);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const genres = useGenres(type);

  useEffect(() => {
    if (paused || slides.length <= 1) return;

    const id = window.setInterval(() => {
      setI((v) => (v + 1) % slides.length);
    }, AUTO_MS);

    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const pick = slides[i] ?? slides[0];

  if (!pick) return null;

  const title = pick.title ?? pick.name ?? '';

  const year = (
    pick.release_date ??
    pick.first_air_date ??
    ''
  ).slice(0, 4);

  const bg = backdropUrl(pick.backdrop_path, 'w1280');

  const genreNames = (pick.genre_ids ?? [])
    .map((id) => genres.data?.find((g) => g.id === id)?.name)
    .filter((n): n is string => !!n)
    .slice(0, 3);

  const detailUrl = `/${type}/${pick.id}`;

  return (
    <section
      className="hero"
      aria-label={type === 'tv' ? 'Sorotan serial' : 'Sorotan film'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      {/* Background */}
      {bg && (
        <div
          className="hero-bg"
          style={{ backgroundImage: `url("${bg}")` }}
        />
      )}

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Movie information */}
      <div className="hero-content">
        <span className="hero-badge">
          {type === 'tv' ? 'SERIAL TV' : 'FILM'}
        </span>

        <h1 key={pick.id} className="hero-title">
          {title}
        </h1>

        <div className="hero-genres">
          {genreNames.map((genre) => (
            <span key={genre}>{genre}</span>
          ))}
        </div>

        <div className="hero-meta">
          {year && <span>{year}</span>}

          {pick.vote_average > 0 && (
            <span className="hero-rating">
              <span>★</span> {pick.vote_average.toFixed(1)}
            </span>
          )}

          <span>{type === 'tv' ? 'Serial TV' : 'Film'}</span>
        </div>

        {pick.overview && (
          <p className="hero-description">
            {pick.overview}
          </p>
        )}

        <div className="hero-actions">
          <Link to={detailUrl} className="hero-btn hero-btn--primary">
            <span>▶</span>
            Mulai Menonton
          </Link>

          <Link to={detailUrl} className="hero-btn hero-btn--secondary">
            <span>ⓘ</span>
            Detail {type === 'tv' ? 'Serial' : 'Film'}
          </Link>
        </div>

        {/* Slide indicators */}
        {slides.length > 1 && (
          <div
            className="hero-dots"
            role="tablist"
            aria-label="Pilih sorotan"
          >
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={s.title ?? s.name ?? 'Sorotan'}
                className={
                  idx === i
                    ? 'hero-dot hero-dot--active'
                    : 'hero-dot'
                }
                onClick={() => setI(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
