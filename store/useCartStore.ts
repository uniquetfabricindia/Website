import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';
import { toast } from 'sonner';
import { cartService, StandardCartItem, ICartItemEntity } from '@/lib/services/CartSystem';

interface CartState {
  cart: CartItem[];
  appliedCoupon: any | null;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  updateSize: (productId: string, oldSize: string, color: string, newSize: string) => void;
  updateColor: (productId: string, size: string, oldColor: string, newColor: string) => void;
  setAppliedCoupon: (coupon: any | null) => void;
  clearCart: () => void;
  total: () => number;
  getCartTotals: () => {
    subtotal: number;
    tax: number;
    shipping: number;
    discount: number;
    grandTotal: number;
  };
}

// Helper to sync service with state
const syncService = (items: CartItem[]) => {
  cartService.loadFromState(items);
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      appliedCoupon: null,

      addToCart: (product, size, color, quantity = 1) => {
        const { cart } = get();
        // Sync service with current state
        syncService(cart);

        // Use Service logic if we wanted to (e.g. validating stock), 
        // but for now we keep the add logic simple here and use service for calculations
        // or we could fully delegate:

        const existingItemIndex = cart.findIndex(
          (item) => item.id === product.id && item.selectedSize === size && item.selectedColor === color
        );

        let newCart = [...cart];

        if (existingItemIndex > -1) {
          newCart[existingItemIndex].quantity += quantity;
        } else {
          newCart.push({ ...product, selectedSize: size, selectedColor: color, quantity });
        }

        set({ cart: newCart });
        syncService(newCart); // Update service
      },

      removeFromCart: (id, size, color) => {
        set((state) => {
          const newCart = state.cart.filter((item) => !(item.id === id && item.selectedSize === size && item.selectedColor === color));
          syncService(newCart);
          return { cart: newCart };
        });
      },

      updateQuantity: (id, size, color, quantity) => {
        set((state) => {
          const newCart = state.cart.map((item) =>
            item.id === id && item.selectedSize === size && item.selectedColor === color ? { ...item, quantity } : item
          );
          syncService(newCart);
          return { cart: newCart };
        });
      },

      updateSize: (id, oldSize, color, newSize) =>
        set((state) => {
          const itemToUpdate = state.cart.find(i => i.id === id && i.selectedSize === oldSize && i.selectedColor === color);
          if (!itemToUpdate) return state;

          // Check if item with new size already exists
          const existingItemWithNewSize = state.cart.find(i => i.id === id && i.selectedSize === newSize && i.selectedColor === color);

          let newCart: CartItem[] = [];

          if (existingItemWithNewSize) {
            // Merge quantities and remove the old item
            newCart = state.cart.reduce((acc, item) => {
              if (item.id === id && item.selectedSize === oldSize && item.selectedColor === color) {
                return acc; // Remove old item
              }
              if (item.id === id && item.selectedSize === newSize && item.selectedColor === color) {
                // Update quantity of existing item
                acc.push({ ...item, quantity: item.quantity + itemToUpdate.quantity });
              } else {
                acc.push(item);
              }
              return acc;
            }, [] as CartItem[]);
          } else {
            // Just update the size
            newCart = state.cart.map((item) =>
              item.id === id && item.selectedSize === oldSize && item.selectedColor === color
                ? { ...item, selectedSize: newSize }
                : item
            );
          }

          syncService(newCart);
          return { cart: newCart };
        }),

      updateColor: (id, size, oldColor, newColor) =>
        set((state) => {
          const itemToUpdate = state.cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === oldColor);
          if (!itemToUpdate) return state;

          // Check if item with new color already exists
          const existingItemWithNewColor = state.cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === newColor);

          let newCart: CartItem[] = [];

          if (existingItemWithNewColor) {
            newCart = state.cart.reduce((acc, item) => {
              if (item.id === id && item.selectedSize === size && item.selectedColor === oldColor) {
                return acc;
              }
              if (item.id === id && item.selectedSize === size && item.selectedColor === newColor) {
                acc.push({ ...item, quantity: item.quantity + itemToUpdate.quantity });
              } else {
                acc.push(item);
              }
              return acc;
            }, [] as CartItem[]);
          } else {
            newCart = state.cart.map((item) =>
              item.id === id && item.selectedSize === size && item.selectedColor === oldColor
                ? { ...item, selectedColor: newColor }
                : item
            );
          }

          syncService(newCart);
          return { cart: newCart };
        }),

      setAppliedCoupon: (coupon) => set({ appliedCoupon: coupon }),

      clearCart: () => {
        set({ cart: [], appliedCoupon: null });
        syncService([]);
      },

      // DEPRECATED: Simple total, utilizing service for consistency
      total: () => {
        const { cart } = get();
        syncService(cart);
        const totals = cartService.calculateTotals();
        return totals.subtotal;
      },

      // NEW: OOP-backed Calculation
      getCartTotals: () => {
        const { cart, appliedCoupon } = get();

        // Ensure service has latest state
        syncService(cart);

        // Delegate complex calculation logic to the OOP Service
        return cartService.calculateTotals(appliedCoupon);
      },
    }),
    {
      name: 'cart-storage',
      onRehydrateStorage: () => (state) => {
        if (state && state.cart) {
          syncService(state.cart); // Re-hydrate service on load
        }
      }
    }
  )
);