"use client";

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";

// ── Types ──────────────────────────────────────────────────
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  currency: string;
  imageUrl: string | null;
  quantity: number;
  maxStock: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

interface CartStore {
  getState: () => CartState;
  subscribe: (cb: () => void) => () => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

// ── Store Factory ──────────────────────────────────────────
function createCartStore(): CartStore {
  let state: CartState = { items: [], isOpen: false };
  const listeners = new Set<() => void>();

  function emit() {
    listeners.forEach((l) => l());
  }

  function setState(partial: Partial<CartState>) {
    state = { ...state, ...partial };
    emit();
    // Persist to localStorage (non-blocking)
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          "mycelium-cart",
          JSON.stringify(state.items)
        );
      }
    } catch {}
  }

  // Hydrate from localStorage on creation
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem("mycelium-cart");
      if (saved) state.items = JSON.parse(saved);
    } catch {}
  }

  return {
    getState: () => state,
    subscribe: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },

    addItem: (item) => {
      const existing = state.items.find((i) => i.productId === item.productId);
      if (existing) {
        const newQty = Math.min(
          existing.quantity + (item.quantity ?? 1),
          existing.maxStock
        );
        setState({
          items: state.items.map((i) =>
            i.productId === item.productId ? { ...i, quantity: newQty } : i
          ),
          isOpen: true,
        });
      } else {
        setState({
          items: [
            ...state.items,
            { ...item, quantity: item.quantity ?? 1 },
          ],
          isOpen: true,
        });
      }
    },

    removeItem: (productId) => {
      setState({
        items: state.items.filter((i) => i.productId !== productId),
      });
    },

    updateQuantity: (productId, quantity) => {
      if (quantity <= 0) {
        setState({
          items: state.items.filter((i) => i.productId !== productId),
        });
      } else {
        setState({
          items: state.items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(quantity, i.maxStock) }
              : i
          ),
        });
      }
    },

    clearCart: () => setState({ items: [] }),
    openCart: () => setState({ isOpen: true }),
    closeCart: () => setState({ isOpen: false }),
    toggleCart: () => setState({ isOpen: !state.isOpen }),
  };
}

// ── Context ────────────────────────────────────────────────
const CartContext = createContext<CartStore | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // Single store instance per provider
  const storeRef = { current: null as CartStore | null };
  if (!storeRef.current) storeRef.current = createCartStore();

  return (
    <CartContext.Provider value={storeRef.current}>
      {children}
    </CartContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────
export function useCart() {
  const store = useContext(CartContext);
  if (!store) throw new Error("useCart must be used within <CartProvider>");

  const state = useSyncExternalStore(
    store.subscribe,
    store.getState,
    store.getState
  );

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return {
    items: state.items,
    isOpen: state.isOpen,
    totalItems,
    totalPrice,
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    clearCart: store.clearCart,
    openCart: store.openCart,
    closeCart: store.closeCart,
    toggleCart: store.toggleCart,
  };
}
