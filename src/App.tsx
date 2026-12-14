import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EmptyState } from './components/ui/EmptyState';
import { ROUTES } from './config/routes';
import { StoreProvider, useStore } from './contexts/StoreContext';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { MainLayout } from './layouts/MainLayout';
import { HeritagePage } from './pages/About/HeritagePage';
import { AccountPage } from './pages/Account/AccountPage';
import { CartPage } from './pages/Cart/CartPage';
import { CategoryPage } from './pages/Categories/CategoryPage';
import { CateringPage } from './pages/Catering/CateringPage';
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { GiftingPage } from './pages/Gifting/GiftingPage';
import { HomePage } from './pages/Home/HomePage';
import { LegalPage } from './pages/Legal/LegalPage';
import { LocationsPage } from './pages/Locations/LocationsPage';
import { OrderTrackingPage } from './pages/OrderTracking/OrderTrackingPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { SearchPage } from './pages/Search/SearchPage';
import { ShopPage } from './pages/Shop/ShopPage';
import { WishlistPage } from './pages/Wishlist/WishlistPage';

function NotFoundPage() {
  const { lang } = useStore();

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'الصفحة غير موجودة | شويطر ديلايتس'
        : 'Page Not Found | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'تعذر العثور على الصفحة المطلوبة في متجر شويطر ديلايتس.'
        : 'The requested page could not be found on Showaiter Delights.',
    lang,
  });

  return (
    <div className="py-16 sm:py-24 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
        <EmptyState
          icon={<Compass className="w-6 h-6" aria-hidden="true" />}
          title={lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
          description={
            lang === 'ar'
              ? 'الرابط الذي طلبته غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح المتجر الكامل.'
              : 'The page you requested is unavailable or has moved. Return to the storefront home or browse our full catalog.'
          }
          actionLabel={lang === 'ar' ? 'العودة إلى المتجر' : 'Return to Shop'}
          actionTo={ROUTES.shop}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <MainLayout>
          <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.shop} element={<ShopPage />} />
            <Route path="/category" element={<Navigate to={ROUTES.shop} replace />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/product" element={<Navigate to={ROUTES.shop} replace />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path={ROUTES.cart} element={<CartPage />} />
            <Route path={ROUTES.checkout} element={<CheckoutPage />} />
            <Route path={ROUTES.wishlist} element={<WishlistPage />} />
            <Route path={ROUTES.heritage} element={<HeritagePage />} />
            <Route path={ROUTES.about} element={<HeritagePage />} />
            <Route path={ROUTES.gifting} element={<GiftingPage />} />
            <Route path={ROUTES.catering} element={<CateringPage />} />
            <Route path={ROUTES.locations} element={<LocationsPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.search} element={<SearchPage />} />
            <Route path={ROUTES.account} element={<AccountPage />} />
            <Route path={ROUTES.orderTracking} element={<OrderTrackingPage />} />
            <Route path="/legal" element={<Navigate to={ROUTES.legal('privacy')} replace />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </StoreProvider>
    </BrowserRouter>
  );
}
