import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer.tsx';
import { Footer } from './components/Footer.tsx';
import { Navbar } from './components/Navbar.tsx';
import { QuickViewModal } from './components/QuickViewModal.tsx';
import {
  api,
  computeCategoriesFromProducts,
  DELIVERY_FEE_NAIROBI_KES,
  getPublicWhatsAppNumber,
} from './lib/api.ts';
import { updatePageSeo } from './lib/seo.ts';
import { AboutPage, ContactPage } from './pages/AboutContactPages.tsx';
import { AdminPage } from './pages/AdminPage.tsx';
import { CheckoutPage } from './pages/CheckoutPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ProductDetailPage } from './pages/ProductDetailPage.tsx';
import { ShopPage } from './pages/ShopPage.tsx';
import type { CartItem, Product } from './shared/types.ts';

const CART_STORAGE_KEY = 'mood_boutique_bag_v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState<boolean>(true);
  const supabaseConfigured = api.isConfigured();
  const whatsappNumber = getPublicWhatsAppNumber();

  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState('');

  const categories = useMemo(() => computeCategoriesFromProducts(products), [products]);

  const refreshStorefront = useCallback(async () => {
    try {
      const items = await api.getPublishedProducts();
      setProducts(items);
    } catch {
      // ignore transient network errors
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void refreshStorefront();
    if (!supabaseConfigured) return;
    const unsubscribe = api.subscribeToCatalogChanges(() => {
      void refreshStorefront();
    });
    return unsubscribe;
  }, [refreshStorefront, supabaseConfigured]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota
    }
  }, [cart]);

  const [searchQuery, setSearchQuery] = useState<string>(() => window.location.search || '');

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      setSearchQuery(window.location.search || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextUrl: string) => {
    const [nextPath, nextSearch = ''] = nextUrl.split('?');
    const formattedSearch = nextSearch ? `?${nextSearch}` : '';
    const fullTarget = `${nextPath}${formattedSearch}`;
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (fullTarget !== currentFull) {
      window.history.pushState({}, '', fullTarget);
    }
    setPathname(nextPath || '/');
    setSearchQuery(formattedSearch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (pathname.startsWith('/product/')) return;
    if (pathname === '/new-arrivals') {
      updatePageSeo({
        title: 'Just Dropped — New Arrivals | mOOd BOUTIQUE',
        description: 'Shop the latest street-inspired fashion arrivals at mOOd BOUTIQUE.',
        path: '/new-arrivals',
      });
    } else if (pathname === '/shop' || pathname === '/collections') {
      updatePageSeo({
        title: 'Shop Collection | mOOd BOUTIQUE',
        description: 'Browse hoodies, cargos, boxy tees, and urban essentials in KES.',
        path: pathname,
      });
    } else if (pathname === '/about') {
      updatePageSeo({
        title: 'About Us | mOOd BOUTIQUE',
        description: 'What is your mood today? Discover the mOOd BOUTIQUE story.',
        path: '/about',
      });
    } else if (pathname === '/contact') {
      updatePageSeo({
        title: 'Contact & Shipping | mOOd BOUTIQUE',
        description: 'WhatsApp concierge, Nairobi delivery info, and size exchange policy.',
        path: '/contact',
      });
    } else {
      updatePageSeo({
        title: 'mOOd BOUTIQUE — What Is Your Mood Today? | Street Fashion',
        description:
          'What is your mood today? Shop mOOd BOUTIQUE contemporary streetwear priced in KES.',
        path: '/',
      });
    }
  }, [pathname]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const addToCart = (product: Product, size: string, color: string, qty: number) => {
    if (product.stockQty <= 0) return;
    const primaryImg =
      product.images.find((i) => i.isPrimary)?.url || product.images[0]?.url || '';

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.size === size && i.color === color
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(product.stockQty, next[idx].quantity + qty),
          maxStock: product.stockQty,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          priceKes: product.priceKes,
          imageUrl: primaryImg,
          size,
          color,
          quantity: Math.min(product.stockQty, qty),
          maxStock: product.stockQty,
        },
      ];
    });
    setCartOpen(true);
    showToast(`Added ${product.name} to bag`);
  };

  const quickAdd = (product: Product) => {
    addToCart(
      product,
      product.sizes[0] || 'One Size',
      product.colors[0] || 'Standard',
      1
    );
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      const updated = item.quantity + delta;
      if (updated <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...item, quantity: Math.min(item.maxStock, updated) };
      }
      return next;
    });
  };

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCartAfterOrder = () => {
    setCart([]);
    void refreshStorefront();
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    if (pathname.startsWith('/product/')) {
      const slug = decodeURIComponent(pathname.replace('/product/', '').split('/')[0] || '');
      return (
        <ProductDetailPage
          slug={slug}
          whatsappNumber={whatsappNumber}
          onNavigate={navigate}
          onAddToCart={addToCart}
          onQuickView={setQuickViewProduct}
          onQuickAdd={quickAdd}
        />
      );
    }

    if (pathname === '/shop') {
      const initialCat = new URLSearchParams(searchQuery).get('category') || 'All';
      return (
        <ShopPage
          key={`shop-${initialCat}`}
          mode="shop"
          initialCategory={initialCat}
          products={products}
          categories={categories}
          onNavigate={navigate}
          onQuickView={setQuickViewProduct}
          onQuickAdd={quickAdd}
        />
      );
    }

    if (pathname === '/new-arrivals') {
      return (
        <ShopPage
          key="new-arrivals"
          mode="new-arrivals"
          products={products}
          categories={categories}
          onNavigate={navigate}
          onQuickView={setQuickViewProduct}
          onQuickAdd={quickAdd}
        />
      );
    }

    if (pathname === '/collections') {
      const initialCat = new URLSearchParams(searchQuery).get('category') || 'All';
      return (
        <ShopPage
          key={`collections-${initialCat}`}
          mode="collections"
          initialCategory={initialCat}
          products={products}
          categories={categories}
          onNavigate={navigate}
          onQuickView={setQuickViewProduct}
          onQuickAdd={quickAdd}
        />
      );
    }

    if (pathname === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (pathname === '/contact') {
      return <ContactPage whatsappNumber={whatsappNumber} />;
    }

    if (pathname === '/checkout') {
      return (
        <CheckoutPage
          items={cart}
          deliveryFeeKes={DELIVERY_FEE_NAIROBI_KES}
          whatsappNumber={whatsappNumber}
          onOrderCreated={clearCartAfterOrder}
          onNavigate={navigate}
        />
      );
    }

    if (pathname === '/admin') {
      return <AdminPage onCatalogMutated={refreshStorefront} />;
    }

    return (
      <HomePage
        loading={loadingCatalog}
        products={products}
        categories={categories}
        onNavigate={navigate}
        onQuickView={setQuickViewProduct}
        onQuickAdd={quickAdd}
      />
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA] text-[#071220]">
      <Navbar
        currentPath={pathname}
        cartCount={cartCount}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer whatsappNumber={whatsappNumber} onNavigate={navigate} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        deliveryFeeKes={DELIVERY_FEE_NAIROBI_KES}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onCheckout={() => {
          setCartOpen(false);
          navigate('/checkout');
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        onViewFullProduct={(slug) => navigate(`/product/${slug}`)}
      />

      {toast && (
        <div className="fixed right-4 bottom-4 z-50 bg-[#071220] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
