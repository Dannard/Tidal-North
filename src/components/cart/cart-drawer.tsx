"use client";

import { useState } from "react";
import { formatMoney } from "@/lib/format";
import { getCartItemKey, useCart } from "@/components/cart/cart-provider";

type CheckoutResponse = {
  checkoutUrl?: string;
  message?: string;
};

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { items, itemCount, removeItem, subtotal, updateQuantity } = useCart();

  const checkout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      const payload = (await response.json()) as CheckoutResponse;

      if (!response.ok || !payload.checkoutUrl) {
        setError(payload.message || "Checkout could not be started.");
        return;
      }

      window.location.href = payload.checkoutUrl;
    } catch {
      setError("Network issue while creating checkout session.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-white/90"
      >
        Cart <span className="text-seafoam">({itemCount})</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm">
          <div className="absolute right-0 top-0 h-full w-full max-w-md border-l border-white/15 bg-ink px-6 py-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl uppercase tracking-[0.05em]">Cart</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.12em] text-white/70"
              >
                Close
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto pb-40">
              {items.length === 0 ? (
                <p className="text-sm text-white/70">Your cart is empty.</p>
              ) : (
                items.map((item) => (
                  <article key={getCartItemKey(item)} className="border-b border-white/10 pb-5">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-white/70">{item.size ? `Size ${item.size}` : "Standard"}</p>
                    <p className="text-sm text-white/80">{formatMoney(item.unitPrice * item.quantity)}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs uppercase tracking-[0.12em]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(getCartItemKey(item), item.quantity - 1)}
                        className="border border-white/20 px-2 py-1"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(getCartItemKey(item), item.quantity + 1)}
                        className="border border-white/20 px-2 py-1"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(getCartItemKey(item))}
                        className="ml-auto text-white/60"
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-ink px-6 py-5">
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-white/60">Subtotal</p>
              <p className="mb-4 font-display text-4xl">{formatMoney(subtotal)}</p>
              {error ? <p className="mb-3 text-sm text-red-300">{error}</p> : null}
              <button
                type="button"
                disabled={loading || items.length === 0}
                onClick={checkout}
                className="w-full bg-seafoam px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-ink disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Preparing Checkout..." : "Checkout"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
