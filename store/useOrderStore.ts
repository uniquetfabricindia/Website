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
    | 'Delivered'
    | 'Cancelled'
    | 'Refunded'
    | 'Returned'
    | 'Replaced';

export interface OrderStatusHistory {
    status: OrderStatus;
    timestamp: string; // ISO string format
    location?: string;
    message: string;
}

export interface BankDetails {
    accountNumber: string;
    ifsc: string;
    holderName: string;
    bankName: string;
}

export interface ReplacementDetails {
    reason: string;
    newItemId?: string; // If replacing with different item
    newSize?: string;
    newColor?: string;
    priceDifference?: number;
}

export interface RefundDetails {
    method: 'upi' | 'bank';
    upiId?: string;
    bankDetails?: BankDetails;
}

export interface ActiveReplacement {
    originalOrderId: string;
    originalItemPrice: number;
    originalItemName: string;
    pendingItem?: CartItem;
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
    expectedPickupDate?: string; // For returns/replacements

    // Cancellation/Return/Replace Details
    cancellationReason?: string;
    returnReason?: string;
    refundDetails?: RefundDetails;
    replacementDetails?: ReplacementDetails;
}

interface OrderState {
    orders: Order[];
    activeReplacement: ActiveReplacement | null;
    startReplacement: (orderId: string, price: number, name: string) => void;
    cancelReplacement: () => void;
    updateActiveReplacement: (details: Partial<ActiveReplacement>) => void;
    processReplacement: (newItem: CartItem, paymentDetails?: any, refundDetails?: RefundDetails) => void;
    addOrder: (order: Order) => void;
    getOrder: (id: string, trackingNumber?: string) => Order | undefined;
    updateOrderStatus: (orderId: string, status: OrderStatus) => void;
    cancelOrder: (orderId: string, reason: string) => void;
    returnOrder: (orderId: string, reason: string, refundDetails: RefundDetails) => void;
    replaceOrder: (orderId: string, details: ReplacementDetails) => void;
}

