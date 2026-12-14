import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { CartDrawer } from '../components/cart/CartDrawer';
import { SearchDialog } from '../components/common/SearchBar';
import { SiteFooter } from '../components/Footer/SiteFooter';
import { SiteHeader } from '../components/Header/SiteHeader';
import { ProductQuickViewModal } from '../components/product/ProductQuickViewModal';
import { ToastContainer } from '../components/ui/ToastContainer';
import { useStore } from '../contexts/StoreContext';

export function MainLayout({ children }: { children: ReactNode }) {
  const { lang } = useStore();
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top cleanly on route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (!inInput && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#231613]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#7A1C2E] focus:text-white focus:font-semibold"
      >
        {lang === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'ar' ? 'العودة إلى الأعلى' : 'Back to top'}
          className="fixed bottom-5 end-5 z-30 w-11 h-11 rounded-full bg-[#33201B] hover:bg-[#7A1C2E] text-[#FAF6F0] border border-[#B38B4D]/55 shadow-lg inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ProductQuickViewModal />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
