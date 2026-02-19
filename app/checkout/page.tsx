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
            "flex items-center gap-6 py-8 cursor-pointer transition-all duration-500",
            current === step ? "opacity-100" : "opacity-40 hover:opacity-70"
        )}
    >
        <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center font-heading font-black text-xl transition-all duration-500 shadow-lg",
            isCompleted || current === step ? "bg-maroon text-white shadow-maroon/20" : "bg-slate/5 text-slate/20"
        )}>
            {isCompleted ? <CheckCircle2 size={24} /> : step}
        </div>
        <h2 className={cn(
            "font-heading font-bold uppercase tracking-[0.25em] transition-all",
            current === step ? "text-slate text-2xl" : "text-slate text-lg"
        )}>{title}</h2>
    </div>
);

const CompactAddressCard = ({ address, selected, onSelect }: { address: Address, selected: boolean, onSelect: () => void }) => (
    <div
        onClick={onSelect}
        className={cn(
            "relative p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex items-center gap-5 group",
            selected
                ? "bg-white border-maroon shadow-xl shadow-maroon/10 scale-[1.01]"
                : "bg-white border-slate/10 hover:border-slate/30"
        )}
    >
        <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
            selected ? "bg-maroon text-white" : "bg-slate/5 text-slate/40"
        )}>
            {address.label === 'Home' ? <Home size={18} /> : address.label === 'Work' ? <Briefcase size={18} /> : <MapPin size={18} />}
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate mb-1">{address.name}</h4>
            <p className="text-[10px] text-slate/50 font-bold uppercase tracking-wider truncate">{address.city}, {address.zip}</p>
        </div>
        {selected && (
            <div className="w-6 h-6 rounded-full bg-maroon text-white flex items-center justify-center absolute -right-2 -top-2 border-2 border-white shadow-md">
                <CheckCircle2 size={12} strokeWidth={3} />
            </div>
        )}
    </div>
);

