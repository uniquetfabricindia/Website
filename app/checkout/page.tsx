"use client";
import React, { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Image from "next/image";
import {
    CheckCircle2, Loader2, CreditCard, Landmark, Truck,
    ArrowLeft, ShieldCheck, Zap, Home, Briefcase, MapPin,
    QrCode, Download, ChevronDown, ChevronRight, Plus, Lock
} from "lucide-react";
import { BackButton } from "@/components/global/BackButton";
import { useOrderStore, Order } from "@/store/useOrderStore";
import { Address } from "@/types";
import ArchivalInvoice from "@/components/shop/ArchivalInvoice";
import { useLanguageStore } from "@/store/useLanguageStore";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// --- Sub-components for Cleaner Code ---

const StepHeader = ({ step, current, title, isCompleted, onClick }: { step: number, current: number, title: string, isCompleted: boolean, onClick: () => void }) => (
    <div
        onClick={onClick}
        className={cn(
            "flex items-center gap-4 py-6 cursor-pointer transition-all duration-500",
            current === step ? "opacity-100" : "opacity-40 hover:opacity-70"
        )}
    >
        <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all duration-500",
            isCompleted || current === step ? "bg-maroon text-cream scale-110 shadow-lg" : "bg-slate/10 text-slate"
        )}>
            {isCompleted ? <CheckCircle2 size={14} /> : step}
        </div>
        <h2 className={cn(
            "text-sm font-black uppercase tracking-[0.2em] transition-all",
            current === step ? "text-slate text-lg" : "text-slate"
        )}>{title}</h2>
    </div>
);

const CompactAddressCard = ({ address, selected, onSelect }: { address: Address, selected: boolean, onSelect: () => void }) => (
    <div
        onClick={onSelect}
        className={cn(
            "relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 group",
            selected
                ? "bg-white border-maroon shadow-lg scale-[1.02]"
                : "bg-slate/5 border-transparent hover:bg-white hover:border-slate/10"
        )}
    >
        <div className={cn(
            "p-2 rounded-xl transition-colors",
            selected ? "bg-maroon text-cream" : "bg-slate/10 text-slate/40"
        )}>
            {address.label === 'Home' ? <Home size={14} /> : address.label === 'Work' ? <Briefcase size={14} /> : <MapPin size={14} />}
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate mb-0.5">{address.name}</h4>
            <p className="text-[9px] text-slate/50 font-bold uppercase truncate">{address.city}, {address.zip}</p>
        </div>
        {selected && <div className="absolute right-4"><CheckCircle2 size={16} className="text-maroon" /></div>}
    </div>
);

const PaymentOption = ({ id, name, icon: Icon, selected, onSelect }: { id: string, name: string, icon: any, selected: boolean, onSelect: () => void }) => (
    <div
        onClick={onSelect}
        className={cn(
            "flex-1 p-3 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col items-center gap-2",
            selected
                ? "bg-white border-maroon shadow-md transform scale-105"
                : "bg-slate/5 border-transparent hover:bg-white hover:border-slate/10 opacity-70 hover:opacity-100"
        )}
    >
        <Icon size={18} className={cn("transition-colors", selected ? "text-maroon" : "text-slate/40")} />
        <span className={cn(
            "text-[8px] font-black uppercase tracking-widest text-center",
            selected ? "text-slate" : "text-slate/40"
        )}>{name}</span>
    </div>
);

