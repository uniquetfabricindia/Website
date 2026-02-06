import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Address, User } from '@/types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => void;
    logout: () => void;
    updateProfile: (data: Partial<User>) => void;
    addAddress: (address: Address) => void;
    removeAddress: (id: string) => void;
    setDefaultAddress: (id: string) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            login: (email) =>
                set({
                    user: {
                        id: 'USER-001',
                        name: 'Harsh Gupta',
                        email,
                        phone: '+91 98765 43210',
                        addresses: [
                            {
                                id: 'ADDR-1',
                                label: 'Home',
                                name: 'Harsh Gupta',
                                street: '123 Archival Tower, BKC',
                                city: 'Mumbai',
                                state: 'Maharashtra',
                                zip: '400051',
                                country: 'India',
                                phone: '+91 98765 43210',
                                isDefault: true
                            }
                        ],
                    },
                    isAuthenticated: true,
                }),
            logout: () => set({ user: null, isAuthenticated: false }),
            updateProfile: (data) => set((state) => ({
                user: state.user ? { ...state.user, ...data } : null
            })),
            addAddress: (address) => set((state) => ({
                user: state.user ? { ...state.user, addresses: [...state.user.addresses, address] } : null
            })),
            removeAddress: (id) => set((state) => ({
                user: state.user ? { ...state.user, addresses: state.user.addresses.filter(a => a.id !== id) } : null
            })),
            setDefaultAddress: (id) => set((state) => ({
                user: state.user ? {
                    ...state.user,
                    addresses: state.user.addresses.map(a => ({
                        ...a,
                        isDefault: a.id === id
                    }))
                } : null
            })),
        }),
        {
            name: 'auth-storage',
        }
    )
);
