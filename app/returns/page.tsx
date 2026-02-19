"use client";
import React, { useState } from "react";
import { Search, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useOrderStore, Order } from "@/store/useOrderStore";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { CartItem } from "@/types";
import { BackButton } from "@/components/global/BackButton";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function ReturnsPage() {
    const [orderId, setOrderId] = useState("");
    const [searchState, setSearchState] = useState<'idle' | 'loading' | 'success' | 'error' | 'expired'>('idle');
    const [foundOrder, setFoundOrder] = useState<Order | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [showReturnForm, setShowReturnForm] = useState(false);

    // Return Form State
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [returnReason, setReturnReason] = useState("");
    const [refundMethod, setRefundMethod] = useState<'original' | 'bank' | 'upi'>('original');
    const [upiId, setUpiId] = useState("");

    const { orders } = useOrderStore();

    const handleCheckEligibility = async (e: React.FormEvent) => {
        e.preventDefault();
        setSearchState('loading');
        setErrorMessage("");
        setFoundOrder(null);
        setShowReturnForm(false);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Search in store orders (which includes both mock and new orders)
        const order = orders.find((o: Order) => o.id.trim().toLowerCase() === orderId.trim().toLowerCase());

        if (!order) {
            setSearchState('error');
            setErrorMessage("Invalid Order ID. We couldn't find an order with this ID in our archive.");
            return;
        }

        // Check for delivery date
        const deliveryStatus = order.statusHistory.find((s: { status: string }) => s.status === 'Delivered');

        if (!deliveryStatus || order.status !== 'Delivered') {
            setSearchState('error'); // Technically not an "error" but a "status" check, reusing for simplicity
            setErrorMessage("This order is currently being processed or shipped. You can only initiate a return once it has been delivered.");
            return;
        }

        // Check 7 day window
        const deliveryDate = new Date(deliveryStatus.timestamp);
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

    const handleReturnSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic Validation
        if (selectedItems.length === 0) {
            toast.error("Please select at least one item to return.");
            return;
        }
        if (!returnReason) {
            toast.error("Please select a reason for return.");
            return;
        }
        if (foundOrder?.paymentMethod === 'cod' && refundMethod === 'upi' && !upiId) {
            toast.error("Please enter a valid UPI ID for refund.");
            return;
        }

        // Simulate Submission
        toast.success("Return Request Submitted Successfully", {
            description: (
                <div className="space-y-1">
                    <p>Pickup scheduled for tomorrow.</p>
                    <p className="font-bold text-slate/60">Order ID: {foundOrder?.id}</p>
                </div>
            )
        });

        // Reset
        setSearchState('idle');
        setFoundOrder(null);
        setOrderId("");
        setShowReturnForm(false);
        setSelectedItems([]);
        setReturnReason("");
    };

    const toggleItemSelection = (id: string) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(item => item !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] pt-32 pb-20 px-6 relative font-sans">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto max-w-6xl relative z-10">
                <BackButton className="mb-8" />

                {/* Page Header */}
                <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="text-maroon font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Concierge Services</span>
                    <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate uppercase tracking-tight mb-6">
                        Guest <span className="italic text-maroon font-serif">Returns</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-slate/60 font-medium text-lg">
                        Seamless returns for your peace of mind. Verify your order below to get started.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* LEFT COLUMN - MAIN INTERACTION */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* CARD 1: ELIGIBILITY CHECK */}
                        <div className={cn(
                            "bg-white rounded-[2rem] p-10 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)] border border-slate/10 transition-all duration-500 relative overflow-hidden group",
                            searchState === 'idle' ? "opacity-100" : "opacity-100" // Always visible, state changes inside
                        )}>
                            {/* Decorative Top Accent */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-maroon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                            {/* Header with Step Indicator */}
                            <div className="flex items-center gap-6 mb-10">
                                <div className="w-12 h-12 rounded-full bg-maroon text-white flex items-center justify-center font-heading font-bold text-xl shadow-lg shadow-maroon/20">
                                    1
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-2xl text-slate uppercase tracking-widest">Identify Order</h3>
                                    <p className="text-sm text-slate/40 font-bold uppercase tracking-wider mt-1">Enter Order details below</p>
                                </div>
                            </div>

                            {searchState === 'idle' && (
                                <form onSubmit={handleCheckEligibility} className="space-y-8 animate-in fade-in duration-500">
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold uppercase tracking-[0.2em] text-slate/40 ml-1">Order ID</label>
                                        <Input
                                            value={orderId}
                                            onChange={(e) => setOrderId(e.target.value)}
                                            placeholder="e.g. ARC-10031"
                                            className="h-16 rounded-xl border-slate/20 bg-white text-xl font-heading font-bold tracking-wide placeholder:text-slate/20 placeholder:font-sans focus-visible:ring-0 focus-visible:border-maroon transition-colors"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full h-16 bg-slate text-white hover:bg-maroon text-sm uppercase tracking-[0.25em] font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        Check Eligibility
                                    </Button>
                                </form>
                            )}

                            {/* LOADING STATE */}
                            {searchState === 'loading' && (
                                <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-300">
                                    <div className="w-16 h-16 border-4 border-slate/10 border-t-maroon rounded-full animate-spin"></div>
                                    <p className="text-slate/40 font-bold tracking-[0.2em] uppercase text-xs">Locating Order...</p>
                                </div>
                            )}

                            {/* ERROR / EXPIRED STATES */}
                            {(searchState === 'error' || searchState === 'expired') && (
                                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                                    <div className={cn(
                                        "p-6 rounded-2xl mb-8 flex gap-4 items-start",
                                        searchState === 'expired' ? "bg-amber-50 text-amber-900" : "bg-red-50 text-red-900"
                                    )}>
                                        <AlertCircle className="shrink-0 mt-1" />
                                        <div>
                                            <h4 className="font-heading font-bold text-lg uppercase mb-1">
                                                {searchState === 'expired' ? 'Return Unavailable' : 'Order Not Found'}
                                            </h4>
                                            <p className="text-sm opacity-80 leading-relaxed">
                                                {searchState === 'expired'
                                                    ? "This order is outside the 7-day return window."
                                                    : errorMessage}
                                            </p>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={() => { setSearchState('idle'); setFoundOrder(null); setOrderId(""); }}
                                        variant="outline"
                                        className="w-full h-14 border-slate/20 text-slate hover:bg-slate/[0.02] font-bold uppercase tracking-wider rounded-xl"
                                    >
                                        Try Again
                                    </Button>
                                </div>
                            )}

                            {/* SUCCESS STATE - ORDER FOUND */}
                            {searchState === 'success' && foundOrder && !showReturnForm && (
                                <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-8">
                                    {/* Order Summary Snippet */}
                                    <div className="p-6 bg-slate/[0.02] rounded-2xl flex justify-between items-center group cursor-default">
                                        <div>
                                            <p className="text-[10px] text-slate/40 font-bold uppercase tracking-widest mb-1">Order Found</p>
                                            <p className="font-heading font-bold text-2xl text-slate">{foundOrder.id}</p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                                            <CheckCircle2 size={20} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {foundOrder.items.slice(0, 2).map((item, i) => (
                                            <div key={i} className="flex gap-4 items-center p-3 bg-white border border-slate/10 rounded-xl">
                                                <div className="w-12 h-12 relative bg-slate/[0.05] rounded-lg overflow-hidden shrink-0">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-bold text-xs uppercase truncate">{item.name}</p>
                                                    <p className="text-[10px] text-slate/40 font-bold mt-0.5">{item.selectedSize} / {item.selectedColor}</p>
                                                </div>
                                            </div>
                                        ))}
                                        {foundOrder.items.length > 2 && (
                                            <div className="flex items-center justify-center p-3 bg-slate/[0.02] border border-slate/10 rounded-xl text-xs font-bold text-slate/40 uppercase">
                                                +{foundOrder.items.length - 2} More Items
                                            </div>
                                        )}
                                    </div>

                                    <Button
                                        onClick={() => setShowReturnForm(true)}
                                        className="w-full h-16 bg-maroon text-white hover:bg-maroon/90 shadow-xl shadow-maroon/20 font-bold uppercase tracking-[0.2em] text-xs rounded-xl transition-all"
                                    >
                                        Start Return Request
                                    </Button>

                                    <button
                                        onClick={() => { setSearchState('idle'); setFoundOrder(null); setOrderId(""); }}
                                        className="w-full text-center text-xs font-bold uppercase tracking-widest text-slate/40 hover:text-maroon transition-colors"
                                    >
                                        User Different Order ID
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* CARD 2: RETURN FORM (Only visible when active) */}
                        {showReturnForm && foundOrder && (
                            <div className="bg-white rounded-[2rem] p-10 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)] border border-slate/10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                {/* Header with Step Indicator */}
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="w-12 h-12 rounded-full bg-maroon text-white flex items-center justify-center font-heading font-bold text-xl shadow-lg shadow-maroon/20">
                                        2
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-bold text-2xl text-slate uppercase tracking-widest">Return Details</h3>
                                        <p className="text-sm text-slate/40 font-bold uppercase tracking-wider mt-1">Select items & refund method</p>
                                    </div>
                                </div>

                                <form onSubmit={handleReturnSubmit} className="space-y-10">

                                    {/* SECTION: Items */}
                                    <div className="space-y-4">
                                        <Label className="text-xs font-bold uppercase tracking-[0.2em] text-slate/40 ml-1 block mb-4">Select Items to Return</Label>
                                        {foundOrder.items.map((item, idx) => (
                                            <div
                                                key={idx}
                                                onClick={() => toggleItemSelection(item.id || item.name)}
                                                className={cn(
                                                    "flex gap-6 items-center p-5 rounded-2xl border transition-all cursor-pointer group",
                                                    selectedItems.includes(item.id || item.name)
                                                        ? "bg-maroon/[0.02] border-maroon shadow-sm"
                                                        : "bg-white border-slate/10 hover:border-slate-300"
                                                )}
                                            >
                                                {/* Checkbox */}
                                                <div className={cn(
                                                    "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 shrink-0",
                                                    selectedItems.includes(item.id || item.name)
                                                        ? "bg-maroon border-maroon text-white"
                                                        : "border-slate/20 group-hover:border-slate-300"
                                                )}>
                                                    {selectedItems.includes(item.id || item.name) && <CheckCircle2 size={14} strokeWidth={3} />}
                                                </div>

                                                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate/[0.05] shrink-0">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                </div>

                                                <div className="flex-grow min-w-0">
                                                    <p className="font-heading font-bold text-sm uppercase text-slate truncate tracking-wide">{item.name}</p>
                                                    <p className="text-[10px] font-bold text-slate/40 uppercase tracking-widest mt-1">
                                                        Qty: {item.quantity} <span className="mx-2 text-slate-200">|</span> Size: {item.selectedSize}
                                                    </p>
                                                </div>

                                                <p className="font-bold text-sm text-slate">₹{item.price.toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* SECTION: Reason */}
                                    <div className="space-y-4">
                                        <Label className="text-xs font-bold uppercase tracking-[0.2em] text-slate/40 ml-1 block mb-4">Why are you returning?</Label>
                                        <RadioGroup onValueChange={setReturnReason} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {['Size Issue', 'Defective Product', 'Didn\'t like it', 'Received Wrong Item'].map((reason) => (
                                                <div key={reason}>
                                                    <RadioGroupItem value={reason} id={reason} className="peer sr-only" />
                                                    <Label
                                                        htmlFor={reason}
                                                        className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate/20 bg-white peer-data-[state=checked]:border-maroon peer-data-[state=checked]:bg-maroon peer-data-[state=checked]:text-white cursor-pointer hover:border-slate-300 transition-all h-full text-center"
                                                    >
                                                        <span className="text-xs font-bold uppercase tracking-wider">{reason}</span>
                                                    </Label>
                                                </div>
                                            ))}
                                        </RadioGroup>
                                    </div>

                                    {/* SECTION: Refund Method (Conditional) */}
                                    {foundOrder.paymentMethod === 'cod' && (
                                        <div className="space-y-4 pt-6 border-t border-slate-100">
                                            <Label className="text-xs font-bold uppercase tracking-[0.2em] text-slate/40 ml-1 block mb-4">Refund Details</Label>
                                            <RadioGroup defaultValue="upi" onValueChange={(val: any) => setRefundMethod(val)} className="flex gap-8 mb-6">
                                                <div className="flex items-center space-x-3">
                                                    <RadioGroupItem value="upi" id="r-upi" className="text-maroon border-slate-300" />
                                                    <Label htmlFor="r-upi" className="font-bold uppercase text-xs text-slate cursor-pointer tracking-wider">UPI Transfer</Label>
                                                </div>
                                                <div className="flex items-center space-x-3">
                                                    <RadioGroupItem value="bank" id="r-bank" className="text-maroon border-slate-300" />
                                                    <Label htmlFor="r-bank" className="font-bold uppercase text-xs text-slate cursor-pointer tracking-wider">Bank Account</Label>
                                                </div>
                                            </RadioGroup>

                                            {refundMethod === 'upi' && (
                                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                                    <Input
                                                        value={upiId}
                                                        onChange={(e) => setUpiId(e.target.value)}
                                                        placeholder="Enter UPI ID (e.g. 9876543210@upi)"
                                                        className="h-14 rounded-xl bg-slate/[0.02] border-slate/20 font-bold placeholder:font-medium placeholder:text-slate/40 focus-visible:ring-0 focus-visible:border-maroon"
                                                    />
                                                    <p className="text-[10px] text-slate/40 font-bold uppercase tracking-wider ml-1">
                                                        Verified name should match order name
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="pt-4">
                                        <Button
                                            type="submit"
                                            className="w-full h-16 bg-slate text-white hover:bg-maroon hover:shadow-xl hover:shadow-maroon/20 font-bold uppercase tracking-[0.2em] text-xs rounded-xl transition-all duration-300"
                                        >
                                            Confirm Return
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* RIGHT COLUMN - INFO CARD */}
                    <div className="hidden lg:block lg:col-span-5 sticky top-32">
                        <div className="bg-white rounded-[2rem] p-10 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)] border border-slate/10">
                            <h3 className="font-heading font-black text-3xl text-slate uppercase tracking-tight mb-8">
                                Return <span className="italic text-maroon font-serif">Policy</span>
                            </h3>

                            <div className="space-y-8">
                                {[
                                    { title: "7-Day Window", desc: "Requests must be raised within 7 days of delivery." },
                                    { title: "Original Condition", desc: "Items must be unused with all original tags attached." },
                                    { title: "Instant Refund", desc: "Refund initiated immediately after pickup verification." },
                                    { title: "Free Pickup", desc: "We'll pick up the items from your doorstep for free." }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-5 group">
                                        <div className="w-10 h-10 rounded-full bg-slate/[0.02] flex items-center justify-center shrink-0 border border-slate-100 group-hover:border-maroon/20 group-hover:bg-maroon/[0.02] transition-colors">
                                            <CheckCircle2 size={18} className="text-slate/30 group-hover:text-maroon transition-colors" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xs uppercase tracking-[0.15em] text-slate mb-1 group-hover:text-maroon transition-colors">{item.title}</h4>
                                            <p className="text-sm font-medium text-slate/60 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate-100">
                                <p className="text-center text-xs font-bold text-slate/40 uppercase tracking-widest">
                                    Need help? <a href="#" className="text-maroon underline hover:no-underline">Contact Support</a>
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
