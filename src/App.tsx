import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Campaigns, CampaignDetails } from './pages/Campaigns';
import { Missions } from './pages/Missions';
import { NotFound } from './pages/NotFound';
import { pageHead, sitePages } from './metadata';

const Donate = lazy(() => import('./pages/Donate'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const pages = sitePages(__POSTS__);

function PageEffects() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    document.head.querySelectorAll('[data-page]').forEach((element) => element.remove());
    document.head.insertAdjacentHTML('beforeend', pageHead(path, pages.get(path)));
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigation !== 'POP') {
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigation]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <div className="flex min-h-screen flex-col">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-4 focus:text-black"
          href="#main"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <Suspense
            fallback={
              <p className="wrap page" role="status">
                Loading…
              </p>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/campaigns/:slug" element={<CampaignDetails />} />
              <Route path="/missions" element={<Missions />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
