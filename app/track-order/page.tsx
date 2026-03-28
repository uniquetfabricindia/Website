"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useOrderStore, Order } from "@/store/useOrderStore";
import { Package, Truck, CheckCircle2, Search, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { BackButton } from "@/components/global/BackButton";

function TrackOrderContent() {
    const searchParams = useSearchParams();
    const queryId = searchParams.get('id');
    const [orderId, setOrderId] = useState(queryId || "");
    const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
    const [error, setError] = useState("");
    const { getOrder } = useOrderStore();

    React.useEffect(() => {
        if (queryId) {
            const order = getOrder(queryId.toUpperCase());
            if (order) setSearchedOrder(order);
        }
    }, [queryId, getOrder]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const order = getOrder(orderId);
        if (order) {
            setSearchedOrder(order);
        } else {
            setSearchedOrder(null);
            setError("We couldn't find an order with that ID or Tracking Number. Please check and try again.");
        }
    };

    const statusSteps = [
        { status: "Processing", icon: Clock },
        { status: "Shipped", icon: Truck },
        { status: "Out for Delivery", icon: Package },
        { status: "Delivered", icon: CheckCircle2 },
    ];

    const currentStepIndex = statusSteps.findIndex(s => s.status === searchedOrder?.status);

    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-4xl">
                <BackButton className="mb-12" />
                <div className="text-center mb-16">
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Order Status</span>
                    <h1 className="text-5xl md:text-7xl font-heading font-black text-slate uppercase">Track Your <span className="italic font-medium text-maroon">Shipment</span></h1>
                    <p className="text-slate/60 mt-6 font-body text-lg italic max-w-2xl mx-auto">
                        Enter your Order ID (e.g., ORD-12345) to see the current status of your premium selects.
                    </p>
                </div>

                <Card className="bg-white border-black/5 shadow-2xl rounded-3xl overflow-hidden mb-12">
                    <CardContent className="p-8 md:p-12">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate/30 w-5 h-5" />
                                <Input
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    placeholder="Enter Order ID"
                                    className="h-16 pl-14 rounded-full border-slate/10 bg-cream/30 font-bold focus:border-maroon focus:ring-maroon transition-all"
                                />
                            </div>
                            <Button type="submit" size="lg" className="h-16 px-12 rounded-full bg-maroon text-cream hover:bg-slate font-bold uppercase tracking-widest shadow-xl transition-all">
                                Track Order
                            </Button>
                        </form>
                        {error && <p className="text-red-500 text-sm mt-4 text-center font-bold tracking-tight">{error}</p>}
                    </CardContent>
                </Card>

                {searchedOrder && (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
                        {/* Status Tracker */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
                            {/* Connector Line */}
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate/5 -translate-y-12 hidden md:block" />

                            {statusSteps.map((step, index) => {
                                const Icon = step.icon;
                                const isActive = index <= currentStepIndex;
                                return (
                                    <div key={step.status} className="flex flex-col items-center gap-6 relative z-10 text-center">
                                        <div className={cn(
                                            "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl",
                                            isActive ? "bg-maroon text-cream scale-110" : "bg-white text-slate/20 border border-black/5"
                                        )}>
                                            <Icon className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <p className={cn(
                                                "font-heading font-bold uppercase tracking-widest text-xs",
                                                isActive ? "text-maroon" : "text-slate/30"
                                            )}>{step.status}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Order Info Card */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Card className="bg-white border-black/5 shadow-xl rounded-3xl overflow-hidden">
                                <CardHeader className="bg-slate/5 px-8 py-6">
                                    <CardTitle className="font-heading text-xl uppercase tracking-widest text-slate">Order Details</CardTitle>
                                </CardHeader>
                                <CardContent className="p-8 space-y-6">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate/40 uppercase tracking-widest font-bold">Order ID</span>
                                        <span className="font-bold text-slate">{searchedOrder.id}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate/40 uppercase tracking-widest font-bold">Date</span>
                                        <span className="font-bold text-slate">{searchedOrder.date}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate/40 uppercase tracking-widest font-bold">Tracking #</span>
                                        <span className="font-bold text-maroon">{searchedOrder.trackingNumber}</span>
                                    </div>
                                    <div className="flex justify-between items-start text-sm pt-4 border-t border-slate/5">
                                        <div className="flex gap-2 text-slate/40">
                                            <MapPin size={16} />
                                            <span className="uppercase tracking-widest font-bold">Shipping Address</span>
                                        </div>
                                        <span className="font-bold text-slate text-right max-w-[200px] leading-relaxed">
                                            {searchedOrder.address.street}, {searchedOrder.address.city}, {searchedOrder.address.state} {searchedOrder.address.zip}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-white border-black/5 shadow-xl rounded-3xl overflow-hidden">
                                <CardHeader className="bg-slate/5 px-8 py-6">
                                    <CardTitle className="font-heading text-xl uppercase tracking-widest text-slate">Price Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="p-8 space-y-6 text-sm">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate/40 uppercase tracking-widest font-bold">Subtotal</span>
                                        <span className="font-bold text-slate">₹{searchedOrder.total}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate/40 uppercase tracking-widest font-bold">Shipping</span>
                                        <span className="font-bold text-green-600 uppercase tracking-widest">Free</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-6 border-t border-slate/5">
                                        <span className="text-lg font-heading font-bold uppercase tracking-widest text-slate">Grand Total</span>
                                        <span className="text-2xl font-bold text-maroon">₹{searchedOrder.total}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function TrackOrderPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center">
            <Package className="w-12 h-12 text-maroon animate-pulse" />
        </div>}>
            <TrackOrderContent />
        </Suspense>
    );
}
