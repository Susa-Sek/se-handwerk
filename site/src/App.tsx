import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { getLenis, scrollToId } from './lib/smoothScroll';
import { trackEvent } from './lib/analytics';
import { ScrollProvider } from './context/ScrollContext';
import Cursor from './components/Cursor';
import Preloader from './components/Preloader';
import Nav from './components/Nav';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import RenameHint from './components/RenameHint';
import MobileContactBar from './components/MobileContactBar';
import { useScrollDepth } from './hooks/useScrollDepth';
import Home from './pages/Home';
import UeberUns from './pages/UeberUns';
import Kontakt from './pages/Kontakt';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import LeistungDetail from './pages/LeistungDetail';
import BlogList from './pages/BlogList';
import BlogArticle from './pages/BlogArticle';
import Wissen from './pages/Wissen';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    trackEvent('page_view', { page_path: pathname });
  }, [pathname]);

  useScrollDepth(pathname);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const t = window.setTimeout(() => scrollToId(id), 80);
      return () => window.clearTimeout(t);
    }
    // route change → jump to top immediately (no smooth animation between pages)
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useSmoothScroll();
  return (
    <BrowserRouter>
      <ScrollProvider>
        <Preloader />
        <Cursor />
        <Nav />
        <RenameHint />
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leistungen/:slug" element={<LeistungDetail />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/wissen" element={<Wissen />} />
          <Route path="/ueber-uns" element={<UeberUns />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <MobileContactBar />
        <CookieBanner />
      </ScrollProvider>
    </BrowserRouter>
  );
}
