import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface WishlistState {
    wishlist: Product[];
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            wishlist: [],
            addToWishlist: (product) => {
                const { wishlist } = get();
                if (!wishlist.find((item) => item.id === product.id)) {
                    set({ wishlist: [...wishlist, product] });
                }
            },
            removeFromWishlist: (id) =>
                set((state) => ({
                    wishlist: state.wishlist.filter((item) => item.id !== id),
                })),
            isInWishlist: (id) => {
                const { wishlist } = get();
                return !!wishlist.find((item) => item.id === id);
            },
        }),
        {
            name: 'wishlist-storage',
        }
    )
);
