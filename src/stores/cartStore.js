import { create } from "zustand";
import { DEFAULT_CART_ITEMS } from "@/data/cartDefaults";

function loadItems() {
  try {
    const raw = localStorage.getItem("axv_cart");
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  saveItems(DEFAULT_CART_ITEMS);
  return [...DEFAULT_CART_ITEMS];
}

function saveItems(items) {
  localStorage.setItem("axv_cart", JSON.stringify(items));
}

export function selectCartCount(state) {
  return state.items.reduce((sum, item) => sum + (parseInt(item.qty, 10) || 1), 0);
}

export const useCartStore = create((set, get) => ({
  items: loadItems(),

  getCount() {
    return selectCartCount(get());
  },

  addItem(product) {
    set((state) => {
      const existing = state.items.find((i) => i.id === product.id);
      const items = existing
        ? state.items.map((i) =>
            i.id === product.id ? { ...i, qty: Math.min(10, (i.qty || 1) + 1) } : i,
          )
        : [...state.items, { ...product, qty: 1 }];
      saveItems(items);
      return { items };
    });
  },

  removeItem(id) {
    set((state) => {
      const items = state.items.filter((i) => i.id !== id);
      saveItems(items);
      return { items };
    });
  },

  updateQty(id, qty) {
    set((state) => {
      const items = state.items.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, Math.min(10, qty)) } : i,
      );
      saveItems(items);
      return { items };
    });
  },

  clearCart() {
    localStorage.removeItem("axv_cart");
    set({ items: [] });
  },
}));
