import { useMemo } from 'react';
import { Heart } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { ProductCard } from '../../components/product/ProductCard';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function WishlistPage() {
  const { lang, wishlistIds } = useStore();

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'قائمة المفضلة | شويطر ديلايتس'
        : 'Wishlist | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'احتفظ بالحلويات والهدايا المفضلة لديك في متجر شويطر ديلايتس للرجوع إليها لاحقاً.'
        : 'View and manage your saved Showaiter Delights sweets, rahash boxes, and gifts.',
    lang,
    canonicalPath: ROUTES.wishlist,
  });

  const savedProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlistIds],
  );

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'المفضلة' : 'Wishlist' },
          ]}
        />

        <div>
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-1.5">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'اختياراتك المحفوظة' : 'Saved Selections'}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'قائمة المفضلة' : 'Your Wishlist'}
          </h1>
          <p className="text-sm sm:text-base text-[#5D4C46] mt-1">
            {lang === 'ar'
              ? 'تُحفظ اختياراتك محلياً في متصفحك لتعود إليها وتضيفها إلى السلة في أي وقت.'
              : 'Your favorite items remain saved locally in this browser for effortless reordering.'}
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <EmptyState
            icon={<Heart className="w-6 h-6" />}
            title={lang === 'ar' ? 'قائمة المفضلة فارغة' : 'No Saved Products Yet'}
            description={
              lang === 'ar'
                ? 'اضغط على أيقونة القلب في أي منتج داخل المتجر لحفظه هنا.'
                : 'Tap the heart icon on any product card or product page to save favorites here.'
            }
            actionLabel={lang === 'ar' ? 'استكشاف المتجر' : 'Browse Store'}
            actionTo={ROUTES.shop}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
