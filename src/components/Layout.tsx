
import { useEffect, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { useCountries, useGenres } from '../hooks/queries';
import type { MediaType } from '../types/tmdb';

type FilterMenu = 'genre' | 'country' | 'year' | null;

export function Layout() {
  const nav = useNavigate();
  const location = useLocation();

  // UI states
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterMenu>(null);
  const [scrolled, setScrolled] = useState(false);

  const [filterType, setFilterType] = useState<MediaType>(
    location.pathname.startsWith('/tv') ? 'tv' : 'movie'
  );

  // Refs
  const searchRef = useRef<HTMLInputElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  // Data
  const movieGenres = useGenres('movie');
  const tvGenres = useGenres('tv');
  const countries = useCountries();

  const isSearchPage = location.pathname === '/search';

  const genres =
    filterType === 'movie'
      ? movieGenres.data ?? []
      : tvGenres.data ?? [];

  const years = Array.from(
    { length: new Date().getFullYear() - 1870 + 1 },
    (_, index) => new Date().getFullYear() - index
  );

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Sync search query with URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchText(params.get('q') ?? '');
  }, [location.search]);

  // Sync filter type with current route
  useEffect(() => {
    if (location.pathname === '/tv') {
      setFilterType('tv');
    } else if (location.pathname === '/movies') {
      setFilterType('movie');
    }
  }, [location.pathname]);

  // Close all navigation menus
  const closeMenus = () => {
    setMoreOpen(false);
    setActiveFilter(null);
    setMenuOpen(false);
  };

  // Search handler
  const handleSearch = (value: string) => {
    const query = value.trim();

    if (!query) return;

    nav(`/search?q=${encodeURIComponent(query)}`);

    setSearchOpen(false);
    closeMenus();
  };

  // Close menus when route changes
  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
    setMoreOpen(false);
    setActiveFilter(null);
  }, [location.pathname, location.search]);

  // Automatically focus mobile search
  useEffect(() => {
    if (!searchOpen || isSearchPage) return;

    const frame = requestAnimationFrame(() => {
      searchRef.current?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [searchOpen, isSearchPage]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    if (!searchOpen && !moreOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      if (
        searchOpen &&
        !target.closest('.sbox') &&
        !target.closest('.mobile-search-btn')
      ) {
        setSearchOpen(false);
      }

      if (
        moreOpen &&
        moreRef.current &&
        !moreRef.current.contains(target)
      ) {
        setMoreOpen(false);
        setActiveFilter(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [searchOpen, moreOpen]);

  // Apply filter
  const goToFilter = (
    key: 'genre' | 'country' | 'year',
    value: string
  ) => {
    const targetPath = filterType === 'movie' ? '/movies' : '/tv';

    const next = new URLSearchParams(
      location.pathname === targetPath ? location.search : ''
    );

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    next.delete('page');

    nav(
      `${targetPath}${next.toString() ? `?${next.toString()}` : ''}`
    );

    closeMenus();
    setSearchOpen(false);
  };

  // Clear all filters
  const clearFilters = () => {
    const targetPath = filterType === 'movie' ? '/movies' : '/tv';

    const next = new URLSearchParams(
      location.pathname === targetPath ? location.search : ''
    );

    next.delete('genre');
    next.delete('country');
    next.delete('year');
    next.delete('page');

    nav(
      `${targetPath}${next.toString() ? `?${next.toString()}` : ''}`
    );

    closeMenus();
  };

  // Filter labels
  const selectedFilterLabel = (
    filter: Exclude<FilterMenu, null>
  ) => {
    switch (filter) {
      case 'genre':
        return 'Genre';
      case 'country':
        return 'Negara';
      case 'year':
        return 'Tahun';
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className={`hdr ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap">
          {/* LOGO */}
          <Link
            to="/"
            className="logo"
            aria-label="Kembali ke beranda"
            onClick={() => {
              closeMenus();
              setSearchOpen(false);
            }}
          >
            PojokFilm
          </Link>

          {/* NAVIGATION */}
          <nav
            className={`nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Utama"
          >
            <NavLink to="/" end onClick={closeMenus}>
              Beranda
            </NavLink>

            <NavLink to="/movies" onClick={closeMenus}>
              Film
            </NavLink>

            <NavLink to="/tv" onClick={closeMenus}>
              Serial
            </NavLink>

            {/* MORE MENU */}
            <div className="more-menu" ref={moreRef}>
              <button
                type="button"
                className={`more-trigger ${moreOpen ? 'active' : ''}`}
                aria-expanded={moreOpen}
                onClick={() => {
                  setMoreOpen((open) => !open);
                  setActiveFilter(null);
                }}
              >
                Lainnya

                <svg
                  className="more-chevron-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {moreOpen && (
                <div className="more-dropdown">
                  <div className="more-dropdown-head">
                    <span>Jelajahi</span>

                    <div
                      className="more-type-switch"
                      aria-label="Jenis konten"
                    >
                      <button
                        type="button"
                        aria-pressed={filterType === 'movie'}
                        onClick={() => {
                          setFilterType('movie');
                          setActiveFilter(null);
                        }}
                      >
                        Film
                      </button>

                      <button
                        type="button"
                        aria-pressed={filterType === 'tv'}
                        onClick={() => {
                          setFilterType('tv');
                          setActiveFilter(null);
                        }}
                      >
                        Serial
                      </button>
                    </div>
                  </div>

                  <div className="more-dropdown-body">
                    {/* FILTER CATEGORIES */}
                    <div className="more-categories">
                      {(['genre', 'country', 'year'] as const).map(
                        (filter) => (
                          <button
                            type="button"
                            key={filter}
                            className={
                              activeFilter === filter ? 'selected' : ''
                            }
                            aria-expanded={activeFilter === filter}
                            onClick={() =>
                              setActiveFilter((current) =>
                                current === filter ? null : filter
                              )
                            }
                          >
                            <span>
                              {selectedFilterLabel(filter)}
                            </span>

                            <svg
                              className="more-arrow-icon"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          </button>
                        )
                      )}

                      <button
                        type="button"
                        className="more-clear"
                        onClick={clearFilters}
                      >
                        Hapus semua filter
                      </button>
                    </div>

                    {/* FILTER OPTIONS */}
                    {activeFilter && (
                      <div className="more-options">
                        <div className="more-options-title">
                          {selectedFilterLabel(activeFilter)}
                        </div>

                        <div className="more-options-list">
                          {/* GENRE */}
                          {activeFilter === 'genre' && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  goToFilter('genre', '')
                                }
                              >
                                Semua genre
                              </button>

                              {genres.map((genre) => (
                                <button
                                  type="button"
                                  key={genre.id}
                                  onClick={() =>
                                    goToFilter(
                                      'genre',
                                      String(genre.id)
                                    )
                                  }
                                >
                                  {genre.name}
                                </button>
                              ))}

                              {(filterType === 'movie'
                                ? movieGenres.isPending
                                : tvGenres.isPending) && (
                                <span className="more-loading">
                                  Memuat genre...
                                </span>
                              )}
                            </>
                          )}

                          {/* COUNTRY */}
                          {activeFilter === 'country' && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  goToFilter('country', '')
                                }
                              >
                                Semua negara
                              </button>

                              {countries.data?.map((country) => (
                                <button
                                  type="button"
                                  key={country.iso_3166_1}
                                  onClick={() =>
                                    goToFilter(
                                      'country',
                                      country.iso_3166_1
                                    )
                                  }
                                >
                                  {country.english_name}
                                </button>
                              ))}

                              {countries.isPending && (
                                <span className="more-loading">
                                  Memuat negara...
                                </span>
                              )}
                            </>
                          )}

                          {/* YEAR */}
                          {activeFilter === 'year' && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  goToFilter('year', '')
                                }
                              >
                                Semua tahun
                              </button>

                              {years.map((year) => (
                                <button
                                  type="button"
                                  key={year}
                                  onClick={() =>
                                    goToFilter(
                                      'year',
                                      String(year)
                                    )
                                  }
                                >
                                  {year}
                                </button>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* SEARCH */}
          <input
            ref={searchRef}
            className={`sbox ${
              searchOpen || isSearchPage ? 'is-open' : ''
            }`}
            type="search"
            placeholder="Cari film atau serial"
            aria-label="Cari film atau serial"
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                handleSearch(event.currentTarget.value);
              }

              if (event.key === 'Escape') {
                setSearchOpen(false);
              }
            }}
          />

          {/* MOBILE ACTIONS */}
          <div className="mobile-actions">
            {!isSearchPage && (
              <button
                type="button"
                className={`mobile-search-btn ${
                  searchOpen ? 'active' : ''
                }`}
                aria-label={
                  searchOpen
                    ? 'Tutup pencarian'
                    : 'Buka pencarian'
                }
                aria-expanded={searchOpen}
                onClick={() => {
                  setMenuOpen(false);
                  setMoreOpen(false);
                  setActiveFilter(null);
                  setSearchOpen((prev) => !prev);
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 5 5" />
                </svg>
              </button>
            )}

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
                setMoreOpen(false);
                setActiveFilter(null);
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

      {/* PAGE CONTENT */}
      <main className={isSearchPage ? 'search-page' : ''}>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap footer-content">
          <p className="footer-disclaimer">
            PojokCinema tidak menyimpan atau mengunggah file film di
            server kami. Konten berasal dari berbagai sumber pihak
            ketiga di internet.
          </p>

          <a
            href="https://t.me/+56fpqRoj9c9iYzg1"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-telegram"
          >
            <i className="fa-brands fa-telegram" />
            <span>Telegram</span>
          </a>
        </div>
      </footer>
    </>
  );
}