const PaymentOption = ({ id, name, icon: Icon, selected, onSelect }: { id: string, name: string, icon: any, selected: boolean, onSelect: () => void }) => (
    <div
        onClick={onSelect}
        className={cn(
            "flex-1 p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col items-center gap-3",
            selected
                ? "bg-white border-maroon shadow-lg shadow-maroon/5 scale-105"
                : "bg-white border-slate/10 hover:border-slate/30 opacity-60 hover:opacity-100"
        )}
    >
        <Icon size={24} className={cn("transition-colors", selected ? "text-maroon" : "text-slate/60")} />
        <span className={cn(
            "text-[10px] font-black uppercase tracking-[0.2em]",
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
        <div className="min-h-screen bg-[#FDFBF7] pt-28 pb-32 md:pb-20 relative font-sans">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-4 lg:px-8 max-w-6xl relative z-10">
                {/* Desktop/Mobile Back Button */}
                <div className="flex justify-start mb-8 lg:mb-12">
                    <BackButton />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                    {/* Left Column: Accordion Form (Strict Flow) */}
                    <div className="lg:col-span-7 space-y-4">

                        {/* 1. Contact Info */}
                        <div className={cn(
                            "bg-white rounded-[2.5rem] px-10 border-2 transition-all duration-500",
                            step === 1 ? "border-maroon shadow-2xl shadow-maroon/5 ring-1 ring-maroon/5" : "border-slate/5 opacity-80"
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
                                        <div className="pb-10 space-y-6">
                                            <div className="p-8 bg-slate/[0.02] border border-slate/5 rounded-[2rem] flex items-center gap-6">
                                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-maroon shadow-sm border border-slate/5">
                                                    <Briefcase size={28} />
                                                </div>
                                                <div>
                                                    <p className="text-xl font-heading font-bold text-slate uppercase tracking-wider">{user?.name}</p>
                                                    <p className="text-xs font-bold text-slate/40 tracking-widest uppercase mt-1">{user?.email}</p>
                                                </div>
                                                <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center ml-auto">
                                                    <CheckCircle2 size={24} />
                                                </div>
                                            </div>
                                            <Button
                                                onClick={() => setStep(2)}
                                                className="w-full h-16 bg-[#1A1A1A] border border-gold/20 text-white rounded-2xl text-xs font-black uppercase tracking-[0.3em] hover:bg-maroon transition-all shadow-xl shadow-black/20"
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
                            "bg-white rounded-[2.5rem] px-10 border-2 transition-all duration-500",
                            step === 2 ? "border-maroon shadow-2xl shadow-maroon/5 ring-1 ring-maroon/5" : "border-slate/5 opacity-80",
                            step < 2 && "grayscale pointer-events-none"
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
                                        <div className="pb-10 space-y-8">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {user?.addresses.map((addr, i) => (
                                                    <CompactAddressCard
                                                        key={addr.id || i}
                                                        address={addr}
                                                        selected={selectedAddress?.id === addr.id}
                                                        onSelect={() => setSelectedAddress(addr)}
                                                    />
                                                ))}
                                                <button onClick={() => router.push('/profile?tab=addresses')} className="p-6 rounded-2xl border-2 border-dashed border-slate/20 flex flex-col items-center justify-center gap-3 hover:border-maroon/40 hover:bg-slate/[0.02] transition-all min-h-[100px] group">
                                                    <Plus size={20} className="text-slate/30 group-hover:text-maroon transition-colors" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate/40 group-hover:text-maroon transition-colors">Add New Address</span>
                                                </button>
                                            </div>
                                            <Button
                                                onClick={() => selectedAddress ? setStep(3) : toast.error("Select an address")}
                                                className="w-full h-16 bg-[#1A1A1A] border border-gold/20 text-white rounded-2xl text-xs font-black uppercase tracking-[0.3em] hover:bg-maroon transition-all shadow-xl shadow-black/20"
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
                            "bg-white rounded-[2.5rem] px-10 border-2 transition-all duration-500",
                            step === 3 ? "border-maroon shadow-2xl shadow-maroon/5 ring-1 ring-maroon/5" : "border-slate/5 opacity-80",
                            step < 3 && "grayscale pointer-events-none"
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
                                        <div className="pb-10 space-y-8">
                                            {paymentError && (
                                                <div className="p-6 bg-red-50 border border-red-100 rounded-[1.5rem] text-center mb-6 animate-pulse">
                                                    <p className="text-xs font-black text-red-600 uppercase tracking-widest">Transaction Failed</p>
                                                    <p className="text-[10px] text-red-500 mt-2 font-medium">Gateway rejected the transaction. Please verify details or try Cash on Delivery.</p>
                                                </div>
                                            )}

                                            <div className="flex gap-4">
                                                <PaymentOption id="card" name="Card" icon={CreditCard} selected={paymentMethod === 'card'} onSelect={() => setPaymentMethod('card')} />
                                                <PaymentOption id="upi" name="UPI" icon={QrCode} selected={paymentMethod === 'upi'} onSelect={() => setPaymentMethod('upi')} />
                                                <PaymentOption id="cod" name="COD" icon={Truck} selected={paymentMethod === 'cod'} onSelect={() => setPaymentMethod('cod')} />
                                            </div>

                                            {/* Dynamic Payment Input */}
                                            <div className="bg-slate/[0.02] rounded-[2rem] p-8 min-h-[180px] flex flex-col justify-center border border-slate/5">
                                                {paymentMethod === 'card' && (
                                                    <div className="space-y-4 animate-in fade-in zoom-in duration-500">
                                                        <Input placeholder="Card Number" className="bg-white border-none h-14 text-sm font-black tracking-widest shadow-sm rounded-xl px-6" />
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <Input placeholder="MM/YY" className="bg-white border-none h-14 text-sm font-black tracking-widest text-center shadow-sm rounded-xl" />
                                                            <Input placeholder="CVC" className="bg-white border-none h-14 text-sm font-black tracking-widest text-center shadow-sm rounded-xl" />
                                                        </div>
                                                    </div>
                                                )}
                                                {paymentMethod === 'upi' && (
                                                    <div className="text-center space-y-4 animate-in fade-in zoom-in duration-500">
                                                        <div className="w-32 h-32 bg-white mx-auto rounded-2xl p-3 shadow-lg border border-slate/5">
                                                            <Image
                                                                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=unique-t@okaxis&pn=UniqueT&am=${grandTotal}.00&cu=INR&tr=ORDER${Date.now()}`)}`}
                                                                alt="QR"
                                                                width={120}
                                                                height={120}
                                                                className="w-full h-full object-contain"
                                                            />
                                                        </div>
                                                        <p className="text-xs font-black uppercase text-slate tracking-widest">Scan to Pay <span className="text-maroon">₹{grandTotal.toLocaleString()}</span></p>
                                                    </div>
                                                )}
                                                {paymentMethod === 'cod' && (
                                                    <div className="text-center animate-in fade-in zoom-in duration-500 py-4">
                                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md text-maroon">
                                                            <Truck size={32} />
                                                        </div>
                                                        <p className="text-xs font-black uppercase text-slate tracking-widest">Pay upon delivery</p>
                                                        <p className="text-[10px] text-slate/40 mt-2 font-medium">A small verification call or SMS may be sent to you.</p>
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
                        <div className="bg-white rounded-[3rem] p-10 sticky top-32 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border-2 border-slate/5 overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-maroon/[0.02] rounded-full blur-3xl -mr-16 -mt-16" />
                            <h3 className="text-3xl font-heading font-black text-maroon uppercase tracking-tight mb-10">Overview</h3>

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

                            <div className="flex justify-between items-baseline mt-10 pt-10 border-t-2 border-slate/5">
                                <span className="text-sm font-black uppercase tracking-[0.4em] text-slate/30">Total</span>
                                <span className="text-6xl font-heading font-black tracking-tighter text-slate">₹{grandTotal.toLocaleString()}</span>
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
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate/5 shadow-[0_-15px_50px_rgba(0,0,0,0.1)] p-6 z-50 rounded-t-[2.5rem] font-sans">
                <div
                    onClick={() => setIsMobileSummaryOpen(!isMobileSummaryOpen)}
                    className="flex items-center justify-center gap-2 mb-4 cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
                >
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate">View Order Summary</span>
                    <ChevronDown size={14} className={cn("transition-transform text-maroon", isMobileSummaryOpen ? "rotate-180" : "rotate-0")} />
                </div>

                {/* Collapsible Mobile Summary Content */}
                <AnimatePresence>
                    {isMobileSummaryOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mb-6 border-b border-slate/10 pb-6"
                        >
                            <div className="space-y-3">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate/40">
                                    <span>Subtotal</span>
                                    <span className="text-slate">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate/40">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-green-600" : "text-slate"}>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex gap-6 items-center">
                    <div className="flex-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate/30 mb-1">Total</p>
                        <p className="text-3xl font-heading font-black text-slate tracking-tighter leading-none">₹{grandTotal.toLocaleString()}</p>
                    </div>
                    <Button
                        onClick={handlePlaceOrder}
                        disabled={loading || step < 3}
                        className={cn(
                            "flex-[2] h-16 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-lg transition-all",
                            step < 3 ? "bg-slate/10 text-slate/30" : "bg-slate text-white shadow-slate/20"
                        )}
                    >
                        {loading ? <Loader2 className="animate-spin" /> : (step < 3 ? "Complete Steps" : "Secure Pay")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
