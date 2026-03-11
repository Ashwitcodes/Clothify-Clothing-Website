import { create } from "zustand";
import { Product } from "@/data/products";

type CartItem = {
  product: Product;
  quantity: number;
  selectedSize: string;
};

type Store = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  cartTotal: () => number;
  cartCount: () => number;
};

export const useStore = create<Store>((set, get) => ({
  cart: [],
  wishlist: [],

  addToCart: (product, size) =>
    set((state) => {
      const existing = state.cart.find(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id && item.selectedSize === size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity: 1, selectedSize: size }] };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart:
        quantity <= 0
          ? state.cart.filter((item) => item.product.id !== productId)
          : state.cart.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
    })),

  clearCart: () => set({ cart: [] }),

  toggleWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.find((p) => p.id === product.id);
      return {
        wishlist: exists
          ? state.wishlist.filter((p) => p.id !== product.id)
          : [...state.wishlist, product],
      };
    }),

  isInWishlist: (productId) => get().wishlist.some((p) => p.id === productId),

  cartTotal: () =>
    get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

  cartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
}));