export const useOrderStore = create<OrderState>()(
    persist(
        (set, get) => ({
            orders: [
                {
                    id: 'ARC-10025',
                    items: [
                        {
                            id: '1',
                            name: 'Oversized Streetwear Tee',
                            price: 999,
                            originalPrice: 1999,
                            discount: 50,
                            image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
                            hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
                            images: [
                                'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop'
                            ],
                            category: 'Men',
                            sizes: ['S', 'M', 'L', 'XL'],
                            colors: ['#1C1C1C', '#FFFFFF', '#7A7A7A'],
                            isNew: true,
                            description: 'Premium cotton oversized t-shirt with street style graphic print. Comfortable fit for all-day wear.',
                            rating: 4.5,
                            reviewCount: 28,
                            quantity: 1,
                            selectedSize: 'L',
                            selectedColor: '#1C1C1C'
                        }
                    ],
                    total: 999,
                    status: 'Delivered',
                    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                    trackingNumber: 'TRK-88888888',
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
                    paymentMethod: 'upi',
                    paymentStatus: 'Completed',
                    expectedDeliveryDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    statusHistory: [
                        {
                            status: 'Order Placed',
                            timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Mumbai, Maharashtra',
                            message: 'Order successfully placed'
                        },
                        {
                            status: 'Delivered',
                            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Delivered to User',
                            message: 'Package delivered successfully'
                        }
                    ]
                },
                {
                    id: 'ARC-10026',
                    items: [
                        {
                            id: '2',
                            name: 'Vintage Wash Hoodie',
                            price: 2499,
                            originalPrice: 4999,
                            discount: 50,
                            image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
                            hoverImage: 'https://images.unsplash.com/photo-1591047139829-d91aec96bcba?q=80&w=1000&auto=format&fit=crop',
                            images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop'],
                            category: 'Women',
                            sizes: ['XS', 'S', 'M', 'L'],
                            colors: ['#1C1C1C', '#8B0000'],
                            isNew: false,
                            description: 'Cozy vintage wash hoodie perfect for winter layering.',
                            rating: 4.8,
                            reviewCount: 85,
                            quantity: 1,
                            selectedSize: 'M',
                            selectedColor: '#8B0000'
                        }
                    ],
                    total: 2499,
                    status: 'Delivered',
                    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
                    trackingNumber: 'TRK-77777777',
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
                    paymentMethod: 'cod',
                    paymentStatus: 'Completed',
                    expectedDeliveryDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    statusHistory: [
                        {
                            status: 'Order Placed',
                            timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Mumbai, Maharashtra',
                            message: 'Order successfully placed'
                        },
                        {
                            status: 'Delivered',
                            timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Delivered to User',
                            message: 'Package delivered successfully'
                        }
                    ]
                },
                ...Array.from({ length: 10 }).map((_, i) => ({
                    id: `ARC-100${27 + i}`,
                    items: [
                        {
                            id: `${(i % 4) + 1}`,
                            name: ['Oversized Streetwear Tee', 'Vintage Wash Hoodie', 'Cargo Joggers', 'Graphic Print T-Shirt'][i % 4],
                            price: [999, 2499, 1899, 799][i % 4],
                            originalPrice: [1999, 4999, 3999, 1499][i % 4],
                            discount: [50, 50, 52, 47][i % 4],
                            image: [
                                'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop'
                            ][i % 4],
                            hoverImage: [
                                'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1591047139829-d91aec96bcba?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop', // Same for simplify
                                'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop'  // Same for simplify
                            ][i % 4],
                            images: [[
                                'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
                                'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop'
                            ][i % 4]],
                            category: ['Men', 'Women', 'Men', 'Men'][i % 4],
                            sizes: [['S', 'M', 'L', 'XL'], ['XS', 'S', 'M', 'L'], ['30', '32', '34'], ['M', 'L', 'XL']][i % 4],
                            colors: [['#1C1C1C', '#FFFFFF'], ['#1C1C1C', '#8B0000'], ['#000000', '#555555'], ['#FFFFFF', '#000000']][i % 4],
                            isNew: i % 2 === 0,
                            description: `Description for Item ${i + 1}`,
                            rating: 4.5,
                            reviewCount: 10 + i,
                            quantity: 1,
                            selectedSize: ['M', 'S', 'L'][i % 3],
                            selectedColor: ['#1C1C1C', '#FFFFFF', '#000000'][i % 3]
                        }
                    ],
                    total: [999, 2499, 1899, 799][i % 4],
                    status: 'Delivered' as OrderStatus,
                    date: new Date(Date.now() - (15 + i) * 24 * 60 * 60 * 1000).toISOString(),
                    trackingNumber: `TRK-${10000000 + i}`,
                    address: {
                        id: 'ADDR-1',
                        label: 'Home' as 'Home',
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
                    paymentMethod: ['upi', 'card', 'cod'][i % 3] as any,
                    paymentStatus: 'Completed' as any,
                    expectedDeliveryDate: new Date(Date.now() - (5 + i) * 24 * 60 * 60 * 1000).toISOString(),
                    statusHistory: [
                        {
                            status: 'Order Placed' as OrderStatus,
                            timestamp: new Date(Date.now() - (15 + i) * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Mumbai, Maharashtra',
                            message: 'Order successfully placed'
                        },
                        {
                            status: 'Delivered' as OrderStatus,
                            timestamp: new Date(Date.now() - (5 + i) * 24 * 60 * 60 * 1000).toISOString(),
                            location: 'Delivered to User',
                            message: 'Package delivered successfully'
                        }
                    ]
                }))
            ],
            activeReplacement: null,
            startReplacement: (orderId, price, name) => set({ activeReplacement: { originalOrderId: orderId, originalItemPrice: price, originalItemName: name } }),
            cancelReplacement: () => set({ activeReplacement: null }),
            updateActiveReplacement: (details) => set((state) => ({ activeReplacement: state.activeReplacement ? { ...state.activeReplacement, ...details } : null })),
            processReplacement: (newItem, paymentDetails, refundDetails) => set((state) => {
                const active = state.activeReplacement;
                if (!active) return state;

                const originalOrder = state.orders.find(o => o.id === active.originalOrderId);
                if (!originalOrder) return state;

                const newOrderId = `ARC-${Math.floor(10000 + Math.random() * 90000)}`;
                const priceDiff = newItem.price - active.originalItemPrice;

                // Create New Order
                const newOrder: Order = {
                    id: newOrderId,
                    items: [newItem],
                    total: newItem.price,
                    status: 'Order Placed',
                    date: new Date().toISOString(),
                    trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
                    address: originalOrder.address,
                    paymentMethod: paymentDetails?.method || 'card', // Default or from Details
                    paymentStatus: 'Completed',
                    expectedDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
                    statusHistory: [{
                        status: 'Order Placed',
                        timestamp: new Date().toISOString(),
                        location: 'System',
                        message: `Replacement Order created (Linked to #${originalOrder.id})`
                    }]
                };

                // Update Old Order
                const updatedOrders = state.orders.map(o => {
                    if (o.id === active.originalOrderId) {
                        return {
                            ...o,
                            status: 'Returned' as OrderStatus, // Mark as Returned/Replaced
                            refundDetails: refundDetails, // Store refund details if any
                            replacementDetails: {
                                reason: 'Exchange with New Item',
                                newItemId: newOrderId,
                                priceDifference: priceDiff
                            },
                            statusHistory: [...o.statusHistory, {
                                status: 'Returned' as OrderStatus,
                                timestamp: new Date().toISOString(),
                                location: 'User Address',
                                message: `Pickup Scheduled for Return. Replaced by #${newOrderId}. ${refundDetails ? `Refund initiated via ${refundDetails.method}` : ''}`
                            }],
                            expectedPickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // +1 Day Pickup
                        };
                    }
                    return o;
                });

                return {
                    orders: [newOrder, ...updatedOrders],
                    activeReplacement: null // Clear session
                };
            }),
            addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
            getOrder: (searchValue) => {
                if (!searchValue) return undefined;
                const orders = get().orders;
                const search = searchValue.toUpperCase().trim();
                return orders.find(
                    (o) => o.id.toUpperCase() === search || o.trackingNumber.toUpperCase() === search
                );
            },
            updateOrderStatus: (orderId, status) => set((state) => ({
                orders: state.orders.map((order) => {
                    if (order.id === orderId) {
                        const newHistory: OrderStatusHistory = {
                            status,
                            timestamp: new Date().toISOString(),
                            message: `Order status updated to ${status}`,
                            location: 'System Update'
                        };
                        return {
                            ...order,
                            status,
                            statusHistory: [...order.statusHistory, newHistory]
                        };
                    }
                    return order;
                })
            })),
            cancelOrder: (orderId, reason) => set((state) => ({
                orders: state.orders.map((order) => {
                    if (order.id === orderId) {
                        return {
                            ...order,
                            status: 'Cancelled',
                            cancellationReason: reason,
                            statusHistory: [...order.statusHistory, {
                                status: 'Cancelled',
                                timestamp: new Date().toISOString(),
                                message: `Order cancelled by user. Reason: ${reason}`,
                                location: 'User Action'
                            }]
                        };
                    }
                    return order;
                })
            })),
            returnOrder: (orderId, reason, refundDetails) => set((state) => ({
                orders: state.orders.map((order) => {
                    if (order.id === orderId) {
                        return {
                            ...order,
                            status: 'Refunded', // Or 'Returned' -> 'Refunded'
                            returnReason: reason,
                            refundDetails: refundDetails,
                            statusHistory: [...order.statusHistory, {
                                status: 'Refunded',
                                timestamp: new Date().toISOString(),
                                message: `Return initiated. Refund via ${refundDetails.method === 'upi' ? `UPI (${refundDetails.upiId})` : `Bank Transfer`}`,
                                location: 'User Action'
                            }]
                        };
                    }
                    return order;
                })
            })),
            replaceOrder: (orderId, details) => set((state) => {
                const originalOrder = state.orders.find(o => o.id === orderId);
                if (!originalOrder) return state;

                const newOrderId = `ARC-${Math.floor(10000 + Math.random() * 90000)}`;

                // Create New Order for Replacement
                const newOrder: Order = {
                    ...originalOrder,
                    id: newOrderId,
                    date: new Date().toISOString(),
                    status: 'Order Placed',
                    trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
                    paymentStatus: 'Completed', // Exchange is already paid
                    expectedDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
                    statusHistory: [{
                        status: 'Order Placed',
                        timestamp: new Date().toISOString(),
                        location: 'System',
                        message: `Replacement Order created (Exchange of #${originalOrder.id})`
                    }],
                    // Update items with new size/color if provided
                    items: originalOrder.items.map(item => ({
                        ...item,
                        selectedSize: details.newSize || item.selectedSize,
                        selectedColor: details.newColor || item.selectedColor
                    })),
                    replacementDetails: undefined,
                    refundDetails: undefined,
                    returnReason: undefined,
                    cancellationReason: undefined
                };

                // Update Old Order
                const updatedOrders = state.orders.map((order) => {
                    if (order.id === orderId) {
                        return {
                            ...order,
                            status: 'Replaced' as OrderStatus,
                            replacementDetails: {
                                ...details,
                                newItemId: newOrderId
                            },
                            expectedPickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // +1 Day Pickup
                            statusHistory: [...order.statusHistory, {
                                status: 'Replaced' as OrderStatus,
                                timestamp: new Date().toISOString(),
                                message: `Replacement requested. New Order #${newOrderId} created.`,
                                location: 'User Action'
                            }]
                        };
                    }
                    return order;
                });

                return { orders: [newOrder, ...updatedOrders] };
            }),
        }),
        {
            name: 'order-storage-v3',
        }
    )
);
