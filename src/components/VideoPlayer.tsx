import { backdropUrl } from '../lib/images';

/** Hanya thumbnail "klik untuk menonton". Videonya sendiri tampil lewat TheaterPlayer (overlay di bawah navbar). */
export function VideoPlayer({ backdrop, onPlay }: { backdrop: string | null; onPlay: () => void }) {
  const bg = backdropUrl(backdrop, 'w780');
  return (
    <div className="player">
      <div className="overlay" style={bg ? { backgroundImage: `url(${bg})` } : undefined}
        onClick={onPlay} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onPlay()} aria-label="Putar video">
        <span className="playbtn">▶</span>
      </div>
    </div>
  );
}
