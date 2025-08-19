import { create } from "zustand";

const useCartStore = create((set, get) => ({
  cart: [],

  addToCart: (product, color = "Default", size = "One Size") => {
    const cart = get().cart;
    const id = `${product.id}-${color}-${size}`;
    const existing = cart.find((item) => item.id === id);

    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      });
    } else {
      set({
        cart: [
          ...cart,
          {
            id,
            productId: product.id,
            name: product.name,
            price: product.price,
            color,
            size,
            quantity: 1,
            imageUrl: product.imageUrl,
          },
        ],
      });
    }
  },

  removeFromCart: (id) =>
    set({ cart: get().cart.filter((item) => item.id !== id) }),

  updateQuantity: (id, quantity) =>
    set({
      cart: get().cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    }),

  clearCart: () => set({ cart: [] }),

  totalItems: () => get().cart.reduce((acc, item) => acc + item.quantity, 0),

  totalPrice: () =>
    get()
      .cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
      .toFixed(2),

        // Recently Viewed
  recentlyViewed: [],
  addRecentlyViewed: (product) => {
    const stored = get().recentlyViewed.filter((p) => p.id !== product.id);
    const updated = [product, ...stored].slice(0, 3); // last 3 unique products
    set({ recentlyViewed: updated });
    localStorage.setItem("recentlyViewed", JSON.stringify(updated));
  },
  loadRecentlyViewed: () => {
    const stored = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    set({ recentlyViewed: stored });
  },
}));

export default useCartStore;

