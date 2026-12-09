
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';

import BrowsePage from './pages/BrowsePage';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import PersonPage from './pages/PersonPage';
import SearchPage from './pages/SearchPage';
import TvDetailPage from './pages/TvDetailPage';

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="movies" element={<BrowsePage type="movie" />} />
          <Route path="tv" element={<BrowsePage type="tv" />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="movie/:id" element={<MovieDetailPage />} />
          <Route path="tv/:id" element={<TvDetailPage />} />
          <Route path="person/:id" element={<PersonPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
