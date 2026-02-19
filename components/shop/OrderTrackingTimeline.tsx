"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { OrderStatus, OrderStatusHistory } from "@/store/useOrderStore";
import {
    ShoppingCart,
    RefreshCw,
    CheckCircle2,
    Package,
    Truck,
    Home,
    CheckCheck,
    XCircle,
    RotateCcw,
    Undo2
} from "lucide-react";

interface OrderTrackingTimelineProps {
    currentStatus: OrderStatus;
    statusHistory: OrderStatusHistory[];
    expectedDeliveryDate: string;
}

const ALL_STATUSES: OrderStatus[] = [
    'Order Placed',
    'Processing',
    'Confirmed',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered'
];

const STATUS_ICONS = {
    'Order Placed': ShoppingCart,
    'Processing': RefreshCw,
    'Confirmed': CheckCircle2,
    'Packed': Package,
    'Shipped': Truck,
    'Out for Delivery': Home,
    'Delivered': CheckCheck,
    'Cancelled': XCircle,
    'Refunded': Undo2,
    'Returned': RotateCcw,
    'Replaced': RefreshCw
};

const STATUS_SHORT_NAMES = {
    'Order Placed': 'Placed',
    'Processing': 'Processing',
    'Confirmed': 'Confirmed',
    'Packed': 'Packed',
    'Shipped': 'Shipped',
    'Out for Delivery': 'Out',
    'Delivered': 'Delivered',
    'Cancelled': 'Cancelled',
    'Refunded': 'Refunded',
    'Returned': 'Returned',
    'Replaced': 'Replaced'
};

export default function OrderTrackingTimeline({
    currentStatus,
    statusHistory,
    expectedDeliveryDate
}: OrderTrackingTimelineProps) {
    const currentStatusIndex = ALL_STATUSES.indexOf(currentStatus);

    // Formatters
    const getFormattedDate = (timestamp: string) => {
        try {
            const date = new Date(timestamp);
            if (isNaN(date.getTime())) return '-';
            return date.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short'
            });
        } catch {
            return '-';
        }
    };

    const getFormattedTime = (timestamp: string) => {
        try {
            const date = new Date(timestamp);
            if (isNaN(date.getTime())) return '-';
            return date.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        } catch {
            return '-';
        }
    };

    // Format expected delivery date
    const formatExpectedDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return 'Calculating...';
            return date.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });
        } catch {
            return 'Calculating...';
        }
    };

    // Get status history entry for a specific status
    const getStatusEntry = (status: OrderStatus): OrderStatusHistory | undefined => {
        return statusHistory.find(entry => entry.status === status);
    };

    return (
        <div className="w-full py-4">
            {/* Expected Delivery Section */}
            <div className="text-center mb-6">
                <p className="text-[10px] text-slate/40 font-black uppercase tracking-[0.2em] mb-2">Expected Delivery</p>
                <h3 className="text-2xl font-black text-slate uppercase tracking-tight">
                    {formatExpectedDate(expectedDeliveryDate)}
                </h3>
            </div>

            {/* Timeline Section */}
            <div className="relative px-4">
                {/* Progress Bar Background */}
                <div className="absolute top-5 left-4 right-4 h-0.5 bg-maroon/10 rounded-full" />

                {/* Active Progress Bar */}
                <div
                    className="absolute top-5 left-4 h-0.5 bg-gold rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                    style={{
                        width: `calc(${((currentStatusIndex) / (ALL_STATUSES.length - 1)) * 100}% - 32px)`
                        // approximate width calculation, adjusting for padding
                    }}
                />

                <div className="relative flex justify-between items-start">
                    {ALL_STATUSES.map((status, index) => {
                        const isCompleted = index <= currentStatusIndex;
                        const isCurrent = index === currentStatusIndex;
                        const statusEntry = getStatusEntry(status);
                        const Icon = STATUS_ICONS[status];

                        return (
                            <div key={status} className="flex flex-col items-center group cursor-default">
                                {/* Icon Circle */}
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-[3px] z-10 transition-all duration-500 bg-white",
                                    isCompleted
                                        ? "border-gold text-maroon shadow-lg scale-110"
                                        : "border-maroon/10 text-slate/20"
                                )}>
                                    <Icon
                                        size={16}
                                        strokeWidth={2.5}
                                        className={cn(
                                            "transition-all duration-500",
                                            isCompleted ? "scale-100" : "scale-90"
                                        )}
                                    />
                                </div>

                                {/* Status Label */}
                                <div className="mt-4 text-center space-y-1">
                                    <p className={cn(
                                        "text-[9px] font-black uppercase tracking-widest transition-colors duration-300",
                                        isCompleted ? "text-maroon" : "text-slate/30"
                                    )}>
                                        {STATUS_SHORT_NAMES[status]}
                                    </p>

                                    {/* Timestamp or Placeholder */}
                                    <p className={cn(
                                        "text-[8px] font-bold uppercase tracking-wide h-3",
                                        statusEntry ? "text-slate/50" : "text-transparent"
                                    )}>
                                        {statusEntry ? getFormattedDate(statusEntry.timestamp) : "-"}
                                    </p>
                                    <p className={cn(
                                        "text-[8px] font-bold uppercase tracking-wide h-3",
                                        statusEntry ? "text-slate/40" : "text-transparent"
                                    )}>
                                        {statusEntry ? getFormattedTime(statusEntry.timestamp) : "-"}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
