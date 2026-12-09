import { useEffect } from 'react';

function embedUrl(type: 'movie' | 'tv', id: number, season?: number, episode?: number) {
  const base = type === 'movie' ? `https://vidlink.pro/movie/${id}` : `https://vidlink.pro/tv/${id}/${season}/${episode}`;
  return `${base}?primaryColor=c45454&secondaryColor=a2a2a2&iconColor=eefdec&poster=true&title=true&autoplay=true`;
}

/** Overlay mode teater: menutupi area di bawah navbar (lihat .theater di index.css), bukan menyisip di tengah konten. */
export function TheaterPlayer({
  type, id, season, episode, title, subtitle, onClose,
}: { type: 'movie' | 'tv'; id: number; season?: number; episode?: number; title: string; subtitle?: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // cegah halaman di belakang ikut discroll
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose]);

  return (
    <div className="theater" role="dialog" aria-modal="true" aria-label={`Menonton ${title}`}>
      <div className="theater-bar">
        <button className="theater-close" onClick={onClose} aria-label="Tutup pemutar">×</button>
        <div>
          {subtitle && <div className="theater-eyebrow">{subtitle}</div>}
          <div className="theater-title">{title}</div>
        </div>
      </div>
      <div className="theater-stage">
        <iframe
          key={`${type}-${id}-${season}-${episode}`}
          src={embedUrl(type, id, season, episode)}
          allowFullScreen
          referrerPolicy="origin"
          title="Pemutar video"
        />
      </div>
    </div>
  );
}