export default function CheckoutPage() {
    const { isAuthenticated, user } = useAuthStore();
    const { cart, clearCart, getCartTotals } = useCartStore();
    const { addOrder } = useOrderStore();
    const { t } = useLanguageStore();
    const router = useRouter();

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(user?.addresses?.[0] || null);
    const [isMobileSummaryOpen, setIsMobileSummaryOpen] = useState(false);
    const [paymentError, setPaymentError] = useState(false);

    // Redirect if not logged in
    useEffect(() => {
        if (!isAuthenticated) router.push("/login?redirect=/checkout");
    }, [isAuthenticated, router]);

    const { subtotal, shipping, discount, grandTotal, tax } = getCartTotals();

    const handlePlaceOrder = async () => {
        if (!selectedAddress) return toast.error("Confirm delivery address");

        setLoading(true);
        setPaymentError(false);

        // Simulate Payment Processing
        await new Promise(r => setTimeout(r, 2000));

        // Random Payment Failure Simulation (Only for Online Methods)
        if (paymentMethod !== 'cod' && Math.random() > 0.7) {
            setLoading(false);
            setPaymentError(true);
            toast.error("Payment Failed. Retry or use COD.");
            return;
        }

        const orderId = `ARC-${Math.floor(10000 + Math.random() * 90000)}`;
        const newOrder: Order = {
            id: orderId,
            items: [...cart],
            total: grandTotal,
            status: 'Order Placed',
            date: new Date().toISOString(),
            trackingNumber: `TRK-${Math.floor(100000000 + Math.random() * 900000000)}`,
            address: selectedAddress,
            paymentMethod: paymentMethod as any,
            paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
            expectedDeliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            statusHistory: [
                {
                    status: 'Order Placed',
                    timestamp: new Date().toISOString(),
                    location: `${selectedAddress.city}, ${selectedAddress.state}`,
                    message: paymentMethod === 'cod' ? 'Order placed. Payment pending on delivery.' : 'Order placed and payment confirmed.'
                }
            ]
        };

        addOrder(newOrder);
        setPlacedOrder(newOrder);
        setLoading(false);
        setOrderPlaced(true);
        clearCart();
        toast.success("Curation Secured");
    };

    if (!isAuthenticated) return null;

    if (orderPlaced && placedOrder) {
        return (
            <div className="min-h-screen bg-cream/20 flex items-center justify-center p-6 animate-in fade-in duration-700">
                <div className="bg-white rounded-[3rem] shadow-2xl p-10 max-w-2xl w-full text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-maroon to-gold" />
                    <div className="mx-auto w-20 h-20 bg-maroon rounded-full flex items-center justify-center mb-8 shadow-lg shadow-maroon/20">
                        <CheckCircle2 size={32} className="text-cream" />
                    </div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-slate mb-2">Order Confirmed</h1>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate/40 mb-10">ID: {placedOrder.id}</p>

                    <div className="bg-slate/5 rounded-2xl p-6 mb-8 text-left">
                        <div className="flex justify-between items-center mb-4 border-b border-slate/10 pb-4">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate/60">Destination</span>
                            <span className="text-[10px] font-black uppercase text-maroon">{placedOrder.address.label}</span>
                        </div>
                        <div className="space-y-4">
                            {placedOrder.items.slice(0, 2).map((item, i) => (
                                <div key={i} className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-slate truncate max-w-[200px]">{item.name} <span className="text-slate/40">×{item.quantity}</span></span>
                                    <span className="text-xs font-black text-slate">₹{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                            {placedOrder.items.length > 2 && <p className="text-center text-[9px] text-slate/40 italic">+{placedOrder.items.length - 2} more items</p>}
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button onClick={() => router.push('/profile?tab=orders')} className="flex-1 h-14 bg-slate text-cream rounded-xl uppercase font-black tracking-widest text-[10px] hover:bg-maroon transition-colors">Track Order</Button>
                        <Button onClick={() => router.push('/')} variant="outline" className="flex-1 h-14 border-slate/10 rounded-xl uppercase font-black tracking-widest text-[10px]">Continue Shopping</Button>
                    </div>

                    {/* Invoice Generator */}
                    <div className="mt-6 pt-6 border-t border-slate/10">
                        <div className="flex justify-center">
                            <Button
                                variant="ghost"
                                onClick={() => document.getElementById(`invoice-generator-${placedOrder.id}`)?.click()}
                                className="text-[9px] font-black uppercase tracking-widest text-slate/40 hover:text-maroon flex items-center gap-2"
                            >
                                <Download size={14} /> Download Invoice
                            </Button>
                            <ArchivalInvoice order={placedOrder} />
                        </div>
                    </div>
                </div>
            </div >
        );
    }

    return (
        <div className="min-h-screen bg-cream/20 pt-28 pb-32 md:pb-20">
            <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
                {/* Desktop/Mobile Back Button */}
                <div className="flex justify-start mb-8 lg:mb-12">
                    <BackButton />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                    {/* Left Column: Accordion Form (Strict Flow) */}
                    <div className="lg:col-span-7 space-y-4">

                        {/* 1. Contact Info */}
                        <div className={cn(
                            "bg-white/80 backdrop-blur-md rounded-[2rem] px-8 border shadow-sm overflow-hidden transition-all duration-500",
                            step === 1 ? "border-maroon/20 shadow-lg" : "border-white/50"
                        )}>
                            <StepHeader
                                step={1}
                                current={step}
                                title="Contact Info"
                                isCompleted={step > 1}
                                onClick={() => step > 1 && setStep(1)}
                            />
                            <AnimatePresence>
                                {step === 1 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-8 space-y-4">
                                            <div className="p-6 bg-slate/5 rounded-2xl flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate/40 shadow-sm">
                                                    <Briefcase size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate uppercase tracking-wide">{user?.name}</p>
                                                    <p className="text-[10px] font-bold text-slate/40 lowercase tracking-wider">{user?.email}</p>
                                                </div>
                                                <CheckCircle2 size={20} className="text-green-500 ml-auto" />
                                            </div>
                                            <Button
                                                onClick={() => setStep(2)}
                                                className="w-full h-14 bg-white border-2 border-slate/10 text-slate rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-maroon hover:text-maroon transition-all"
                                            >
                                                Confirm & Proceed
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* 2. Delivery Address */}
                        <div className={cn(
                            "bg-white/80 backdrop-blur-md rounded-[2rem] px-8 border shadow-sm overflow-hidden transition-all duration-500",
                            step === 2 ? "border-maroon/20 shadow-lg" : "border-white/50",
                            step < 2 && "opacity-60 grayscale"
                        )}>
                            <StepHeader
                                step={2}
                                current={step}
                                title="Delivery"
                                isCompleted={step > 2}
                                onClick={() => {
                                    if (step >= 2) setStep(2);
                                    else toast.error("Please confirm contact info first.");
                                }}
                            />
                            <AnimatePresence>
                                {step === 2 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-8 space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {user?.addresses.map((addr, i) => (
                                                    <CompactAddressCard
                                                        key={addr.id || i}
                                                        address={addr}
                                                        selected={selectedAddress?.id === addr.id}
                                                        onSelect={() => setSelectedAddress(addr)}
                                                    />
                                                ))}
                                                <button onClick={() => router.push('/profile?tab=addresses')} className="p-4 rounded-2xl border-2 border-dashed border-slate/10 flex flex-col items-center justify-center gap-2 hover:border-maroon/20 hover:bg-slate/5 transition-all min-h-[88px]">
                                                    <Plus size={16} className="text-slate/30" />
                                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate/40">Add New</span>
                                                </button>
                                            </div>
                                            <Button
                                                onClick={() => selectedAddress ? setStep(3) : toast.error("Select an address")}
                                                className="w-full h-14 bg-white border-2 border-slate/10 text-slate rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-maroon hover:text-maroon transition-all"
                                            >
                                                Proceed to Payment
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* 3. Payment */}
                        <div className={cn(
                            "bg-white/80 backdrop-blur-md rounded-[2rem] px-8 border shadow-sm overflow-hidden transition-all duration-500",
                            step === 3 ? "border-maroon/20 shadow-lg" : "border-white/50",
                            step < 3 && "opacity-60 grayscale"
                        )}>
                            <StepHeader
                                step={3}
                                current={step}
                                title="Payment"
                                isCompleted={false}
                                onClick={() => {
                                    if (step >= 3) setStep(3);
                                    else toast.error("Please complete delivery details first.");
                                }}
                            />
                            <AnimatePresence>
                                {step === 3 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-8 space-y-6">
                                            {paymentError && (
                                                <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-center mb-4 animate-pulse">
                                                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">Transaction Failed</p>
                                                    <p className="text-[9px] text-red-400 mt-1">Gateway rejected the transaction. Try COD.</p>
                                                </div>
                                            )}

                                            <div className="flex gap-2">
                                                <PaymentOption id="card" name="Card" icon={CreditCard} selected={paymentMethod === 'card'} onSelect={() => setPaymentMethod('card')} />
                                                <PaymentOption id="upi" name="UPI" icon={QrCode} selected={paymentMethod === 'upi'} onSelect={() => setPaymentMethod('upi')} />
                                                <PaymentOption id="cod" name="COD" icon={Truck} selected={paymentMethod === 'cod'} onSelect={() => setPaymentMethod('cod')} />
                                            </div>

                                            {/* Dynamic Payment Input */}
                                            <div className="bg-slate/5 rounded-2xl p-6 min-h-[160px] flex flex-col justify-center border border-slate/5">
                                                {paymentMethod === 'card' && (
                                                    <div className="space-y-3 animate-in fade-in zoom-in duration-300">
                                                        <Input placeholder="Card Number" className="bg-white border-none h-12 text-xs font-black tracking-widest shadow-sm" />
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <Input placeholder="MM/YY" className="bg-white border-none h-12 text-xs font-black tracking-widest text-center shadow-sm" />
                                                            <Input placeholder="CVC" className="bg-white border-none h-12 text-xs font-black tracking-widest text-center shadow-sm" />
                                                        </div>
                                                    </div>
                                                )}
                                                {paymentMethod === 'upi' && (
                                                    <div className="text-center space-y-2 animate-in fade-in zoom-in duration-300">
                                                        <div className="w-24 h-24 bg-white mx-auto rounded-lg p-2 shadow-sm">
                                                            <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=unique-t@bank`} alt="QR" width={100} height={100} className="w-full h-full object-contain" />
                                                        </div>
                                                        <p className="text-[9px] font-black uppercase text-slate/40 tracking-widest">Scan to Pay ₹{grandTotal}</p>
                                                    </div>
                                                )}
                                                {paymentMethod === 'cod' && (
                                                    <div className="text-center animate-in fade-in zoom-in duration-300">
                                                        <Truck className="mx-auto text-maroon mb-2" size={32} />
                                                        <p className="text-[10px] font-black uppercase text-slate tracking-widest">Pay upon delivery</p>
                                                        <p className="text-[9px] text-slate/40 mt-1">Additional verification might be required</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Column: Order Summary (Desktop Sticky) */}
                    <div className="hidden lg:block lg:col-span-5">
                        <div className="bg-white rounded-[2.5rem] p-8 sticky top-32 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] border border-slate/5">
                            <h3 className="text-xl font-black text-maroon uppercase tracking-widest mb-8">Overview</h3>

                            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 mb-8 scrollbar-thin scrollbar-thumb-slate/10">
                                {cart.map(item => (
                                    <div key={item.id} className="flex gap-6 group">
                                        <div className="w-16 h-20 bg-slate/5 rounded-xl relative overflow-hidden flex-shrink-0 border border-slate/5 group-hover:border-maroon/20 transition-all">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 py-1">
                                            <p className="text-[11px] font-black uppercase tracking-widest line-clamp-1 text-slate">{item.name}</p>
                                            <p className="text-[9px] text-slate/40 uppercase tracking-wider mt-1">{item.selectedSize} <span className="mx-1">·</span> Qty {item.quantity}</p>
                                        </div>
                                        <p className="text-xs font-black text-slate py-1">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-8 border-t border-slate/5">
                                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate/40">
                                    <span>Subtotal</span>
                                    <span className="text-slate">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate/40">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-green-500" : "text-slate"}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-green-500">
                                        <span>Discount</span>
                                        <span>-₹{discount}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate/40">
                                    <span>Est. Tax (12%)</span>
                                    <span className="text-slate">Included</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end mt-8 pt-8 border-t-2 border-slate/5">
                                <span className="text-xs font-black uppercase tracking-[0.3em] text-slate/40">Total</span>
                                <span className="text-4xl font-black tracking-tighter text-slate">₹{grandTotal.toLocaleString()}</span>
                            </div>

                            <Button
                                onClick={handlePlaceOrder}
                                disabled={loading || step < 3}
                                className={cn(
                                    "w-full mt-10 h-16 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] transition-all duration-500",
                                    step < 3
                                        ? "bg-slate/10 text-slate/30 cursor-not-allowed"
                                        : "bg-gradient-to-r from-cream to-white text-maroon border-2 border-maroon/10 hover:border-maroon shadow-lg hover:shadow-maroon/20"
                                )}
                            >
                                {loading ? <Loader2 className="animate-spin text-maroon" /> : `Pay ₹${grandTotal.toLocaleString()}`}
                            </Button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-slate/20 text-[8px] font-black uppercase tracking-widest">
                                <ShieldCheck size={10} /> Secure Encryption
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sticky Action & Summary */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate/5 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-4 z-50 rounded-t-[2rem]">
                <div
                    onClick={() => setIsMobileSummaryOpen(!isMobileSummaryOpen)}
                    className="flex items-center justify-center gap-2 mb-3 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                >
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate">Order Summary</span>
                    <ChevronDown size={14} className={cn("transition-transform", isMobileSummaryOpen ? "rotate-180" : "rotate-0")} />
                </div>

                {/* Collapsible Mobile Summary Content */}
                <AnimatePresence>
                    {isMobileSummaryOpen && (
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden mb-4 border-b border-slate/5 pb-4"
                        >
                            <div className="flex justify-between text-xs font-black text-slate mb-2">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-xs font-black text-slate">
                                <span>Shipping</span>
                                <span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex gap-4 items-center">
                    <div className="flex-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate/40">Total Amount</p>
                        <p className="text-2xl font-black text-slate tracking-tight leading-none">₹{grandTotal.toLocaleString()}</p>
                    </div>
                    <Button
                        onClick={handlePlaceOrder}
                        disabled={loading || step < 3}
                        className={cn(
                            "flex-[2] h-14 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg transition-all",
                            step < 3 ? "bg-slate/20 text-slate/50" : "bg-maroon text-cream shadow-maroon/20"
                        )}
                    >
                        {loading ? <Loader2 className="animate-spin" /> : (step < 3 ? "Complete Steps" : "Secure Pay")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
