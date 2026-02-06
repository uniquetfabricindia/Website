"use client";
import React, { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import Image from "next/image";
import { CheckCircle2, Loader2, CreditCard, Landmark, Wallet, Truck, ArrowLeft, ShieldCheck, Zap, Home, Briefcase, MapPin, QrCode, Download, ReceiptText, Plus } from "lucide-react";
import { useOrderStore, Order } from "@/store/useOrderStore";
import { Address } from "@/types";
import ArchivalInvoice from "@/components/shop/ArchivalInvoice";

export default function CheckoutPage() {
    const { isAuthenticated, user } = useAuthStore();
    const { cart, total, clearCart, appliedCoupon } = useCartStore();
    const { addOrder } = useOrderStore();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(user?.addresses?.[0] || null);

    const handlePrintInvoice = () => {
        setTimeout(() => {
            window.print();
        }, 300);
    };

    useEffect(() => {
        if (!isAuthenticated) {
            toast.error("Please login to checkout");
            router.push("/login?redirect=/checkout");
        }
    }, [isAuthenticated, router, user]);

    const subtotal = total();
    const isFreeShipCoupon = appliedCoupon?.type === "SHIPPING";
    const shipping = (subtotal > 999 || isFreeShipCoupon) ? 0 : 100;

    let discountAmount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === "FLAT") discountAmount = appliedCoupon.value;
        if (appliedCoupon.type === "PERCENT") discountAmount = (subtotal * appliedCoupon.value) / 100;
    }

    const orderTotal = Math.max(0, subtotal + shipping - discountAmount);

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAddress) {
            toast.error("Please select a delivery destination.");
            return;
        }
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 3000));

        const orderId = `ARC-${Math.floor(10000 + Math.random() * 90000)}`;
        const trackingNumber = `TRK-${Math.floor(100000000 + Math.random() * 900000000)}`;

        const newOrder: Order = {
            id: orderId,
            items: [...cart],
            total: orderTotal,
            status: 'Confirmed',
            date: new Date().toISOString().split('T')[0],
            trackingNumber: trackingNumber,
            address: selectedAddress,
            paymentMethod: paymentMethod as any,
            paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
            statusHistory: [
                { status: 'Confirmed', date: new Date().toLocaleString(), message: 'Piece authenticated and archival record created.' }
            ]
        };

        addOrder(newOrder);
        setPlacedOrder(newOrder);
        setLoading(false);
        setOrderPlaced(true);
        clearCart();
        toast.success(`Curation Authenticated: ${orderId}`);
    };

    if (!isAuthenticated) return null;

    if (orderPlaced && placedOrder) {
        return (
            <div className="bg-cream/20 min-h-screen py-40 px-6">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-[4rem] border border-slate/5 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] p-12 md:p-24 text-center animate-in fade-in zoom-in duration-1000">
                        <div className="w-24 h-24 bg-maroon rounded-full flex items-center justify-center mx-auto mb-12 shadow-[0_0_40px_rgba(128,0,0,0.2)]">
                            <CheckCircle2 size={48} className="text-cream" />
                        </div>
                        <span className="text-maroon font-black tracking-[1em] uppercase text-[11px] mb-6 block">Authentication Complete</span>
                        <h1 className="text-5xl md:text-8xl font-body font-light text-slate uppercase mb-10 tracking-tight leading-none italic">
                            Curation <span className="text-maroon not-italic font-bold">Confirmed</span>
                        </h1>
                        <p className="text-slate/40 text-sm md:text-lg font-body mb-12 max-w-xl mx-auto leading-relaxed">
                            Your archival selection <span className="font-bold text-slate">#{placedOrder.id}</span> has been successfully authenticated and queued for specialized delivery to <span className="text-maroon font-bold">{placedOrder.address.label}</span>.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-2xl mx-auto">
                            <div className="bg-slate/5 p-8 rounded-3xl text-left">
                                <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-4 block">Tracking Protocol</span>
                                <p className="text-xl font-black text-slate tracking-tight mb-2">{placedOrder.trackingNumber}</p>
                                <p className="text-[9px] uppercase tracking-widest font-bold text-slate/30">Secured Archival Logistics</p>
                            </div>
                            <div className="bg-slate/5 p-8 rounded-3xl text-left border-2 border-maroon/20">
                                <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-4 block">Delivery Window</span>
                                <p className="text-xl font-black text-slate tracking-tight mb-2">2-4 Business Days</p>
                                <p className="text-[9px] uppercase tracking-widest font-bold text-slate/30">Priority Archival Shipping</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Button onClick={() => router.push(`/profile?tab=orders`)} className="h-20 px-12 rounded-[2rem] bg-slate text-cream font-black uppercase tracking-[0.4em] hover:bg-maroon transition-all shadow-xl group">
                                <span className="relative z-10 flex items-center gap-3">Track Curation <Zap size={14} className="group-hover:scale-125 transition-transform" /></span>
                            </Button>
                            <Button onClick={handlePrintInvoice} variant="ghost" className="h-20 px-12 rounded-[2rem] border-2 border-slate/5 text-slate font-black uppercase tracking-[0.4em] hover:bg-slate/5 transition-all flex items-center gap-4">
                                <Download size={16} /> Get Invoice
                            </Button>
                        </div>
                        <ArchivalInvoice order={placedOrder} />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-cream/20 min-h-screen pt-48 pb-32">
            <div className="container mx-auto px-6">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-4 text-slate/40 hover:text-maroon transition-all mb-16 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
                    <span className="text-[10px] uppercase tracking-[0.5em] font-black">Adjust Selection</span>
                </button>

                <div className="flex flex-col lg:flex-row gap-24">
                    {/* Forms */}
                    <div className="flex-1">
                        <div className="mb-20">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-6 block">Order Authentication</span>
                            <h1 className="text-5xl md:text-8xl font-body font-light uppercase text-slate tracking-tight italic">
                                Secure <span className="text-maroon not-italic font-bold">Protocol</span>
                            </h1>
                        </div>

                        <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-24">
                            {/* Contact Verification */}
                            <section>
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="w-12 h-12 rounded-2xl bg-slate/5 flex items-center justify-center text-maroon font-black text-sm">01</div>
                                    <h2 className="text-xl font-black uppercase tracking-widest text-slate">Curator Authentication</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3 p-8 bg-white border border-slate/5 rounded-[2rem] shadow-sm">
                                        <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30">Archival Name</Label>
                                        <p className="text-xl font-black text-slate uppercase tracking-tight">{user?.name}</p>
                                    </div>
                                    <div className="space-y-3 p-8 bg-white border border-slate/5 rounded-[2rem] shadow-sm">
                                        <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30">Verified Identity</Label>
                                        <p className="text-xl font-black text-slate lowercase tracking-tight">{user?.email}</p>
                                    </div>
                                </div>
                            </section>

                            {/* Shipping Repository Selection */}
                            <section>
                                <div className="flex items-center justify-between mb-10">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-slate/5 flex items-center justify-center text-maroon font-black text-sm">02</div>
                                        <h2 className="text-xl font-black uppercase tracking-widest text-slate">Archival Destination</h2>
                                    </div>
                                    <Button onClick={() => router.push('/profile?tab=addresses')} variant="ghost" className="text-[9px] font-black uppercase tracking-widest text-maroon flex items-center gap-2">
                                        <Plus size={12} /> Manage Addresses
                                    </Button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {user?.addresses.map((addr) => (
                                        <button
                                            key={addr.id}
                                            type="button"
                                            onClick={() => setSelectedAddress(addr)}
                                            className={`relative p-8 rounded-[2.5rem] border-2 text-left transition-all ${selectedAddress?.id === addr.id
                                                ? 'border-maroon bg-white shadow-2xl scale-[1.02]'
                                                : 'border-slate/5 bg-slate/5 hover:bg-white hover:border-slate/10'
                                                }`}
                                        >
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-3 rounded-2xl ${selectedAddress?.id === addr.id ? 'bg-maroon text-cream' : 'bg-slate/10 text-slate/40'}`}>
                                                        {addr.label === 'Home' ? <Home size={16} /> : addr.label === 'Work' ? <Briefcase size={16} /> : <MapPin size={16} />}
                                                    </div>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest ${selectedAddress?.id === addr.id ? 'text-maroon' : 'text-slate/40'}`}>{addr.label}</span>
                                                </div>
                                                {selectedAddress?.id === addr.id && <CheckCircle2 className="w-5 h-5 text-maroon" />}
                                            </div>
                                            <h4 className="font-black text-slate uppercase tracking-tight mb-2">{addr.name}</h4>
                                            <p className="text-[11px] text-slate/40 font-bold uppercase leading-relaxed line-clamp-2">{addr.street}, {addr.city}</p>
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* Payment Protocol Selection */}
                            <section>
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="w-12 h-12 rounded-2xl bg-slate/5 flex items-center justify-center text-maroon font-black text-sm">03</div>
                                    <h2 className="text-xl font-black uppercase tracking-widest text-slate">Payment Curation</h2>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                                    {[
                                        { id: 'card', name: 'Credit Card', icon: CreditCard },
                                        { id: 'upi', name: 'UPI / QR', icon: QrCode },
                                        { id: 'cod', name: 'Archival COD', icon: Truck },
                                        { id: 'bank', name: 'Elite Transfer', icon: Landmark }
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => setPaymentMethod(m.id)}
                                            className={`p-10 rounded-3xl border-2 transition-all flex flex-col items-center gap-6 ${paymentMethod === m.id
                                                ? 'border-maroon bg-white shadow-2xl scale-105'
                                                : 'border-slate/5 bg-slate/5 hover:border-slate/20 hover:bg-white'
                                                }`}
                                        >
                                            <m.icon className={`w-8 h-8 ${paymentMethod === m.id ? 'text-maroon' : 'text-slate/20'}`} />
                                            <span className={`text-[9px] font-black uppercase tracking-widest text-center ${paymentMethod === m.id ? 'text-slate' : 'text-slate/40'}`}>{m.name}</span>
                                        </button>
                                    ))}
                                </div>

                                {/* Dynamic Payment Content */}
                                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                                    {paymentMethod === 'upi' && (
                                        <div className="p-12 bg-white border border-slate/5 rounded-[3.5rem] shadow-xl text-center space-y-8">
                                            <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] block">UPI Archival Authentication</span>
                                            <div className="w-48 h-48 bg-slate/5 rounded-3xl mx-auto flex items-center justify-center border-4 border-dashed border-slate/10 p-4">
                                                <div className="relative w-full h-full bg-slate flex items-center justify-center rounded-2xl overflow-hidden group">
                                                    <QrCode size={120} className="text-cream opacity-20 group-hover:scale-110 transition-transform duration-700" />
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <span className="text-[10px] font-black text-cream uppercase tracking-widest border border-cream/20 px-4 py-2 rounded-full backdrop-blur-sm">Scan to Authenticate</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <p className="text-2xl font-black text-slate tracking-tight">₹{orderTotal.toLocaleString()}</p>
                                                <p className="text-[10px] font-bold text-slate/30 uppercase tracking-widest">Awaiting Specialized Signal...</p>
                                            </div>
                                        </div>
                                    )}

                                    {paymentMethod === 'card' && (
                                        <div className="p-12 bg-white border border-slate/5 rounded-[3.5rem] shadow-xl space-y-10">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                <div className="space-y-4 text-left">
                                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Cardholder</Label>
                                                    <Input placeholder="HARSH GUPTA" className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-4 text-left">
                                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Archival Number</Label>
                                                    <Input placeholder="0000 0000 0000 0000" className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-4 text-left">
                                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Expiry</Label>
                                                    <Input placeholder="MM / YY" className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon text-center" />
                                                </div>
                                                <div className="space-y-4 text-left">
                                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Secret Code</Label>
                                                    <Input placeholder="CVC" className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon text-center" />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {paymentMethod === 'cod' && (
                                        <div className="p-12 bg-white border border-slate/5 rounded-[3.5rem] shadow-xl text-center space-y-6">
                                            <Truck className="w-12 h-12 text-maroon mx-auto mb-4" />
                                            <h4 className="text-xl font-black text-slate uppercase tracking-tight">Custodial Collection confirmed</h4>
                                            <p className="text-[11px] text-slate/40 max-w-sm mx-auto font-bold uppercase leading-relaxed tracking-widest">You will authenticate this curation with cash upon physical delivery via our premium logistics partner.</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        </form>
                    </div>

                    {/* Order Side Summary */}
                    <div className="w-full lg:w-[480px]">
                        <div className="bg-slate border border-slate/5 rounded-[4rem] p-12 sticky top-32 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] text-cream">
                            <h3 className="text-2xl font-body font-light uppercase tracking-widest mb-12 flex items-center justify-between">
                                Final <span className="text-maroon italic">Curation</span>
                                <span className="bg-cream/10 px-4 py-2 rounded-full text-[9px] font-black tracking-widest text-maroon">{cart.reduce((a, b) => a + b.quantity, 0)} PIECES</span>
                            </h3>

                            <div className="max-h-96 overflow-y-auto mb-12 space-y-10 pr-4 scrollbar-thin scrollbar-thumb-white/10">
                                {cart.map((item) => (
                                    <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 items-center">
                                        <div className="relative w-20 aspect-[3/4] bg-cream/5 rounded-[1.5rem] overflow-hidden flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                            <span className="absolute bottom-2 right-2 bg-maroon text-cream text-[9px] font-black w-6 h-6 flex items-center justify-center rounded-lg">{item.quantity}</span>
                                        </div>
                                        <div className="flex-1 space-y-2 text-left">
                                            <h4 className="text-[11px] font-bold uppercase tracking-widest leading-tight line-clamp-2">{item.name}</h4>
                                            <span className="text-[9px] uppercase tracking-widest font-bold text-cream/40 px-3 py-1 bg-cream/5 rounded-full inline-block">{item.selectedSize}</span>
                                        </div>
                                        <p className="font-black text-cream">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-6 pt-10 border-t border-white/5 mb-12">
                                <div className="flex justify-between text-[11px] font-bold text-cream/30 uppercase tracking-[0.2em]">
                                    <span>Curation Value</span>
                                    <span className="text-cream font-black">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-bold text-cream/30 uppercase tracking-[0.2em]">
                                    <span>Specialized Delivery</span>
                                    <span className={`font-black ${shipping === 0 ? 'text-green-400 italic' : 'text-cream'}`}>
                                        {shipping === 0 ? "Complimentary" : `₹${shipping}`}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-[11px] font-bold text-green-400 uppercase tracking-[0.2em]">
                                        <span>Archival Reduction</span>
                                        <span className="font-black">−₹{discountAmount.toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="pt-8 border-t border-white/5 flex justify-between items-end">
                                    <div className="space-y-2 text-left">
                                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-maroon block">Final Valuation</span>
                                        <span className="text-5xl font-black text-cream leading-none tracking-tighter">₹{orderTotal.toLocaleString()}</span>
                                    </div>
                                    <ShieldCheck className="w-8 h-8 text-maroon" />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                form="checkout-form"
                                disabled={loading}
                                className="w-full h-24 bg-maroon text-cream hover:bg-cream hover:text-maroon rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.4em] transition-all shadow-[0_20px_40px_rgba(128,0,0,0.4)] group relative overflow-hidden"
                            >
                                {loading ? (
                                    <div className="flex items-center gap-4">
                                        <Loader2 className="animate-spin w-5 h-5" />
                                        AUTHENTICATING...
                                    </div>
                                ) : (
                                    <span className="relative z-10 flex items-center justify-center gap-4">Finalize Protocol <ArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-3 transition-transform" /></span>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
