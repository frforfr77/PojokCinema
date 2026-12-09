import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';

export function Layout() {
  const nav = useNavigate();

  return (
    <>
      <header className="hdr">
        <div className="wrap">

          <Link to="/" className="logo" aria-label="Kembali ke beranda">
            PojokCinema
          </Link>

          <nav className="nav" aria-label="Utama">
            <NavLink to="/" end>Beranda</NavLink>
            <NavLink to="/movies">Film</NavLink>
            <NavLink to="/tv">Serial</NavLink>
          </nav>

          <input
            className="sbox"
            type="search"
            placeholder="Cari film atau serial"
            aria-label="Cari"
            onKeyDown={(e) => {
              const v = e.currentTarget.value.trim();

              if (e.key === 'Enter' && v) {
                nav(`/search?q=${encodeURIComponent(v)}`);
              }
            }}
          />

        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="foot">
        <div className="wrap">
         {' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--amber)' }}
          >
           
          </a>
          PojokCinema tidak menghosting, menyimpan, atau mendistribusikan file media apa pun. Semua konten diambil otomatis dari penyedia pihak ketiga di internet..
        </div>
      </footer>
    </>
  );
}