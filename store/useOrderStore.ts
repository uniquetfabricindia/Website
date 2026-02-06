import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Address } from '@/types';

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    status: 'Confirmed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Returned';
    date: string;
    trackingNumber: string;
    address: Address;
    paymentMethod: 'card' | 'upi' | 'cod' | 'bank';
    paymentStatus: 'Pending' | 'Completed' | 'Failed';
    statusHistory: { status: string; date: string; message: string }[];
}

interface OrderState {
    orders: Order[];
    addOrder: (order: Order) => void;
    getOrder: (id: string, trackingNumber?: string) => Order | undefined;
}

export const useOrderStore = create<OrderState>()(
    persist(
        (set, get) => ({
            orders: [
                {
                    id: 'ARC-10024',
                    items: [],
                    total: 2499,
                    status: 'Shipped',
                    date: '2024-02-05',
                    trackingNumber: 'TRK-987654321',
                    address: {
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
                    },
                    paymentMethod: 'card',
                    paymentStatus: 'Completed',
                    statusHistory: [
                        { status: 'Confirmed', date: '2024-02-05 10:00', message: 'Piece authenticated' },
                        { status: 'Processing', date: '2024-02-05 14:00', message: 'In custodial preparation' },
                        { status: 'Shipped', date: '2024-02-06 09:00', message: 'Dispatched via premium logistics' }
                    ]
                }
            ],
            addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
            getOrder: (searchValue) => {
                if (!searchValue) return undefined;
                const orders = get().orders;
                const search = searchValue.toUpperCase().trim();
                return orders.find(
                    (o) => o.id.toUpperCase() === search || o.trackingNumber.toUpperCase() === search
                );
            },
        }),
        {
            name: 'order-storage',
        }
    )
);
