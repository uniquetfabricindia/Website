import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';
import { toast } from 'sonner';

interface CartState {
  cart: CartItem[];
  appliedCoupon: any | null;
  addToCart: (product: Product, size: string, color: string) => void;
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

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      appliedCoupon: null,
      addToCart: (product, size, color) => {
        const { cart } = get();
        const existingItem = cart.find(
          (item) => item.id === product.id && item.selectedSize === size && item.selectedColor === color
        );

        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.id === product.id && item.selectedSize === size && item.selectedColor === color
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            cart: [...cart, { ...product, selectedSize: size, selectedColor: color, quantity: 1 }],
          });
        }
      },
      removeFromCart: (id, size, color) =>
        set((state) => ({
          cart: state.cart.filter((item) => !(item.id === id && item.selectedSize === size && item.selectedColor === color)),
        })),
      updateQuantity: (id, size, color, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id && item.selectedSize === size && item.selectedColor === color ? { ...item, quantity } : item
          ),
        })),
      updateSize: (id, oldSize, color, newSize) =>
        set((state) => {
          const itemToUpdate = state.cart.find(i => i.id === id && i.selectedSize === oldSize && i.selectedColor === color);
          if (!itemToUpdate) return state;

          // Check if item with new size already exists
          const existingItemWithNewSize = state.cart.find(i => i.id === id && i.selectedSize === newSize && i.selectedColor === color);

          if (existingItemWithNewSize) {
            // Merge quantities and remove the old item
            return {
              cart: state.cart.reduce((acc, item) => {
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
              }, [] as CartItem[])
            };
          }

          // Just update the size
          return {
            cart: state.cart.map((item) =>
              item.id === id && item.selectedSize === oldSize && item.selectedColor === color
                ? { ...item, selectedSize: newSize }
                : item
            ),
          };
        }),
      updateColor: (id, size, oldColor, newColor) =>
        set((state) => {
          const itemToUpdate = state.cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === oldColor);
          if (!itemToUpdate) return state;

          // Check if item with new color already exists
          const existingItemWithNewColor = state.cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === newColor);

          if (existingItemWithNewColor) {
            // Merge quantities and remove the old item
            return {
              cart: state.cart.reduce((acc, item) => {
                if (item.id === id && item.selectedSize === size && item.selectedColor === oldColor) {
                  return acc;
                }
                if (item.id === id && item.selectedSize === size && item.selectedColor === newColor) {
                  acc.push({ ...item, quantity: item.quantity + itemToUpdate.quantity });
                } else {
                  acc.push(item);
                }
                return acc;
              }, [] as CartItem[])
            };
          }

          // Just update the color
          return {
            cart: state.cart.map((item) =>
              item.id === id && item.selectedSize === size && item.selectedColor === oldColor
                ? { ...item, selectedColor: newColor }
                : item
            ),
          };
        }),
      setAppliedCoupon: (coupon) => set({ appliedCoupon: coupon }),
      clearCart: () => set({ cart: [], appliedCoupon: null }),
      total: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getCartTotals: () => {
        const { cart, appliedCoupon } = get();
        const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

        // Shipping Logic: Free if > 1000 or specific coupon, else 100
        const isFreeShipCoupon = appliedCoupon?.type === "SHIPPING";
        const shipping = (subtotal > 999 || isFreeShipCoupon || subtotal === 0) ? 0 : 100;

        // Tax Logic: 12% included for display
        const tax = Math.round(subtotal * 0.12);

        let discount = 0;
        if (appliedCoupon) {
          if (appliedCoupon.type === "FLAT") discount = appliedCoupon.value;
          if (appliedCoupon.type === "PERCENT") discount = Math.round((subtotal * appliedCoupon.value) / 100);
        }

        const grandTotal = Math.max(0, subtotal + shipping - discount);

        return {
          subtotal,
          tax,
          shipping,
          discount,
          grandTotal
        };
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);