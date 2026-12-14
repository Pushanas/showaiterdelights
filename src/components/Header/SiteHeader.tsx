import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { COLLECTIONS } from '../../data/catalog';
import { useStore } from '../../contexts/StoreContext';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { BrandLogo } from '../common/BrandLogo';

interface SiteHeaderProps {
  onOpenSearch: () => void;
}

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const { lang, toggleLang, totalCartUnits, wishlistIds, setCartDrawerOpen } = useStore();
  const { scrolled, progress } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: ROUTES.shop, label: lang === 'ar' ? 'المتجر' : 'Shop' },
    { to: ROUTES.gifting, label: lang === 'ar' ? 'الهدايا' : 'Gift Boxes' },
    { to: ROUTES.catering, label: lang === 'ar' ? 'التموين' : 'Catering' },
    { to: ROUTES.heritage, label: lang === 'ar' ? 'حكايتنا' : 'Heritage' },
    { to: ROUTES.locations, label: lang === 'ar' ? 'الفروع' : 'Locations' },
  ];

  const brandName = lang === 'ar' ? BRAND_CONFIG.brandNameAr : BRAND_CONFIG.brandNameEn;

  return (
    <>
      {/* Slim Desktop Announcement Bar (hidden on small mobile to stay well within 15% sticky budget) */}
      <div className="hidden sm:block bg-[#33201B] text-[#FAF6F0] border-b border-[#B38B4D]/30 text-xs">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 min-h-9 py-1.5 flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 font-medium tracking-wide">
            <span className="text-[#B38B4D]" aria-hidden="true">◆</span>
            <span>
              {lang === 'ar'
                ? 'المتجر الرسمي لعلامة شويطر ديلايتس · حكاية بحرينية منذ 1850'
                : 'Official Showaiter Delights Store · A Bahraini Story Since 1850'}
            </span>
          </p>
          <div className="flex items-center gap-3 text-[#FAF6F0]/80">
            <Link
              to={ROUTES.orderTracking}
              className="hover:text-[#B38B4D] transition-colors whitespace-nowrap"
            >
              {lang === 'ar' ? 'تتبع الطلب' : 'Track Order'}
            </Link>
            <span aria-hidden="true" className="opacity-40">|</span>
            <Link
              to={ROUTES.contact}
              className="hover:text-[#B38B4D] transition-colors whitespace-nowrap"
            >
              {lang === 'ar' ? 'خدمة العملاء' : 'Contact'}
            </Link>
            <span aria-hidden="true" className="opacity-40">|</span>
            <a
              href={`tel:${BRAND_CONFIG.sweetsWhatsapp}`}
              dir="ltr"
              className="hover:text-[#B38B4D] transition-colors whitespace-nowrap tabular-nums"
            >
              {BRAND_CONFIG.sweetsPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header — Clean 3-Zone Contract */}
      <header
        className={`sticky top-0 z-40 h-16 sm:h-[72px] bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#33201B]/12 transition-shadow duration-200 relative ${
          scrolled ? 'shadow-[0_10px_28px_rgba(35,22,19,0.06)]' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7A1C2E] via-[#B38B4D] to-[#7A1C2E] origin-start transition-transform duration-150 ease-out pointer-events-none"
          style={{ transform: `scaleX(${progress})` }}
        />

        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Genuine Brand Logo + Wordmark */}
          <Link
            to={ROUTES.home}
            className="group shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[#7A1C2E] rounded py-1"
            aria-label={
              lang === 'ar'
                ? 'شويطر ديلايتس - الصفحة الرئيسية'
                : 'Showaiter Delights - Home'
            }
          >
            <BrandLogo lang={lang} variant="header" />
          </Link>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#7A1C2E] after:transition-transform after:duration-200 ${
                    isActive
                      ? 'text-[#7A1C2E] font-semibold after:scale-x-100'
                      : 'text-[#231613] hover:text-[#7A1C2E] after:scale-x-0 hover:after:scale-x-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Commerce Utility Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={lang === 'ar' ? 'بحث في المتجر' : 'Search Store'}
              className="w-10 h-10 rounded-md border border-[#33201B]/15 bg-white text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <Link
              to={ROUTES.wishlist}
              aria-label={lang === 'ar' ? 'المفضلة' : 'Wishlist'}
              className="hidden sm:inline-flex relative w-10 h-10 rounded-md border border-[#33201B]/15 bg-white text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] items-center justify-center transition-colors shrink-0"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1.5 -end-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7A1C2E] text-white text-[10px] font-bold inline-flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              to={ROUTES.account}
              aria-label={lang === 'ar' ? 'حساب العميل' : 'Customer Account'}
              className="hidden md:inline-flex w-10 h-10 rounded-md border border-[#33201B]/15 bg-white text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] items-center justify-center transition-colors shrink-0"
            >
              <User className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'ar' ? 'Switch language to English' : 'التبديل إلى العربية'}
              className="min-h-10 px-3 rounded-md border border-[#33201B]/15 bg-white text-xs sm:text-sm font-semibold text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {lang === 'ar' ? 'EN' : 'العربية'}
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
              className="min-h-10 px-3.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-[#FAF6F0] text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'السلة' : 'Cart'}</span>
              <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#B38B4D] text-[#241612] text-xs font-bold inline-flex items-center justify-center tabular-nums">
                {totalCartUnits}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-md border border-[#33201B]/15 bg-white inline-flex items-center justify-center text-[#231613] hover:border-[#7A1C2E] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#231613]/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'القائمة الجانبية' : 'Navigation Menu'}
            className="absolute top-0 bottom-0 end-0 w-[min(88vw,360px)] bg-[#FAF6F0] shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 bg-white border-b border-[#33201B]/12 flex items-center justify-between gap-3">
              <Link
                to={ROUTES.home}
                onClick={() => setMobileOpen(false)}
                className="min-w-0"
              >
                <BrandLogo lang={lang} variant="drawer" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                className="w-10 h-10 rounded-full border border-[#33201B]/15 bg-[#FAF6F0] inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="p-5 flex-1 overflow-y-auto space-y-5">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#7A1C2E] text-white'
                          : 'text-[#231613] hover:bg-[#F2EAE0] hover:text-[#7A1C2E]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <div className="pt-4 border-t border-[#33201B]/10 space-y-1.5">
                <p className="px-3.5 text-xs font-bold text-[#7A1C2E]">
                  {lang === 'ar' ? 'الأقسام' : 'Categories'}
                </p>
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.id}
                    to={ROUTES.category(col.slug)}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2 rounded-md text-sm text-[#5D4C46] hover:bg-[#F2EAE0] hover:text-[#7A1C2E]"
                  >
                    {lang === 'ar' ? col.ar.title : col.en.title}
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-[#33201B]/10 space-y-1">
                <Link
                  to={ROUTES.wishlist}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-md text-sm font-medium text-[#231613] hover:bg-[#F2EAE0]"
                >
                  {lang === 'ar'
                    ? `المفضلة (${wishlistIds.length})`
                    : `Wishlist (${wishlistIds.length})`}
                </Link>
                <Link
                  to={ROUTES.cart}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-md text-sm font-medium text-[#231613] hover:bg-[#F2EAE0]"
                >
                  {lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
                </Link>
                <Link
                  to={ROUTES.orderTracking}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-md text-sm font-medium text-[#231613] hover:bg-[#F2EAE0]"
                >
                  {lang === 'ar' ? 'تتبع الطلب' : 'Order Tracking'}
                </Link>
                <Link
                  to={ROUTES.account}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-md text-sm font-medium text-[#231613] hover:bg-[#F2EAE0]"
                >
                  {lang === 'ar' ? 'حساب العميل' : 'Customer Account'}
                </Link>
                <Link
                  to={ROUTES.contact}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-md text-sm font-medium text-[#231613] hover:bg-[#F2EAE0]"
                >
                  {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </div>
            </nav>

            <div className="p-4 border-t border-[#33201B]/12 bg-white space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="w-full min-h-11 px-4 py-2 rounded-md border border-[#33201B]/20 text-sm font-semibold text-[#231613] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'بحث في المتجر' : 'Search Store'}</span>
              </button>
              <a
                href={`https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-11 px-4 py-2.5 rounded-md bg-[#7A1C2E] text-white text-sm font-semibold inline-flex items-center justify-center"
              >
                {lang === 'ar' ? 'واتساب الطلبات' : 'Order WhatsApp'} ({BRAND_CONFIG.sweetsPhoneDisplay})
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
