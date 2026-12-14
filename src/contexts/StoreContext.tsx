import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROUTES } from '../config/routes';
import { PRODUCTS } from '../data/catalog';
import type {
  CartCustomerInfo,
  CartItem,
  Language,
  ToastNotification,
} from '../types';

const STORAGE_LANG = 'showaiter_lang';
const STORAGE_CART = 'showaiter_cart_v2';
const STORAGE_LEGACY_CART = 'showaiter_cart';
const STORAGE_CUSTOMER = 'showaiter_customer_info';
const STORAGE_WISHLIST = 'showaiter_saved';
const STORAGE_RECENT = 'showaiter_recently_viewed';

const DEFAULT_CUSTOMER: CartCustomerInfo = {
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  fulfillment: 'pickup',
  preferredBranch: 'souq-albaraha',
  deliveryArea: '',
  deliveryAddress: '',
  deliveryTimePreference: '',
  note: '',
};

function readInitialLang(): Language {
  try {
    return localStorage.getItem(STORAGE_LANG) === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function readInitialCart(): CartItem[] {
  try {
    const raw =
      localStorage.getItem(STORAGE_CART) ?? localStorage.getItem(STORAGE_LEGACY_CART);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (entry): entry is CartItem =>
            Boolean(entry && typeof entry.id === 'string' && typeof entry.qty === 'number'),
        )
      : [];
  } catch {
    return [];
  }
}

function readInitialCustomer(): CartCustomerInfo {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOMER);
    if (!raw) return DEFAULT_CUSTOMER;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CUSTOMER, ...parsed };
  } catch {
    return DEFAULT_CUSTOMER;
  }
}

function readInitialIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function getCartLineKey(id: string, variantId?: string): string {
  return variantId ? `${id}::${variantId}` : id;
}

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  cart: CartItem[];
  totalCartUnits: number;
  wishlistIds: string[];
  recentlyViewedIds: string[];
  customerInfo: CartCustomerInfo;
  setCustomerInfo: (next: CartCustomerInfo) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  toasts: ToastNotification[];
  pushToast: (toast: Omit<ToastNotification, 'id'>) => void;
  dismissToast: (id: string) => void;
  addToCart: (
    productId: string,
    qty?: number,
    variantId?: string,
    options?: { openDrawer?: boolean; silent?: boolean },
  ) => void;
  updateCartQty: (productId: string, delta: number, variantId?: string) => void;
  removeCartItem: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  recordRecentlyViewed: (productId: string) => void;
  addCustomQuadBox: (customSlots?: string[]) => void;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readInitialLang);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readInitialIds(STORAGE_WISHLIST),
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readInitialIds(STORAGE_RECENT),
  );
  const [customerInfo, setCustomerInfo] = useState<CartCustomerInfo>(readInitialCustomer);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Apply global lang + RTL/LTR dir cleanly
  useEffect(() => {
    const isEn = lang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch {
      // Ignore storage error
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage error
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage error
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECENT, JSON.stringify(recentlyViewedIds));
    } catch {
      // Ignore storage error
    }
  }, [recentlyViewedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOMER, JSON.stringify(customerInfo));
    } catch {
      // Ignore storage error
    }
  }, [customerInfo]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastNotification, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast],
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const addToCart = useCallback(
    (
      productId: string,
      qty = 1,
      variantId?: string,
      options?: { openDrawer?: boolean; silent?: boolean },
    ) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const effectiveVariantId = variantId ?? product?.variants?.[0]?.id;

      setCart((prev) => {
        const existing = prev.find(
          (item) => item.id === productId && item.variantId === effectiveVariantId,
        );
        if (existing) {
          return prev.map((item) =>
            item.id === productId && item.variantId === effectiveVariantId
              ? { ...item, qty: item.qty + qty }
              : item,
          );
        }
        return [...prev, { id: productId, variantId: effectiveVariantId, qty }];
      });

      if (options?.openDrawer) {
        setCartDrawerOpen(true);
      }

      if (!options?.silent && product) {
        const name = lang === 'ar' ? product.ar.name : product.en.name;
        pushToast({
          type: 'success',
          message: lang === 'ar' ? `أُضيف إلى السلة: ${name}` : `Added to cart: ${name}`,
          actionLabel: lang === 'ar' ? 'عرض السلة' : 'View Cart',
          actionHref: ROUTES.cart,
        });
      }
    },
    [lang, pushToast],
  );

  const updateCartQty = useCallback(
    (productId: string, delta: number, variantId?: string) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === productId && item.variantId === variantId
              ? { ...item, qty: item.qty + delta }
              : item,
          )
          .filter((item) => item.qty > 0),
      );
    },
    [],
  );

  const removeCartItem = useCallback((productId: string, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.id === productId && item.variantId === variantId),
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCustomerInfo((prev) => ({ ...prev, note: '' }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [productId, ...prev];
        if (product) {
          const name = lang === 'ar' ? product.ar.name : product.en.name;
          pushToast({
            type: 'info',
            message: exists
              ? lang === 'ar'
                ? `أُزيل من المفضلة: ${name}`
                : `Removed from wishlist: ${name}`
              : lang === 'ar'
                ? `حُفظ في المفضلة: ${name}`
                : `Saved to wishlist: ${name}`,
            actionLabel: !exists ? (lang === 'ar' ? 'المفضلة' : 'Wishlist') : undefined,
            actionHref: !exists ? ROUTES.wishlist : undefined,
          });
        }
        return next;
      });
    },
    [lang, pushToast],
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) =>
      [productId, ...prev.filter((id) => id !== productId)].slice(0, 8),
    );
  }, []);

  const addCustomQuadBox = useCallback(
    (customSlots?: string[]) => {
      if (customSlots && customSlots.length > 0) {
        const mixSummary =
          lang === 'ar'
            ? `تشكيلة الصندوق الرباعي المخصص: ${customSlots.join('، ')}`
            : `Custom Quad Box mix: ${customSlots.join(', ')}`;
        setCustomerInfo((prev) => {
          const cleaned = prev.note
            .replace(/تشكيلة الصندوق الرباعي المخصص:[^\n]*/g, '')
            .replace(/Custom Quad Box mix:[^\n]*/g, '')
            .trim();
          return {
            ...prev,
            note: cleaned ? `${mixSummary}\n${cleaned}` : mixSummary,
          };
        });
      }
      addToCart('assorted-gift-box', 1, undefined, { openDrawer: true, silent: true });
    },
    [addToCart, lang],
  );

  const totalCartUnits = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const openQuickView = useCallback((productId: string) => {
    setQuickViewProductId(productId);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProductId(null);
  }, []);

  const value: StoreContextValue = {
    lang,
    setLang,
    toggleLang,
    cart,
    totalCartUnits,
    wishlistIds,
    recentlyViewedIds,
    customerInfo,
    setCustomerInfo,
    cartDrawerOpen,
    setCartDrawerOpen,
    toasts,
    pushToast,
    dismissToast,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    toggleWishlist,
    recordRecentlyViewed,
    addCustomQuadBox,
    quickViewProductId,
    openQuickView,
    closeQuickView,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
