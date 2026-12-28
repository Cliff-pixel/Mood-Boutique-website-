import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard.tsx';
import {
  CATALOG_CATEGORIES,
  STANDARD_SIZES,
  type CategorySummary,
  type Product,
} from '../shared/types.ts';

interface ShopPageProps {
  mode: 'shop' | 'new-arrivals' | 'collections';
  initialCategory?: string;
  products: Product[];
  categories: CategorySummary[];
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ShopPage({
  mode,
  initialCategory = 'All',
  products,
  onNavigate,
  onQuickView,
  onQuickAdd,
}: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    mode === 'new-arrivals' ? 'New Arrivals' : initialCategory
  );
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPriceKes, setMaxPriceKes] = useState(25000);
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'popular'>('newest');

  const heading =
    mode === 'new-arrivals'
      ? 'JUST DROPPED'
      : mode === 'collections'
        ? 'CATALOGUE COLLECTIONS'
        : selectedCategory !== 'All' && selectedCategory !== 'New Arrivals'
          ? selectedCategory.toUpperCase()
          : 'SHOP ALL PIECES';

  const subtitle =
    mode === 'new-arrivals'
      ? 'Newest releases across shirts, jackets, trousers, and boots ready for Nairobi dispatch.'
      : mode === 'collections'
        ? 'Browse our curated Shirts, Jackets, Trousers, and Shoes departments.'
        : 'Every active shirt, jacket, trouser, and shoe in stock at mOOd BOUTIQUE.';

  const filtered = useMemo(() => {
    let list = [...products];
    if (mode === 'new-arrivals' && selectedCategory === 'All') {
      list = list.filter((p) => p.isNewArrival);
    } else if (selectedCategory !== 'All') {
      if (selectedCategory === 'New Arrivals') list = list.filter((p) => p.isNewArrival);
      else if (selectedCategory === 'Best Sellers') list = list.filter((p) => p.isBestSeller);
      else list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedSize !== 'ALL') {
      list = list.filter((p) => p.sizes.map((s) => s.toUpperCase()).includes(selectedSize));
    }
    if (inStockOnly) list = list.filter((p) => p.stockQty > 0);
    list = list.filter((p) => p.priceKes <= maxPriceKes);

    if (sortBy === 'price_asc') list.sort((a, b) => a.priceKes - b.priceKes);
    else if (sortBy === 'price_desc') list.sort((a, b) => b.priceKes - a.priceKes);
    else if (sortBy === 'popular') list.sort((a, b) => b.popularityScore - a.popularityScore);
    else list.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

    return list;
  }, [products, mode, selectedCategory, selectedSize, inStockOnly, maxPriceKes, sortBy]);

  const tabOptions =
    mode === 'new-arrivals'
      ? ['New Arrivals', ...CATALOG_CATEGORIES]
      : ['All', ...CATALOG_CATEGORIES];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#D6DEE8] pb-8">
        <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
          mOOd BOUTIQUE · {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-wide text-[#071220] uppercase sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5B6E]">{subtitle}</p>
      </div>

      {/* Category & Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D6DEE8] pb-6">
        <div className="flex flex-wrap gap-2">
          {tabOptions.map((cat) => {
            const count =
              cat === 'All'
                ? products.length
                : cat === 'New Arrivals'
                  ? products.filter((p) => p.isNewArrival).length
                  : products.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`h-10 border px-3.5 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === cat
                    ? 'border-[#071220] bg-[#071220] text-white'
                    : 'border-[#D6DEE8] bg-white text-[#071220] hover:border-[#071220]'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by size"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="h-10 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase"
          >
            <option value="ALL">All Sizes</option>
            {STANDARD_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Maximum price"
            value={maxPriceKes}
            onChange={(e) => setMaxPriceKes(Number(e.target.value))}
            className="h-10 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase"
          >
            <option value={25000}>All Prices</option>
            <option value={2500}>Up to KES 2,500</option>
            <option value={5000}>Up to KES 5,000</option>
            <option value={7500}>Up to KES 7,500</option>
          </select>

          <label className="inline-flex h-10 cursor-pointer items-center gap-2 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#071220]"
            />
            In Stock
          </label>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 border border-[#D6DEE8] bg-white px-3 text-xs font-semibold text-[#071220] uppercase"
          >
            <option value="newest">Newest</option>
            <option value="popular">Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-2xl font-bold text-[#071220] uppercase">
            No Pieces Found
          </p>
          <p className="mt-2 text-sm text-[#4A5B6E]">
            Reset your filters to browse all Shirts, Jackets, Trousers, and Shoes.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedSize('ALL');
              setMaxPriceKes(25000);
              setInStockOnly(false);
            }}
            className="mt-5 inline-flex h-11 items-center border border-[#071220] bg-white px-6 text-xs font-semibold tracking-[0.14em] text-[#071220] uppercase hover:bg-[#071220] hover:text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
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
    </div>
  );
}
