import { backdropUrl } from '../lib/images';

function embedUrl(type: 'movie' | 'tv', id: number, season?: number, episode?: number) {
  const base = type === 'movie' ? `https://vidlink.pro/movie/${id}` : `https://vidlink.pro/tv/${id}/${season}/${episode}`;
  return `${base}?primaryColor=c45454&secondaryColor=a2a2a2&iconColor=eefdec&poster=true&title=true&autoplay=true`;
}

/**
 * Menggantikan posisi hero banner (bukan overlay/teater terpisah).
 * Tinggi dikunci lewat .hero-player (lihat index.css): min(70vh,640px), pas untuk layar laptop,
 * tidak memenuhi seluruh layar dan tidak terlalu pendek.
 */
export function HeroPlayer({
  type, id, season, episode, backdrop, title, active, onPlay, hint,
}: {
  type: 'movie' | 'tv'; id: number; season?: number; episode?: number;
  backdrop: string | null; title: string; active: boolean; onPlay?: () => void; hint?: string;
}) {
  const bg = backdropUrl(backdrop, 'w1280');
  if (active) {
    return (
      <div className="hero-player">
        <iframe key={`${type}-${id}-${season}-${episode}`} src={embedUrl(type, id, season, episode)} allowFullScreen referrerPolicy="origin" title={`Pemutar video ${title}`} />
      </div>
    );
  }
  return (
    <div className="hero-player">
      <div
        className="hero-player-overlay"
        style={bg ? { backgroundImage: `url(${bg})` } : undefined}
        onClick={onPlay}
        role={onPlay ? 'button' : undefined}
        tabIndex={onPlay ? 0 : undefined}
        onKeyDown={onPlay ? (e) => e.key === 'Enter' && onPlay() : undefined}
        aria-label={onPlay ? `Putar ${title}` : undefined}
      >
        {onPlay && <span className="playbtn">▶</span>}
        {!onPlay && hint && <span className="hero-player-hint">{hint}</span>}
      </div>
    </div>
  );
}
