import { ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MoodLogo } from '../components/MoodLogo.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { formatKes } from '../lib/format.ts';
import {
  CATALOG_CATEGORIES,
  STANDARD_SIZES,
  type CategorySummary,
  type Product,
} from '../shared/types.ts';

const HERO_IMAGE = '/src/assets/images/mood_editorial_hero_1798423275857.jpg';
const STOREFRONT_IMAGE = '/assets/aistudio/Store_Front_MOOD_f96352ad.png';
const LOOKBOOK_PORTRAIT = '/src/assets/images/mood_atelier_lookbook_1798423277388.jpg';
const STUDIO_FLATLAY = '/src/assets/images/mood_navy_flatlay_1798423276641.jpg';

interface HomePageProps {
  loading: boolean;
  products: Product[];
  categories: CategorySummary[];
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function HomePage({
  loading,
  products,
  onNavigate,
  onQuickView,
  onQuickAdd,
}: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [maxPriceKes, setMaxPriceKes] = useState<number>(25000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'popular'>('newest');

  const catalogCards = useMemo(() => {
    return CATALOG_CATEGORIES.map((catName) => {
      const items = products.filter((p) => p.category === catName);
      const preferredCover =
        items.find((p) => p.isBestSeller)?.images[0]?.url ||
        items[0]?.images[0]?.url ||
        STUDIO_FLATLAY;
      return {
        name: catName,
        count: items.length,
        coverImage: preferredCover,
      };
    });
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize !== 'ALL') {
      list = list.filter((p) => p.sizes.map((s) => s.toUpperCase()).includes(selectedSize));
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stockQty > 0);
    }

    list = list.filter((p) => p.priceKes <= maxPriceKes);

    if (sortBy === 'price_asc') list.sort((a, b) => a.priceKes - b.priceKes);
    else if (sortBy === 'price_desc') list.sort((a, b) => b.priceKes - a.priceKes);
    else if (sortBy === 'popular') list.sort((a, b) => b.popularityScore - a.popularityScore);
    else list.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

    return list;
  }, [products, selectedCategory, selectedSize, maxPriceKes, inStockOnly, sortBy]);

  const newArrivals = useMemo(
    () => products.filter((p) => p.isNewArrival).slice(0, 3),
    [products]
  );

  const editorialFrames = [
    {
      src: LOOKBOOK_PORTRAIT,
      alt: 'Architectural midnight navy wall streetwear lookbook portrait',
      label: 'Tailored Layers',
    },
    {
      src: STUDIO_FLATLAY,
      alt: 'Folded heavyweight midnight navy hoodie, white tee, and dark selvedge denim',
      label: 'Heavyweight Essentials',
    },
    {
      src: '/src/assets/images/charcoal_oversized_hoodie_1796590726458.jpg',
      alt: 'Washed charcoal oversized hoodie editorial frame',
      label: 'Monochrome Silhouette',
    },
    {
      src: '/src/assets/images/cropped_street_jacket_1796590727894.jpg',
      alt: 'Structured cropped street work jacket lookbook frame',
      label: 'Evening Utility',
    },
  ];

