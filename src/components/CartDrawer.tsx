import { Minus, Plus, Trash2, X } from 'lucide-react';
import { formatKes } from '../lib/format.ts';
import type { CartItem } from '../shared/types.ts';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  deliveryFeeKes: number;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  deliveryFeeKes,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceKes * item.quantity, 0);
  const total = subtotal + (items.length > 0 ? deliveryFeeKes : 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#0B1E33]/55 backdrop-blur-xs" onClick={onClose} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-[#F4F6F9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D5DDE6] px-6 py-5">
          <h2 className="font-display text-lg font-bold tracking-[0.12em] text-[#0B1E33] uppercase">
            Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex h-11 w-11 items-center justify-center text-[#0B1E33]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl font-bold tracking-wide text-[#0B1E33] uppercase">
                Your Bag Is Empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#4F6073]">
                Explore our latest streetwear drops and add pieces to begin your order.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#D5DDE6]">
              {items.map((item, idx) => (
                <li
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 py-5"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-24 w-20 shrink-0 bg-[#ECEFF3] object-contain p-1.5"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0A111A]">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#4F6073] hover:text-[#0B1E33]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#4F6073]">
                        Size: {item.size} · Colour: {item.color}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#D5DDE6] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, -1)}
                          aria-label="Decrease quantity"
                          className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#EBF0F5]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-num w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, 1)}
                          disabled={item.quantity >= item.maxStock}
                          aria-label="Increase quantity"
                          className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#EBF0F5] disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono-num text-sm font-semibold text-[#0B1E33] tabular-nums">
                        {formatKes(item.priceKes * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#D5DDE6] bg-[#EBF0F5] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4F6073]">
                <span>Subtotal</span>
                <span className="font-mono-num tabular-nums">{formatKes(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4F6073]">
                <span>Standard Delivery (Nairobi)</span>
                <span className="font-mono-num tabular-nums">{formatKes(deliveryFeeKes)}</span>
              </div>
              <div className="flex justify-between border-t border-[#D5DDE6] pt-2 text-base font-bold text-[#0B1E33]">
                <span>Total</span>
                <span className="font-mono-num tabular-nums">{formatKes(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-5 flex h-12 w-full items-center justify-center bg-[#143252] text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#1D446E]"
            >
              Proceed to Checkout
            </button>
            <p className="mt-2 text-center text-[11px] text-[#4F6073]">
              Order via WhatsApp, M-Pesa STK Push, or Pay on Delivery
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
