import { Eye, ShoppingBag } from 'lucide-react';
import { formatKes } from '../lib/format.ts';
import type { Product } from '../shared/types.ts';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (slug: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  onOpenProduct,
  onQuickView,
  onQuickAdd,
}: ProductCardProps) {
  const primaryImage =
    product.images.find((img) => img.isPrimary)?.url || product.images[0]?.url || '';
  const secondaryImage = product.images.find((img) => img.url !== primaryImage)?.url;
  const outOfStock = product.stockQty <= 0;

  const badgeText = product.isNewArrival
    ? 'Just Dropped'
    : product.isBestSeller
      ? 'Best Seller'
      : null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEFF3]">
        <button
          type="button"
          onClick={() => onOpenProduct(product.slug)}
          className="block h-full w-full p-4 text-left"
        >
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-contain transition-all duration-500 ${
                  secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]'
                }`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} alternate view`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs tracking-[0.14em] text-[#4F6073] uppercase">
              No Photo
            </div>
          )}
        </button>

        {badgeText && !outOfStock && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#143252] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
            {badgeText}
          </span>
        )}
        {outOfStock && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#4F6073] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
            Sold Out
          </span>
        )}

        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 border border-[#143252]/25 bg-white/95 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#0B1E33] uppercase backdrop-blur-sm transition-colors hover:bg-[#143252] hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" /> Quick View
          </button>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => onQuickAdd(product)}
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 bg-[#0B1E33] px-3 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#1D446E] disabled:cursor-not-allowed disabled:bg-[#4F6073]"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> {outOfStock ? 'Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-1.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenProduct(product.slug)}
              className="text-left text-sm font-semibold text-[#0A111A] hover:underline underline-offset-4"
            >
              {product.name}
            </button>
            <span className="font-mono-num shrink-0 text-sm font-semibold text-[#0B1E33] tabular-nums">
              {formatKes(product.priceKes)}
            </span>
          </div>

          <p className="mt-1 text-xs text-[#4F6073]">
            {product.category} · {product.sizes.join(' ')} · {product.colors.join(' / ')}
          </p>
        </div>
      </div>
    </article>
  );
}
