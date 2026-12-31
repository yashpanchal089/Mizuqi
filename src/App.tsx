import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoBookingModal } from './components/DemoBookingModal';
import { FloatingActions } from './components/FloatingActions';
import { WaterWaveDivider } from './components/WaterWaveDivider';
import { GlobalWaterLayer } from './components/GlobalWaterLayer';
import { HomePage } from './pages/HomePage';
import type { ProductCategory } from './data/products';

const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const TechnologyPage = lazy(() =>
  import('./pages/TechnologyPage').then((m) => ({ default: m.TechnologyPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const WhyIonizerPage = lazy(() =>
  import('./pages/WhyIonizerPage').then((m) => ({ default: m.WhyIonizerPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const TestimonialsPage = lazy(() =>
  import('./pages/TestimonialsPage').then((m) => ({ default: m.TestimonialsPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);

const VALID_PAGES = [
  'home',
  'about',
  'products',
  'why-ionizer',
  'blog',
  'testimonials',
  'faq',
  'contact',
  'technology',
  'terms',
];

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [productCategoryFilter, setProductCategoryFilter] = useState<ProductCategory | 'all'>('all');
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>(undefined);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const [modalPreselectedProduct, setModalPreselectedProduct] = useState<string | undefined>(undefined);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (
    page: string,
    category?: ProductCategory | 'all',
    productId?: string
  ) => {
    setCurrentPage(page);
    if (page === 'products') {
      setProductCategoryFilter(category ?? 'all');
      setSelectedProductId(productId);
    }
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDemoModal = (productName?: string) => {
    setModalPreselectedProduct(productName);
    setIsDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/35 via-white/95 to-sky-50/35 text-slate-800 selection:bg-sky-700 selection:text-white relative">
      {/* Site-wide Hero Water Background, Bubbles, Cursor Droplet Trail & Click Ripples */}
      <GlobalWaterLayer />

      {/* Liquid Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-1 bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-700 transition-[width] duration-150 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Sticky Header with Navigation & Products Dropdown */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenDemoModal={() => handleOpenDemoModal()}
      />

      {/* Main Page View */}
      <main key={currentPage} className={`flex-1 relative z-10 ${currentPage !== 'home' ? 'animate-water-enter' : ''}`}>
        <Suspense
          fallback={
            <div className="min-h-[50vh] flex items-center justify-center text-sky-800 text-sm font-semibold">
              Loading page...
            </div>
          }
        >
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onOpenDemoModal={handleOpenDemoModal}
            />
          )}
          {currentPage === 'about' && <AboutPage />}
          {currentPage === 'products' && (
            <ProductsPage
              onOpenDemoModal={handleOpenDemoModal}
              initialCategory={productCategoryFilter}
              initialProductId={selectedProductId}
            />
          )}
          {currentPage === 'why-ionizer' && (
            <WhyIonizerPage
              onNavigate={handleNavigate}
              onOpenDemoModal={handleOpenDemoModal}
            />
          )}
          {currentPage === 'technology' && <TechnologyPage />}
          {currentPage === 'blog' && (
            <BlogPage onOpenDemoModal={handleOpenDemoModal} />
          )}
          {currentPage === 'testimonials' && (
            <TestimonialsPage onOpenDemoModal={handleOpenDemoModal} />
          )}
          {currentPage === 'faq' && (
            <FaqPage
              onNavigate={handleNavigate}
              onOpenDemoModal={handleOpenDemoModal}
            />
          )}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'terms' && <TermsPage onNavigate={handleNavigate} />}
        </Suspense>
      </main>

      {/* Global Interactive Demo Booking Modal */}
      <DemoBookingModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        preSelectedProduct={modalPreselectedProduct}
      />

      {/* Floating WhatsApp, Call Us Now & Mobile Quick Action Bar */}
      <FloatingActions onOpenDemoModal={() => handleOpenDemoModal()} />

      {/* Flowing Water Wave Divider into Footer */}
      <WaterWaveDivider className="mt-8 relative z-10" />

      {/* Comprehensive Footer */}
      <div className="relative z-10">
        <Footer
          onNavigate={handleNavigate}
          onOpenDemoModal={() => handleOpenDemoModal()}
        />
      </div>
    </div>
  );
};

export default App;
