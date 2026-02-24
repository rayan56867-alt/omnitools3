
import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import { Page } from './types';

// Critical page loaded immediately
import Home from './pages/Home';

// Lazy load non-critical pages to reduce initial JS payload
const PercentageCalculator = lazy(() => import('./pages/PercentageCalculator'));
const LoveCalculator = lazy(() => import('./pages/LoveCalculator'));
const JsonTool = lazy(() => import('./pages/JsonTool'));
const PdfTool = lazy(() => import('./pages/PdfTool'));
const ImageCompressor = lazy(() => import('./pages/ImageCompressor'));
const ImageEnhancer = lazy(() => import('./pages/ImageEnhancer'));
const About = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.About })));
const Privacy = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.Terms })));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const Contact = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.Contact })));

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);
  
  return null;
};

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path={Page.Home} element={<Home />} />
              <Route path={Page.PercentageCalculator} element={<PercentageCalculator />} />
              <Route path={Page.LoveCalculator} element={<LoveCalculator />} />
              <Route path={Page.JsonTool} element={<JsonTool />} />
              <Route path={Page.PdfTool} element={<PdfTool />} />
              <Route path={Page.ImageCompressor} element={<ImageCompressor />} />
              <Route path={Page.ImageEnhancer} element={<ImageEnhancer />} />
              <Route path={Page.About} element={<About />} />
              <Route path={Page.Privacy} element={<Privacy />} />
              <Route path={Page.Terms} element={<Terms />} />
              <Route path={Page.Disclaimer} element={<Disclaimer />} />
              <Route path={Page.Contact} element={<Contact />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
