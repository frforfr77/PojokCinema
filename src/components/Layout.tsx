
import { useEffect, useRef, useState } from 'react';
import {
  NavLink,
  Outlet,
  useNavigate,
  Link,
  useLocation,
} from 'react-router-dom';

export function Layout() {
  const nav = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const searchRef = useRef<HTMLInputElement>(null);

  // Deteksi halaman pencarian
  const isSearchPage = location.pathname === '/search';

  // Sinkronisasi kata kunci dengan URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchText(params.get('q') ?? '');
  }, [location.search]);

  // Fungsi pencarian
  const handleSearch = (value: string) => {
    const query = value.trim();

    if (query) {
      nav(`/search?q=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setMenuOpen(false);
    }
  };

  // Tutup menu ketika berpindah halaman
  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Fokus otomatis ke kolom pencarian
  useEffect(() => {
    if (searchOpen && !isSearchPage) {
      requestAnimationFrame(() => {
        searchRef.current?.focus();
      });
    }
  }, [searchOpen, isSearchPage]);

  // Tutup pencarian ketika klik di luar
  useEffect(() => {
    if (!searchOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as HTMLElement;

      if (
        !target.closest('.sbox') &&
        !target.closest('.mobile-search-btn')
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [searchOpen]);

  return (
    <>
      <header className="hdr">
        <div className="wrap">

          {/* LOGO */}
          <Link
            to="/"
            className="logo"
            aria-label="Kembali ke beranda"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
            }}
          >
            PojokCinema
          </Link>

          {/* NAVIGASI DESKTOP DAN MENU MOBILE */}
          <nav
            className={`nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Utama"
          >
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
            >
              Beranda
            </NavLink>

            <NavLink
              to="/movies"
              onClick={() => setMenuOpen(false)}
            >
              Film
            </NavLink>

            <NavLink
              to="/tv"
              onClick={() => setMenuOpen(false)}
            >
              Serial
            </NavLink>
          </nav>

          {/* SEARCH BAR */}
          <input
            ref={searchRef}
            className={`sbox ${
              searchOpen || isSearchPage ? 'is-open' : ''
            }`}
            type="search"
            placeholder="Cari film atau serial"
            aria-label="Cari film atau serial"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch(e.currentTarget.value);
              }

              if (e.key === 'Escape') {
                setSearchOpen(false);
              }
            }}
          />

          {/* TOMBOL AKSI MOBILE */}
          <div className="mobile-actions">

            {/* TOMBOL SEARCH */}
            {!isSearchPage && (
              <button
                type="button"
                className={`mobile-search-btn ${
                  searchOpen ? 'active' : ''
                }`}
                aria-label={
                  searchOpen ? 'Tutup pencarian' : 'Buka pencarian'
                }
                aria-expanded={searchOpen}
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen((prev) => !prev);
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 5 5" />
                </svg>
              </button>
            )}

            {/* TOMBOL HAMBURGER */}
            <button
              type="button"
              className={`mobile-menu-btn ${
                menuOpen ? 'active' : ''
              }`}
              aria-label={
                menuOpen ? 'Tutup menu' : 'Buka menu'
              }
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
            >
              <span />
              <span />
              <span />
            </button>

          </div>
        </div>
      </header>

      {/* KONTEN HALAMAN */}
      <main className={isSearchPage ? 'search-page' : ''}>
        <Outlet />
      </main>

     {/* FOOTER */}
{/* FOOTER */}
{/* FOOTER */}
<footer className="foot">
  <div className="wrap footer-content">
    <p className="footer-disclaimer">
      PojokCinema tidak menyimpan atau mengunggah file film di server kami.
      Konten berasal dari berbagai sumber pihak ketiga di internet.
    </p>

    <a
      href="https://t.me/+56fpqRoj9c9iYzg1"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-telegram"
    >
      <i className="fa-brands fa-telegram"></i>
      <span>Telegram</span>
    </a>
  </div>
</footer>
    </>
  );
}
