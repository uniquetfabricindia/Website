"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";
import { Minus, Plus, Trash2, ArrowRight, Tag, Truck, ShieldCheck, X, ShoppingBag, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { MOCK_PRODUCTS } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguageStore } from "@/store/useLanguageStore";
import { cn } from "@/lib/utils";
import { BackButton } from "@/components/global/BackButton";

const COUPONS = [
    { code: "FIRST100", type: "FLAT", value: 100, min: 0 },
    { code: "UNIQUE10", type: "PERCENT", value: 10, min: 0 },
    { code: "ARCHIVE20", type: "PERCENT", value: 20, min: 5000 },
    { code: "LUXE500", type: "FLAT", value: 500, min: 3000 },
    { code: "STEAL15", type: "PERCENT", value: 15, min: 0 },
    { code: "BOUTIQUE25", type: "PERCENT", value: 25, min: 10000 },
    { code: "MAROON", type: "FLAT", value: 200, min: 1500 },
    { code: "STUDENT10", type: "PERCENT", value: 10, min: 0 },
    { code: "WELCOME", type: "PERCENT", value: 5, min: 0 },
    { code: "FREESHIP", type: "SHIPPING", value: 0, min: 0 },
];

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, updateSize, updateColor, total, appliedCoupon, setAppliedCoupon, clearCart } = useCartStore();
    const { t } = useLanguageStore();
    const [couponCode, setCouponCode] = useState("");
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const subtotal = total();
    const isFreeShipCoupon = appliedCoupon?.type === "SHIPPING";
    const shipping = (subtotal > 999 || isFreeShipCoupon) ? 0 : 100;

    let discountAmount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === "FLAT") discountAmount = appliedCoupon.value;
        if (appliedCoupon.type === "PERCENT") discountAmount = (subtotal * appliedCoupon.value) / 100;
    }

    const orderTotal = Math.max(0, subtotal + shipping - discountAmount);
    const freeShippingThreshold = 999;
    const progressToFreeShip = Math.min(100, (subtotal / freeShippingThreshold) * 100);

    const handleApplyCoupon = () => {
        const found = COUPONS.find(c => c.code.toUpperCase() === couponCode.toUpperCase());
        if (found) {
            if (subtotal >= found.min) {
                setAppliedCoupon(found);
                toast.success(`Coupon "${found.code}" applied!`);
            } else {
                toast.error(`Order must be at least ₹${found.min} for this code.`);
            }
        } else {
            toast.error("Invalid archival code.");
        }
    };

    const handleUpdateQty = (id: string, size: string, color: string, newQty: number) => {
        if (newQty < 1) return;
        updateQuantity(id, size, color, newQty);
    };

    const complementary = MOCK_PRODUCTS.filter(p => !cart.find(c => c.id === p.id)).sort((a, b) => b.rating - a.rating).slice(0, 4);

    if (cart.length === 0) {
        return (
            <div className="bg-[#FDFBF7] min-h-screen pt-48 pb-32 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Subtle Grid Background */}
                <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="container mx-auto px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10">
                    <div className="relative w-48 h-48 mx-auto mb-16">
                        <div className="absolute inset-0 bg-maroon/5 rounded-full blur-3xl animate-pulse" />
                        <div className="relative w-full h-full bg-white border-2 border-slate/5 rounded-full flex items-center justify-center shadow-2xl">
                            <ShoppingBag size={80} className="text-maroon/20" strokeWidth={1} />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase mb-8 tracking-tighter text-slate leading-none">{t('cart_empty_title')}</h2>
                    <p className="text-slate/40 text-[11px] uppercase tracking-[0.4em] font-black max-w-lg mx-auto mb-20 leading-relaxed text-center">{t('cart_empty_desc')}</p>

                    <Link href="/shop/all">
                        <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-maroon rounded-full px-20 h-24 text-[12px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl hover:scale-105 active:scale-95 group relative overflow-hidden">
                            <span className="relative z-10">{t('cart_recommence')}</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        </Button>
                    </Link>

                    <div className="mt-40 pt-24 border-t-2 border-slate/5 w-full max-w-7xl mx-auto">
                        <span className="text-maroon font-black tracking-[0.6em] uppercase text-[11px] mb-16 block opacity-40">Trending Archives</span>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                            {complementary.map(p => (
                                <Link href={`/product/${p.id}`} key={p.id} className="group text-left p-2">
                                    <div className="aspect-[3/4] relative overflow-hidden rounded-[3rem] bg-white mb-8 shadow-xl shadow-slate/5 group-hover:shadow-3xl transition-all duration-700 border border-slate/5">
                                        <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/50">
                                            <span className="text-[10px] font-black tracking-[0.2em] text-maroon uppercase">Gem</span>
                                        </div>
                                    </div>
                                    <h3 className="font-heading text-xl font-black uppercase tracking-tight text-slate mb-2 group-hover:text-maroon transition-colors">{p.name}</h3>
                                    <span className="text-sm font-black text-maroon tracking-wider">₹{p.price.toLocaleString()}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!isMounted) return null;

    return (
        <div className="bg-[#FDFBF7] min-h-screen pt-28 pb-32 relative font-sans overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 lg:px-12 max-w-[1600px] relative z-10">
                <div className="flex justify-start mb-8 lg:mb-12">
                    <BackButton />
                </div>

                <div className="flex flex-col lg:flex-row justify-between items-end mb-16 lg:mb-24 gap-12">
                    <div className="space-y-4">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] block opacity-60">Shopping Bag</span>
                        <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-slate leading-[0.8] flex items-center gap-6">
                            {t('cart_repository')}
                            <div className="relative flex items-center justify-center w-12 h-12 md:w-20 md:h-20 transform translate-y-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-maroon/20 animate-ping opacity-75 duration-1000"></span>
                                <span className="relative inline-flex items-center justify-center rounded-full h-full w-full bg-maroon text-white text-2xl md:text-4xl font-heading font-black shadow-2xl ring-4 ring-maroon/10">
                                    {cart.length}
                                </span>
                            </div>
                        </h1>
                    </div>

                    {subtotal < freeShippingThreshold && (
                        <div className="w-full lg:max-w-md bg-white border-2 border-slate/5 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-right-8 duration-1000">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-maroon">Logistics Milestone</span>
                                <Truck className="w-5 h-5 text-slate/20" />
                            </div>
                            <p className="text-[11px] font-bold text-slate uppercase tracking-widest mb-6 leading-relaxed">
                                Unlocking complimentary delivery in <span className="text-maroon font-black">₹{freeShippingThreshold - subtotal}</span>
                            </p>
                            <div className="h-2 w-full bg-slate/5 rounded-full overflow-hidden p-0.5 border border-slate/5">
                                <div className="h-full bg-maroon rounded-full transition-all duration-1000 shadow-lg shadow-maroon/20" style={{ width: `${progressToFreeShip}%` }} />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col xl:flex-row gap-20">
                    {/* Cart Items */}
                    <div className="flex-1 space-y-12">
                        <div className="hidden md:grid grid-cols-12 gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate/20 border-b-2 border-slate/5 pb-8">
                            <div className="col-span-6 flex items-center gap-6">
                                Piece
                                {cart.length > 0 && (
                                    <button
                                        onClick={() => {
                                            clearCart();
                                            toast.error(t('cart_clear'));
                                        }}
                                        className="ml-auto flex items-center gap-2 border border-maroon/10 text-maroon/40 px-5 py-2 rounded-full hover:bg-maroon hover:text-white hover:border-maroon transition-all duration-500 normal-case tracking-[0.3em] font-black text-[9px] group"
                                    >
                                        <Trash2 size={12} className="group-hover:scale-110 transition-transform" />
                                        [ Clear Bag ]
                                    </button>
                                )}
                            </div>
                            <div className="col-span-2 text-center">Size</div>
                            <div className="col-span-2 text-center">Qty</div>
                            <div className="col-span-2 text-right">Total</div>
                        </div>

                        {cart.map((item, idx) => (
                            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-center group animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="md:col-span-6 flex gap-8 items-center bg-white border-2 border-slate/5 p-6 md:p-0 rounded-[3rem] md:rounded-none md:bg-transparent md:border-none shadow-xl shadow-slate/5 md:shadow-none transition-all hover:translate-x-2">
                                    <div className="relative w-32 md:w-44 aspect-[3/4] flex-shrink-0 bg-white rounded-[2.5rem] overflow-hidden group/img shadow-2xl border border-slate/5">
                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <Link href={`/product/${item.id}`} className="absolute inset-0 bg-maroon/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="space-y-5 flex-1 p-2">
                                        <div className="flex flex-col gap-2">
                                            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-maroon/60">{item.category}</span>
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="font-heading text-xl md:text-2xl font-black uppercase tracking-tighter text-slate leading-none hover:text-maroon transition-colors">{item.name}</h3>
                                            </Link>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-4 h-4 rounded-full border-2 border-white shadow-lg ring-1 ring-slate/10" style={{ backgroundColor: item.selectedColor }} />
                                            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-slate/40">{item.selectedColor === "#000000" ? "Noir" : "Blanc"}</span>
                                        </div>

                                        <button
                                            onClick={() => {
                                                removeFromCart(item.id, item.selectedSize, item.selectedColor);
                                                toast.error("Piece removed from curation.");
                                            }}
                                            className="flex items-center gap-2 text-slate/20 hover:text-maroon transition-all group/trash -ml-1 border-none bg-transparent cursor-pointer"
                                        >
                                            <Trash2 className="w-3 h-3 group-hover/trash:scale-110" />
                                            <span className="text-[9px] uppercase tracking-[0.3em] font-black">Remove</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="hidden md:flex md:col-span-2 flex-row items-center justify-center gap-3">
                                    <Select
                                        defaultValue={item.selectedSize}
                                        onValueChange={(val) => updateSize(item.id, item.selectedSize, item.selectedColor, val)}
                                    >
                                        <SelectTrigger className="w-24 bg-white border-2 border-slate/5 focus:ring-0 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] h-12 shadow-lg shadow-slate/5 transition-all hover:border-maroon/20 text-center">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-2 border-slate/5 rounded-[2rem] p-2 shadow-2xl z-50">
                                            {item.sizes.map(s => (
                                                <SelectItem
                                                    key={s}
                                                    value={s}
                                                    className="text-[11px] font-black uppercase tracking-widest py-3 rounded-xl cursor-pointer focus:bg-maroon focus:text-white"
                                                >
                                                    {s}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center">
                                    <div className="flex items-center bg-white border-2 border-slate/5 rounded-2xl p-1.5 shadow-lg shadow-slate/5">
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                            className="w-9 h-9 flex items-center justify-center text-slate/30 hover:text-maroon transition-all disabled:opacity-20 border-none bg-transparent cursor-pointer"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus size={12} strokeWidth={4} />
                                        </button>
                                        <span className="font-heading font-black text-lg w-10 text-center text-slate">{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                            className="w-9 h-9 flex items-center justify-center text-slate/30 hover:text-maroon transition-all border-none bg-transparent cursor-pointer"
                                        >
                                            <Plus size={12} strokeWidth={4} />
                                        </button>
                                    </div>
                                </div>

                                <div className="hidden md:block md:col-span-2 text-right">
                                    <p className="font-heading font-black text-2xl text-slate tracking-tighter">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}

                        <div className="pt-20 border-t-2 border-slate/5 mb-20">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-12 block opacity-60">Complete The Look</span>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                {complementary.map(p => (
                                    <Link href={`/product/${p.id}`} key={p.id} className="group">
                                        <div className="aspect-[3/4] relative overflow-hidden rounded-[2.5rem] bg-white mb-4 group-hover:shadow-2xl transition-all duration-700 border border-slate/5">
                                            <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        </div>
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate truncate mb-1">{p.name}</h4>
                                        <span className="text-[10px] font-black text-maroon tracking-widest">₹{p.price.toLocaleString()}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="w-full xl:w-[450px]">
                        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] sticky top-32 border-2 border-slate/5 relative overflow-hidden">
                            {/* Accent Grains/Glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-maroon/[0.03] rounded-full blur-3xl -mr-16 -mt-16" />

                            <h3 className="text-3xl font-heading font-black uppercase tracking-tight text-maroon mb-12 text-center">
                                Order Summary
                            </h3>

                            {/* Coupon Input */}
                            <div className="mb-12 group relative z-10">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate/30 mb-4 block ml-1 text-center">Access Code</span>
                                <div className="flex gap-3 relative">
                                    <div className="flex-1 relative">
                                        <Tag className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon/30" />
                                        <input
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="ENTER CODE"
                                            className="w-full bg-slate/5 border-2 border-transparent outline-none text-[11px] font-black uppercase tracking-[0.2em] text-slate placeholder:text-slate/20 pl-14 pr-6 py-5 rounded-2xl focus:border-maroon/20 focus:bg-white transition-all shadow-inner"
                                        />
                                    </div>
                                    <Button
                                        onClick={handleApplyCoupon}
                                        className="bg-slate text-white hover:bg-maroon rounded-2xl px-8 h-auto transition-all text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95"
                                    >
                                        Apply
                                    </Button>
                                </div>
                                {appliedCoupon && (
                                    <div className="mt-6 flex justify-between items-center px-6 py-4 bg-green-50 rounded-2xl animate-in fade-in slide-in-from-top-4 border-2 border-green-100/50">
                                        <div className="flex flex-col">
                                            <span className="text-[11px] font-black uppercase text-green-800 tracking-wider">Applied: {appliedCoupon.code}</span>
                                            <span className="text-[9px] font-bold uppercase text-green-600/70 tracking-[0.2em]">Privilege Unlocked</span>
                                        </div>
                                        <button onClick={() => setAppliedCoupon(null)} className="text-green-700 hover:text-red-500 bg-white p-1.5 rounded-full shadow-md hover:shadow-lg transition-all border-none cursor-pointer"><X className="w-3 h-3" /></button>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6 mb-12 relative border-t-2 border-slate/5 pt-10">
                                <div className="flex justify-between items-center text-[12px] font-black text-slate/40 uppercase tracking-[0.3em]">
                                    <span>Subtotal</span>
                                    <span className="text-slate tracking-tighter text-lg">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-[12px] font-black text-slate/40 uppercase tracking-[0.3em]">
                                    <span>Logistics</span>
                                    <span className={cn("tracking-tighter text-lg", shipping === 0 ? "text-green-600" : "text-slate")}>
                                        {shipping === 0 ? "FREE" : `₹${shipping}`}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between items-center text-[11px] font-black text-green-600 uppercase tracking-[0.3em] bg-green-50/50 p-3 rounded-2xl -mx-2">
                                        <span>Reduction</span>
                                        <span className="tracking-tighter text-lg">−₹{discountAmount.toLocaleString()}</span>
                                    </div>
                                )}

                                {/* Dashed Divider */}
                                <div className="border-t-2 border-dashed border-slate/10 my-8" />

                                <div className="flex justify-between items-baseline">
                                    <div className="space-y-2">
                                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate/20 block">Final Value</span>
                                        <span className="text-6xl font-heading font-black text-slate tracking-tighter leading-none">₹{orderTotal.toLocaleString()}</span>
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate/20">Tax Incl.</span>
                                </div>
                            </div>

                            <Link href="/checkout">
                                <Button className="w-full py-10 bg-[#1A1A1A] border border-gold/20 text-white hover:bg-maroon rounded-3xl text-[12px] font-black uppercase tracking-[0.4em] transition-all shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden group">
                                    <span className="relative z-10 flex items-center justify-center gap-6">Confirm Order <ArrowRight size={18} className="group-hover:translate-x-3 transition-transform duration-500" /></span>
                                    {/* Shine Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </Button>
                            </Link>

                            <div className="mt-12 flex justify-center">
                                <div className="flex items-center gap-4 text-slate/20 px-8 py-3 rounded-2xl bg-slate/5 border border-slate/5">
                                    <Lock className="w-4 h-4" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] leading-none pt-0.5">Secured Transaction</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
