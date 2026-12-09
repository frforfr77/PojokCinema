import { Link } from 'react-router-dom';
import { posterUrl } from '../lib/images';
import type { MediaSummary, MediaType } from '../types/tmdb';

export function MediaCard({ item, type }: { item: MediaSummary; type: MediaType }) {
  const title = item.title ?? item.name ?? '';
  const date = item.release_date ?? item.first_air_date;
  const year = date ? date.slice(0, 4) : null;
  const poster = posterUrl(item.poster_path);
  return (
    <Link to={`/${type}/${item.id}`} className="card">
      <div className="ph">
        {poster && <img src={poster} alt={`Poster ${title}`} loading="lazy" />}
        {item.vote_average > 0 && <span className="rate">★ {item.vote_average.toFixed(1)}</span>}
      </div>
      <div className="t">{title}</div>
      <div className="s">{[year, type === 'tv' ? 'Serial' : 'Film'].filter(Boolean).join(' • ')}</div>
    </Link>
  );
}
export const MediaGrid = ({ items, type }: { items: MediaSummary[]; type: MediaType }) => (
  <div className="grid">{items.map((i) => <MediaCard key={i.id} item={i} type={type} />)}</div>
);
export const MediaRow = ({ items, type }: { items: MediaSummary[]; type: MediaType }) => (
  <div className="row">{items.map((i) => <MediaCard key={i.id} item={i} type={type} />)}</div>
);
