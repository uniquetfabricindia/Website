"use client";
import React, { useState } from "react";
import { RefreshCcw, ShieldCheck, Clock, Search, ArrowRight, AlertCircle, CheckCircle2, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_ORDERS } from "@/lib/data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Order, CartItem } from "@/types";
import { BackButton } from "@/components/global/BackButton";

export default function ReturnsPage() {
    const [orderId, setOrderId] = useState("");
    const [email, setEmail] = useState("");
    const [searchState, setSearchState] = useState<'idle' | 'loading' | 'success' | 'error' | 'expired'>('idle');
    const [foundOrder, setFoundOrder] = useState<Order | null>(null);
    const [errorMessage, setErrorMessage] = useState("");

    const handleCheckEligibility = async (e: React.FormEvent) => {
        e.preventDefault();
        setSearchState('loading');
        setErrorMessage("");

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const order = MOCK_ORDERS.find((o: Order) => o.id.trim().toLowerCase() === orderId.trim().toLowerCase());
        const verificationInput = email.trim().toLowerCase();

        if (!order) {
            setSearchState('error');
            setErrorMessage("Invalid Order ID. We couldn't find an order with this ID in our archive.");
            return;
        }

        // Specific Check: Does the email/phone match the order?
        const matchesEmail = order.address.email && verificationInput === order.address.email.toLowerCase();
        const matchesPhone = order.address.phone && verificationInput === order.address.phone.toLowerCase();

        if (!matchesEmail && !matchesPhone) {
            setSearchState('error');
            setErrorMessage("Verification Failed. The email or phone number does not match our records for this Order ID.");
            return;
        }

        // Check for delivery date
        const deliveryStatus = order.statusHistory.find((s: { status: string }) => s.status === 'Delivered');

        if (!deliveryStatus || order.status !== 'Delivered') {
            setSearchState('error');
            setErrorMessage("This order is currently being processed or shipped. You can only initiate a return once it has been delivered.");
            return;
        }

        // Check 7 day window
        const deliveryDate = new Date(deliveryStatus.date);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - deliveryDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 7) {
            setSearchState('expired');
            setFoundOrder(order);
        } else {
            setSearchState('success');
            setFoundOrder(order);
        }
    };

    return (
        <div className="bg-cream min-h-screen pt-32 pb-20 px-6">
            <div className="container mx-auto max-w-5xl">
                <BackButton className="mb-8" />

                {/* Header */}
                <div className="text-center mb-20 animate__animated animate__fadeInDown">
                    <span className="text-maroon font-bold tracking-[0.6em] uppercase text-xs mb-6 block">Customer Care</span>
                    <h1 className="text-5xl md:text-7xl font-heading font-black text-slate uppercase mb-6">
                        Returns <span className="text-slate/20 mx-2">&</span> <span className="italic font-medium text-maroon">Refunds</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-slate/60 font-body text-lg leading-relaxed">
                        We want you to love your purchase. If it's not quite right, you can return it within 7 days of delivery.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Form */}
                    <div className="lg:col-span-7 space-y-8 animate__animated animate__fadeInLeft" style={{ animationDelay: '0.2s' }}>

                        {/* Status Card */}
                        <div className="bg-white p-10 rounded-[30px] shadow-2xl shadow-slate/5 border border-slate/5 relative overflow-hidden">

                            {searchState === 'idle' && (
                                <>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center text-maroon">
                                            <Search size={24} />
                                        </div>
                                        <h3 className="font-heading font-bold text-2xl text-slate uppercase tracking-wide">Check Eligibility</h3>
                                    </div>
                                    <form onSubmit={handleCheckEligibility} className="space-y-6">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate/50 mb-2 block">Order ID</label>
                                            <Input
                                                value={orderId}
                                                onChange={(e) => setOrderId(e.target.value)}
                                                placeholder="e.g. ORD-12345"
                                                className="h-14 rounded-xl border-slate/10 bg-slate/5 text-lg font-medium placeholder:text-slate/30 focus-visible:ring-maroon"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate/50 mb-2 block">Email or Phone</label>
                                            <Input
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                type="text"
                                                placeholder="Enter verification details"
                                                className="h-14 rounded-xl border-slate/10 bg-slate/5 text-lg font-medium placeholder:text-slate/30 focus-visible:ring-maroon"
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="w-full h-14 bg-maroon hover:bg-slate text-cream text-sm uppercase tracking-[0.2em] font-bold rounded-xl transition-all duration-500"
                                        >
                                            Check Status <ArrowRight className="ml-4 w-4 h-4" />
                                        </Button>
                                    </form>
                                </>
                            )}

                            {searchState === 'loading' && (
                                <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="w-16 h-16 border-4 border-maroon/20 border-t-maroon rounded-full animate-spin"></div>
                                    <p className="text-slate/50 font-medium tracking-widest uppercase text-sm animate-pulse">Locating Order Details...</p>
                                </div>
                            )}

                            {searchState === 'success' && foundOrder && (
                                <div className="space-y-6 animate__animated animate__fadeIn">
                                    <div className="flex items-center gap-4 text-green-600 bg-green-50 p-6 rounded-2xl border border-green-100">
                                        <CheckCircle2 size={32} />
                                        <div>
                                            <h4 className="font-heading font-bold text-lg uppercase tracking-wide">Return Available</h4>
                                            <p className="text-sm opacity-80">This order is within the 7-day return window.</p>
                                        </div>
                                    </div>

                                    <div className="p-6 bg-slate/5 rounded-2xl border border-slate/5">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <p className="text-xs text-slate/40 uppercase tracking-widest font-bold mb-1">Order ID</p>
                                                <p className="font-heading font-bold text-xl text-slate">{foundOrder.id}</p>
                                            </div>
                                            <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-slate/60 shadow-sm">{new Date(foundOrder.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="space-y-3">
                                            {foundOrder.items.map((item: CartItem, idx: number) => (
                                                <div key={idx} className="flex gap-4 items-center bg-white p-3 rounded-xl">
                                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate/10 flex-shrink-0">
                                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-grow min-w-0">
                                                        <p className="font-bold text-sm text-slate truncate">{item.name}</p>
                                                        <p className="text-xs text-slate/50">{item.selectedSize} / {item.selectedColor}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <Button
                                            onClick={() => setSearchState('idle')}
                                            variant="outline"
                                            className="flex-1 h-12 border-slate/10 text-slate hover:bg-slate/5"
                                        >
                                            Check Another
                                        </Button>
                                        <Button className="flex-[2] h-12 bg-maroon text-cream hover:bg-slate">
                                            Proceed to Return
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {(searchState === 'error' || searchState === 'expired') && (
                                <div className="space-y-6 animate__animated animate__shakeX">
                                    <div className={cn(
                                        "p-6 rounded-2xl border flex items-start gap-4",
                                        searchState === 'expired' ? "bg-amber-50 border-amber-100 text-amber-800" : "bg-red-50 border-red-100 text-red-800"
                                    )}>
                                        <AlertCircle size={32} className="flex-shrink-0 mt-1" />
                                        <div>
                                            <h4 className="font-heading font-bold text-lg uppercase tracking-wide">
                                                {searchState === 'expired' ? 'Return Window Closed' : 'Unable to Process'}
                                            </h4>
                                            <p className="text-sm opacity-80 mt-1">
                                                {searchState === 'expired'
                                                    ? "This order was delivered more than 7 days ago and is no longer eligible for return."
                                                    : errorMessage}
                                            </p>
                                        </div>
                                    </div>

                                    {foundOrder && (
                                        <div className="p-6 bg-slate/5 rounded-2xl border border-slate/5 opacity-50 grayscale">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <p className="text-xs text-slate/40 uppercase tracking-widest font-bold mb-1">Order ID</p>
                                                    <p className="font-heading font-bold text-xl text-slate">{foundOrder.id}</p>
                                                </div>
                                                <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-slate/60 shadow-sm">{new Date(foundOrder.date).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    )}

                                    <Button
                                        onClick={() => { setSearchState('idle'); setFoundOrder(null); setOrderId(""); }}
                                        className="w-full h-12 bg-slate text-white hover:bg-slate/90"
                                    >
                                        Try Again
                                    </Button>

                                    {searchState === 'expired' && (
                                        <p className="text-center text-xs text-slate/40">
                                            Need help? <a href="/contact" className="underline hover:text-maroon">Contact Support</a>
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Info Grid (Always Visible) */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-6 rounded-[20px] shadow-lg border border-slate/5 flex flex-col items-center text-center">
                                <Clock className="text-maroon mb-3" size={32} />
                                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">7 Day Window</h4>
                                <p className="text-xs text-slate/50 leading-relaxed">Returns accepted within 7 days of delivery.</p>
                            </div>
                            <div className="bg-white p-6 rounded-[20px] shadow-lg border border-slate/5 flex flex-col items-center text-center">
                                <ShieldCheck className="text-gold mb-3" size={32} />
                                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Original Condition</h4>
                                <p className="text-xs text-slate/50 leading-relaxed">Items must be unworn with tags attached.</p>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Policy Details */}
                    <div className="lg:col-span-5 space-y-6 animate__animated animate__fadeInRight" style={{ animationDelay: '0.4s' }}>
                        <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-2xl border border-black/5 h-full relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-maroon/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-maroon/10 transition-colors duration-700"></div>

                            <h3 className="font-heading font-black text-2xl text-slate uppercase tracking-tight mb-8 relative z-10">Return <span className="text-maroon italic">Checklist</span></h3>

                            <div className="space-y-8 relative z-10">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate/5 flex items-center justify-center font-heading font-bold text-slate flex-shrink-0">1</div>
                                    <div>
                                        <h4 className="font-bold text-slate uppercase text-sm tracking-wider mb-2">Check eligibility</h4>
                                        <p className="text-sm text-slate/60 leading-relaxed">Use the form to verify if your order is within the return window.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate/5 flex items-center justify-center font-heading font-bold text-slate flex-shrink-0">2</div>
                                    <div>
                                        <h4 className="font-bold text-slate uppercase text-sm tracking-wider mb-2">Pack your items</h4>
                                        <p className="text-sm text-slate/60 leading-relaxed">Place the item(s) in original packaging with all tags and accessories.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate/5 flex items-center justify-center font-heading font-bold text-slate flex-shrink-0">3</div>
                                    <div>
                                        <h4 className="font-bold text-slate uppercase text-sm tracking-wider mb-2">Schedule Pickup</h4>
                                        <p className="text-sm text-slate/60 leading-relaxed">We'll arrange a doorstep pickup at your convenience.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate/5 flex items-center justify-center font-heading font-bold text-slate flex-shrink-0">4</div>
                                    <div>
                                        <h4 className="font-bold text-slate uppercase text-sm tracking-wider mb-2">Get Refunded</h4>
                                        <p className="text-sm text-slate/60 leading-relaxed">Refunds are processed to the original source within 5-7 days of inspection.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate/10">
                                <p className="text-xs text-slate/40 text-center font-medium uppercase tracking-widest">Questions? We're here to help.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