  return (
    <div>
      {/* A. FLAGSHIP CAMPAIGN HERO */}
      <section className="relative min-h-[82vh] w-full overflow-hidden bg-[#071220]">
        <img
          src={HERO_IMAGE}
          alt="mOOd BOUTIQUE blue-hour street fashion campaign"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] sm:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071220]/90 via-[#071220]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071220]/60 via-transparent to-transparent md:hidden" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6 md:justify-center lg:px-8">
          <div className="max-w-lg text-white">
            <MoodLogo variant="onDark" className="h-14 w-auto sm:h-18" />
            <p className="mt-5 text-xs font-medium tracking-[0.26em] text-[#CBD6E2] uppercase">
              What is your mood today?
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.75rem,5.8vw,4.75rem)] leading-[0.94] font-bold tracking-tight uppercase">
              Style Is A Mood.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#E3E9F0]">
              Shop shirts, jackets, trousers, and boots curated for clean everyday street style.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="inline-flex h-12 items-center gap-2.5 bg-white px-7 text-xs font-semibold tracking-[0.18em] text-[#071220] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#EAEFF5]"
              >
                Shop Collection <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/new-arrivals')}
                className="inline-flex h-12 items-center border border-white/60 bg-[#071220]/30 px-7 text-xs font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:bg-white hover:text-[#071220]"
              >
                New Arrivals
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* B. SHOP BY CATALOGUE (SHIRTS · JACKETS · TROUSERS · SHOES) */}
      <section className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:pt-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6DEE8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
              Browse By Department
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-[#071220] uppercase sm:text-4xl">
              Product Catalogue
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/shop')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#071220] uppercase hover:text-[#1E446D]"
          >
            View All ({products.length}) <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {catalogCards.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => onNavigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
              className="group flex flex-col text-left"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEFF3] p-5 transition-colors group-hover:bg-[#E2E8F0]">
                <img
                  src={cat.coverImage}
                  alt={`${cat.name} catalogue`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3.5 flex items-baseline justify-between gap-2 border-b border-[#D6DEE8] pb-2.5">
                <span className="font-display text-xl font-bold tracking-wide text-[#071220] uppercase">
                  {cat.name}
                </span>
                <span className="font-mono-num text-xs text-[#4A5B6E] tabular-nums">
                  {cat.count} {cat.count === 1 ? 'Item' : 'Items'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* C. FEATURED PRODUCTS GRID + INSTANT CATALOGUE TABS */}
      <section
        id="featured-catalog"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6DEE8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
              Curated Wardrobe
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-[#071220] uppercase sm:text-4xl">
              Featured Rotation
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="home-sort"
              className="text-xs font-semibold tracking-[0.14em] text-[#4A5B6E] uppercase"
            >
              Sort
            </label>
            <select
              id="home-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-10 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold tracking-[0.08em] text-[#071220] uppercase focus:border-[#0E233A] focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="popular">Popularity</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Catalogue Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#D6DEE8] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#4A5B6E] uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Catalogue
            </span>
            {['All', ...CATALOG_CATEGORIES].map((catName) => {
              const count =
                catName === 'All'
                  ? products.length
                  : products.filter((p) => p.category === catName).length;
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => setSelectedCategory(catName)}
                  className={`h-9 border px-3.5 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === catName
                      ? 'border-[#071220] bg-[#071220] text-white'
                      : 'border-[#D6DEE8] bg-white text-[#071220] hover:border-[#071220]'
                  }`}
                >
                  {catName} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="h-9 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase focus:border-[#071220] focus:outline-none"
            >
              <option value="ALL">All Sizes</option>
              {STANDARD_SIZES.map((s) => (
                <option key={s} value={s}>
                  Size {s}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by maximum price"
              value={maxPriceKes}
              onChange={(e) => setMaxPriceKes(Number(e.target.value))}
              className="h-9 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase focus:border-[#071220] focus:outline-none"
            >
              <option value={25000}>Any Price</option>
              <option value={2500}>Under KES 2,500</option>
              <option value={5000}>Under KES 5,000</option>
              <option value={7500}>Under KES 7,500</option>
            </select>

            <label className="inline-flex h-9 cursor-pointer items-center gap-2 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#071220]"
              />
              In Stock
            </label>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-xs tracking-[0.18em] text-[#4A5B6E] uppercase">
            Loading collection...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <h3 className="font-display text-2xl font-bold text-[#071220] uppercase">
              No Matching Pieces
            </h3>
            <p className="mt-2 text-sm text-[#4A5B6E]">
              Reset your active size, category, or price filter to browse all {products.length} items.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSize('ALL');
                setMaxPriceKes(25000);
                setInStockOnly(false);
              }}
              className="mt-5 inline-flex h-11 items-center border border-[#071220] bg-white px-6 text-xs font-semibold tracking-[0.16em] text-[#071220] uppercase hover:bg-[#071220] hover:text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={(slug) => onNavigate(`/product/${slug}`)}
                onQuickView={onQuickView}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      {/* D. JUST DROPPED — MIDNIGHT NAVY EDITORIAL BAND */}
      {newArrivals.length > 0 && (
        <section className="bg-[#071220] px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-[#8CB0D8] uppercase">
                  Editorial Release
                </p>
                <h2 className="font-display mt-2 text-[clamp(2.25rem,5vw,4rem)] leading-none font-bold uppercase">
                  Just Dropped
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/new-arrivals')}
                className="inline-flex h-11 items-center gap-2 border border-white/40 px-6 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white hover:text-[#071220]"
              >
                Explore New Arrivals <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {newArrivals.map((item, idx) => (
                <div key={item.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/product/${item.slug}`)}
                    className="group relative aspect-[3/4] overflow-hidden bg-[#ECEFF3] p-5 text-left"
                  >
                    {item.images[0]?.url && (
                      <img
                        src={item.images[0].url}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="font-mono-num absolute top-3 right-3 bg-[#071220]/85 px-2.5 py-1 text-[11px] font-medium text-white">
                      0{idx + 1}
                    </span>
                  </button>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/product/${item.slug}`)}
                      className="text-left text-base font-semibold hover:underline underline-offset-4"
                    >
                      {item.name}
                    </button>
                    <span className="font-mono-num shrink-0 text-sm text-[#CBD6E2] tabular-nums">
                      {formatKes(item.priceKes)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#9FB4C9]">
                    {item.category} · {item.colors.join(' / ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E. ARCHITECTURAL STOREFRONT & BRAND PHILOSOPHY */}
      <section className="border-t border-[#D6DEE8] bg-[#EAEFF5] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex aspect-[16/11] w-full items-end justify-center overflow-hidden border border-[#D6DEE8] bg-[#F8FAFC] p-4 sm:p-6">
              <img
                src={STOREFRONT_IMAGE}
                alt="mOOd BOUTIQUE physical corner storefront with signage and window display"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(7,18,32,0.14)]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:pl-8">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
                The Space & Ethos
              </p>
              <h2 className="font-display text-3xl leading-[0.98] font-bold tracking-wide text-[#071220] uppercase sm:text-5xl">
                Quiet Structure. Everyday Confidence.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#4A5B6E]">
                Designed with restraint in mind, our boutique focuses on garments that hold their shape and earn their place in your daily rotation—graphic shirts, structured jackets, multi-pocket trousers, and durable boots.
              </p>
              <p className="text-sm font-semibold tracking-[0.16em] text-[#071220] uppercase">
                Wear the mood · Your style · Your statement
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex h-12 items-center gap-2 bg-[#071220] px-7 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#173454]"
                >
                  Read Our Story <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="inline-flex h-12 items-center border border-[#071220] bg-white px-7 text-xs font-semibold tracking-[0.16em] text-[#071220] uppercase transition-colors hover:bg-[#071220] hover:text-white"
                >
                  Browse Full Catalogue
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#D6DEE8] pt-8 sm:grid-cols-3">
              <div>
                <p className="font-display text-lg font-bold text-[#071220] uppercase">
                  Same-Day Nairobi
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5B6E]">
                  Rider dispatch across Nairobi for orders placed before 3:00 PM EAT.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#071220] uppercase">
                  Curated Quality
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5B6E]">
                  Heavyweight cotton, washed twill cargos, denim outerwear, and leather boots.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#071220] uppercase">
                  7-Day Exchanges
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5B6E]">
                  Simple size swaps on unworn garments with original tags attached.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. CLEAN LOOKBOOK GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#D6DEE8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
              Lookbook
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-wide text-[#071220] uppercase sm:text-4xl">
              The Seasonal Edit
            </h2>
          </div>

          <a
            href="https://www.instagram.com/mood_boutique2/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#071220] uppercase underline underline-offset-8 transition-opacity hover:opacity-70"
          >
            Follow Latest Drops <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {editorialFrames.map((frame) => (
            <button
              key={frame.label}
              type="button"
              onClick={() => onNavigate('/shop')}
              className="group flex flex-col text-left"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAEFF5]">
                <img
                  src={frame.src}
                  alt={frame.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="mt-3 text-xs font-semibold tracking-[0.14em] text-[#071220] uppercase group-hover:underline underline-offset-4">
                {frame.label}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
