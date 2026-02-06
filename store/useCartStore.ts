import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';
import { toast } from 'sonner'; // Assuming sonner or use standard toast later

interface CartState {
  cart: CartItem[];
  appliedCoupon: any | null;
  addToCart: (product: Product, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  updateSize: (productId: string, oldSize: string, color: string, newSize: string) => void;
  setAppliedCoupon: (coupon: any | null) => void;
  clearCart: () => void;
  total: () => number;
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

          const existingItemWithNewSize = state.cart.find(i => i.id === id && i.selectedSize === newSize && i.selectedColor === color);

          if (existingItemWithNewSize) {
            // If the item with new size already exists, merge quantities and remove the old one
            return {
              cart: state.cart.reduce((acc, item) => {
                if (item.id === id && item.selectedSize === oldSize && item.selectedColor === color) {
                  return acc; // filter out old size
                }
                if (item.id === id && item.selectedSize === newSize && item.selectedColor === color) {
                  acc.push({ ...item, quantity: item.quantity + itemToUpdate.quantity });
                } else {
                  acc.push(item);
                }
                return acc;
              }, [] as CartItem[])
            };
          }

          return {
            cart: state.cart.map((item) =>
              item.id === id && item.selectedSize === oldSize && item.selectedColor === color
                ? { ...item, selectedSize: newSize }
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
    }),
    {
      name: 'cart-storage',
    }
  )
);