"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CartItem } from "@/types/domain";

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
};

const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = "tidal-north-cart";

function buildKey(item: Pick<CartItem, "productId" | "size">) {
  return `${item.productId}:${item.size ?? "default"}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    try {
      return JSON.parse(stored) as CartItem[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem: CartContextType["addItem"] = (item) => {
    setItems((current) => {
      const key = buildKey(item);
      const existing = current.find((entry) => buildKey(entry) === key);
      if (existing) {
        return current.map((entry) =>
          buildKey(entry) === key ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }

      return [...current, { ...item, quantity: 1 }];
    });
  };

  const removeItem: CartContextType["removeItem"] = (key) => {
    setItems((current) => current.filter((item) => buildKey(item) !== key));
  };

  const updateQuantity: CartContextType["updateQuantity"] = (key, quantity) => {
    if (quantity < 1) {
      removeItem(key);
      return;
    }

    setItems((current) =>
      current.map((item) =>
        buildKey(item) === key
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export function getCartItemKey(item: Pick<CartItem, "productId" | "size">) {
  return buildKey(item);
}
