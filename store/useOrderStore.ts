import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Address } from '@/types';

export type OrderStatus =
    | 'Order Placed'
    | 'Processing'
    | 'Confirmed'
    | 'Packed'
    | 'Shipped'
    | 'Out for Delivery'
    | 'Delivered';

export interface OrderStatusHistory {
    status: OrderStatus;
    timestamp: string; // ISO string format
    location?: string;
    message: string;
}

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    status: OrderStatus; // Current status
    date: string; // Order placed date
    trackingNumber: string;
    address: Address;
    paymentMethod: 'card' | 'upi' | 'cod' | 'bank';
    paymentStatus: 'Pending' | 'Completed' | 'Failed';
    statusHistory: OrderStatusHistory[]; // Complete tracking history
    expectedDeliveryDate: string; // Expected delivery date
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
                    date: '2024-02-05T10:00:00+05:30',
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
                        landmark: 'Opposite BKC Hub',
                        flatNo: '1204',
                        floorNo: '12',
                        coordinates: { lat: 19.0760, lng: 72.8777 },
                        isDefault: true
                    },
                    paymentMethod: 'card',
                    paymentStatus: 'Completed',
                    expectedDeliveryDate: '2024-02-12T18:00:00+05:30',
                    statusHistory: [
                        {
                            status: 'Order Placed',
                            timestamp: '2024-02-05T10:00:00+05:30',
                            location: 'Mumbai, Maharashtra',
                            message: 'Order successfully placed and payment confirmed'
                        },
                        {
                            status: 'Processing',
                            timestamp: '2024-02-05T14:30:00+05:30',
                            location: 'Warehouse - Mumbai',
                            message: 'Order is being processed and prepared for packing'
                        },
                        {
                            status: 'Confirmed',
                            timestamp: '2024-02-05T16:00:00+05:30',
                            location: 'Warehouse - Mumbai',
                            message: 'Order confirmed and quality checked'
                        },
                        {
                            status: 'Packed',
                            timestamp: '2024-02-06T09:00:00+05:30',
                            location: 'Warehouse - Mumbai',
                            message: 'Order packed securely and ready for shipment'
                        },
                        {
                            status: 'Shipped',
                            timestamp: '2024-02-06T11:30:00+05:30',
                            location: 'Mumbai Logistics Hub',
                            message: 'Package handed over to courier partner for delivery'
                        }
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
