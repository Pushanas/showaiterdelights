import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { COLLECTIONS } from '../../data/catalog';
import { useStore } from '../../contexts/StoreContext';
import { BrandLogo } from '../common/BrandLogo';

export function SiteFooter() {
  const { lang } = useStore();
  const brandName = lang === 'ar' ? BRAND_CONFIG.brandNameAr : BRAND_CONFIG.brandNameEn;

  return (
    <footer className="bg-[#241612] text-[#FAF6F0]/85 mt-auto">
      <div className="bahrain-triangle-strip opacity-45" aria-hidden="true" />
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link to={ROUTES.home} className="inline-block transition-transform duration-200 hover:-translate-y-0.5">
            <BrandLogo lang={lang} variant="crest" />
          </Link>
          <p className="text-sm leading-relaxed text-[#FAF6F0]/80 max-w-sm">
            {lang === 'ar'
              ? 'متجر شويطر ديلايتس — حكاية بحرينية منذ 1850. المحرق، مملكة البحرين · تنسيق هدايا المجالس والديوانيات في البحرين والكويت والخليج.'
              : 'Showaiter Delights — A Bahraini story since 1850. Muharraq, Kingdom of Bahrain · Curated gifting across Bahrain, Kuwait & the GCC.'}
          </p>
          <div className="text-xs text-[#FAF6F0]/75 space-y-1">
            <p>
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="hover:text-[#B38B4D] transition-colors"
              >
                {BRAND_CONFIG.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${BRAND_CONFIG.sweetsWhatsapp}`}
                dir="ltr"
                className="hover:text-[#B38B4D] transition-colors tabular-nums"
              >
                {BRAND_CONFIG.sweetsPhoneDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold text-[#B38B4D] mb-4">
            {lang === 'ar' ? 'أقسام المتجر' : 'Shop Categories'}
          </h3>
          <ul className="space-y-2 text-sm">
            {COLLECTIONS.map((col) => (
              <li key={col.id}>
                <Link
                  to={ROUTES.category(col.slug)}
                  className="hover:text-[#FAF6F0] transition-colors"
                >
                  {lang === 'ar' ? col.ar.title : col.en.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Pages & Services */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold text-[#B38B4D] mb-4">
            {lang === 'ar' ? 'صفحات المتجر' : 'Platform'}
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to={ROUTES.shop} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'جميع المنتجات' : 'All Products'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.gifting} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'الهدايا الفاخرة' : 'Luxury Gifting'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.catering} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'الضيافة والتموين' : 'Catering & Events'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.heritage} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'قصتنا منذ 1850' : 'Our Heritage'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.locations} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'فروع البحرين' : 'Branches'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.orderTracking} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'تتبع الطلب' : 'Track Order'}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.account} className="hover:text-[#FAF6F0] transition-colors">
                {lang === 'ar' ? 'حساب العميل' : 'Account'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies & Official Links */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-[#B38B4D] mb-3">
              {lang === 'ar' ? 'السياسات والمساعدة' : 'Policies & Support'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to={ROUTES.contact} className="hover:text-[#FAF6F0] transition-colors">
                  {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.legal('privacy')} className="hover:text-[#FAF6F0] transition-colors">
                  {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.legal('terms')} className="hover:text-[#FAF6F0] transition-colors">
                  {lang === 'ar' ? 'شروط الطلب والتسعير' : 'Order & Pricing Policy'}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.legal('faq')} className="hover:text-[#FAF6F0] transition-colors">
                  {lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-[#B38B4D]/25 space-y-2.5">
            <h3 className="text-sm font-bold text-[#B38B4D]">
              {lang === 'ar' ? 'القنوات الرسمية' : 'Official Channels'}
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <a
                href={BRAND_CONFIG.officialSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF6F0] underline underline-offset-4 hover:text-[#B38B4D]"
              >
                showaiterdelights.com
              </a>
              <span aria-hidden="true" className="text-[#B38B4D]">·</span>
              <a
                href={BRAND_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF6F0] underline underline-offset-4 hover:text-[#B38B4D]"
              >
                @showaiterdelights
              </a>
              <span aria-hidden="true" className="text-[#B38B4D]">·</span>
              <a
                href={BRAND_CONFIG.socials.instagramCafe}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF6F0] underline underline-offset-4 hover:text-[#B38B4D]"
              >
                @showaiter.cafe
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FAF6F0]/12 py-5 text-xs text-[#FAF6F0]/70">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-start">
          <p>
            {lang === 'ar'
              ? '© Showaiter Delights — حكاية بحرينية منذ 1850. جميع الحقوق محفوظة للعلامة التجارية.'
              : '© Showaiter Delights — A Bahraini story since 1850. All brand rights reserved.'}
          </p>
          <p>
            {lang === 'ar'
              ? 'لا يتم تحصيل مدفوعات إلكترونية عبر هذه المنصة إلا عند تفعيل بوابة الدفع الرسمية.'
              : 'No online payments are processed until an official payment gateway is connected.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
