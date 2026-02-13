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
            <div className="bg-cream/20 min-h-screen pt-48 pb-32 flex flex-col items-center justify-center">
                <div className="container mx-auto px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="relative w-40 h-40 mx-auto mb-12">
                        <div className="absolute inset-0 bg-maroon/10 rounded-full blur-3xl animate-pulse" />
                        <div className="relative w-full h-full bg-white/40 backdrop-blur-xl rounded-full border border-white flex items-center justify-center shadow-xl">
                            <ShoppingBag size={64} className="text-maroon/60" strokeWidth={1} />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-body font-light uppercase mb-6 tracking-[0.2em] text-slate">{t('cart_empty_title')}</h2>
                    <p className="text-slate/40 text-[10px] uppercase tracking-[0.3em] font-medium max-w-md mx-auto mb-16 leading-relaxed">{t('cart_empty_desc')}</p>

                    <Link href="/shop/all">
                        <Button size="lg" className="bg-slate text-cream hover:bg-maroon rounded-full px-16 h-20 text-[11px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl hover:scale-105 hover:shadow-maroon/20">
                            {t('cart_recommence')}
                        </Button>
                    </Link>

                    <div className="mt-32 pt-20 border-t border-slate/5 w-full max-w-6xl mx-auto">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-12 block opacity-60">Trending Archives</span>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {complementary.map(p => (
                                <Link href={`/product/${p.id}`} key={p.id} className="group text-left">
                                    <div className="aspect-[3/4] relative overflow-hidden rounded-[2rem] bg-slate/5 mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                                        <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
                                            <span className="text-[9px] font-black tracking-widest text-maroon uppercase">Gem</span>
                                        </div>
                                    </div>
                                    <h3 className="text-[9px] font-bold uppercase tracking-widest text-slate mb-1">{p.name}</h3>
                                    <span className="text-[9px] font-black text-maroon">₹{p.price}</span>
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
        <div className="bg-cream/20 min-h-screen pt-48 pb-32">
            <div className="container mx-auto px-6 lg:px-12 max-w-[1600px]">
                <BackButton className="mb-12" />
                <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
                    <div className="space-y-6">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] block">{t('cart_repository')}</span>
                        <h1 className="text-5xl md:text-8xl font-body font-light uppercase tracking-tight text-slate leading-none flex items-center gap-4">
                            {t('cart_repository')}
                            <div className="relative flex items-center justify-center w-8 h-8 md:w-16 md:h-16 transform translate-y-1">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-maroon/20 animate-ping opacity-75 duration-1000"></span>
                                <span className="relative inline-flex items-center justify-center rounded-full h-full w-full bg-maroon text-cream text-lg md:text-3xl font-black shadow-lg ring-4 ring-maroon/10">
                                    {cart.length}
                                </span>
                            </div>
                        </h1>
                    </div>

                    {subtotal < freeShippingThreshold && (
                        <div className="w-full lg:max-w-md bg-white/60 backdrop-blur-md border border-white/60 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-right-8 duration-1000">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-maroon">Milestone</span>
                                <Truck className="w-5 h-5 text-slate/20" />
                            </div>
                            <p className="text-[10px] font-bold text-slate uppercase tracking-widest mb-6">Unlocking complimentary delivery in <span className="text-maroon">₹{freeShippingThreshold - subtotal}</span></p>
                            <div className="h-1.5 w-full bg-slate/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-maroon via-red-600 to-maroon transition-all duration-1000 shadow-[0_0_12px_rgba(128,0,0,0.4)]" style={{ width: `${progressToFreeShip}%` }} />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col xl:flex-row gap-20">
                    {/* Cart Items */}
                    <div className="flex-1 space-y-10">
                        <div className="hidden md:grid grid-cols-12 gap-6 text-[9px] font-black uppercase tracking-[0.5em] text-slate/30 border-b border-slate/5 pb-6">
                            <div className="col-span-6 flex items-center gap-4">
                                Piece
                                {cart.length > 0 && (
                                    <button
                                        onClick={() => {
                                            clearCart();
                                            toast.error(t('cart_clear'));
                                        }}
                                        className="ml-auto flex items-center gap-2 border border-red-600 text-red-600 px-4 py-2 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 normal-case tracking-widest font-black text-[9px] group"
                                    >
                                        <Trash2 size={12} className="group-hover:animate-bounce" />
                                        [ Clear Bag ]
                                    </button>
                                )}
                            </div>
                            <div className="col-span-2 text-center text-[9px]">Size</div>
                            <div className="col-span-2 text-center text-[9px]">Qty</div>
                            <div className="col-span-2 text-right text-[9px]">Total</div>
                        </div>

                        {cart.map((item, idx) => (
                            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-center group animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="md:col-span-6 flex gap-8 items-center bg-white/40 p-4 md:p-0 rounded-[2.5rem] md:rounded-none md:bg-transparent border border-white/40 md:border-none shadow-sm md:shadow-none">
                                    <div className="relative w-28 md:w-36 aspect-[3/4] flex-shrink-0 bg-slate/5 rounded-[2rem] overflow-hidden group/img shadow-md">
                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <Link href={`/product/${item.id}`} className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="space-y-4 flex-1">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-maroon">{item.category}</span>
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="font-body text-lg md:text-xl font-light uppercase tracking-widest text-slate leading-tight hover:text-maroon transition-colors">{item.name}</h3>
                                            </Link>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full border border-slate/10 shadow-inner" style={{ backgroundColor: item.selectedColor }} />
                                            <span className="text-[9px] uppercase tracking-widest font-bold text-slate/40">{item.selectedColor === "#000000" ? "Noir" : "Blanc"}</span>
                                        </div>

                                        <button
                                            onClick={() => {
                                                removeFromCart(item.id, item.selectedSize, item.selectedColor);
                                                toast.error("Piece removed from curation.");
                                            }}
                                            className="flex items-center gap-2 text-slate/30 hover:text-red-600 transition-colors group/trash"
                                        >
                                            <Trash2 className="w-3 h-3 group-hover/trash:animate-bounce" />
                                            <span className="text-[8px] uppercase tracking-widest font-black">Remove</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="hidden md:flex md:col-span-2 flex-row items-center justify-center gap-2">
                                    <Select
                                        defaultValue={item.selectedSize}
                                        onValueChange={(val) => updateSize(item.id, item.selectedSize, item.selectedColor, val)}
                                    >
                                        <SelectTrigger className="w-20 bg-white/50 border-slate/5 focus:ring-0 rounded-xl text-[10px] font-black uppercase tracking-widest h-10 shadow-sm transition-all hover:bg-white text-center">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-none rounded-2xl p-1 shadow-xl z-50">
                                            {item.sizes.map(s => (
                                                <SelectItem
                                                    key={s}
                                                    value={s}
                                                    className="text-[10px] font-black uppercase tracking-widest py-2 rounded-lg cursor-pointer focus:bg-slate/5 focus:text-maroon"
                                                >
                                                    {s}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <Select
                                        defaultValue={item.selectedColor}
                                        onValueChange={(val) => updateColor(item.id, item.selectedSize, item.selectedColor, val)}
                                    >
                                        <SelectTrigger className="w-20 bg-white/50 border-slate/5 focus:ring-0 rounded-xl text-[10px] font-black uppercase tracking-widest h-10 shadow-sm transition-all hover:bg-white text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <div className="w-3 h-3 rounded-full border border-slate/10" style={{ backgroundColor: item.selectedColor }} />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-none rounded-2xl p-1 shadow-xl z-50">
                                            {item.colors && item.colors.map(c => (
                                                <SelectItem
                                                    key={c}
                                                    value={c}
                                                    className="text-[10px] font-black uppercase tracking-widest py-2 rounded-lg cursor-pointer focus:bg-slate/5 focus:text-maroon"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-3 h-3 rounded-full border border-slate/10" style={{ backgroundColor: c }} />
                                                        <span>{c === "#000000" ? "Noir" : c === "#FFFFFF" ? "Blanc" : "Color"}</span>
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center">
                                    <div className="flex items-center bg-white/50 border border-slate/5 rounded-xl p-1 shadow-sm">
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center text-slate/40 hover:text-maroon transition-all disabled:opacity-30"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus size={10} strokeWidth={3} />
                                        </button>
                                        <span className="font-black text-[10px] w-6 text-center text-slate">{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center text-slate/40 hover:text-maroon transition-all"
                                        >
                                            <Plus size={10} strokeWidth={3} />
                                        </button>
                                    </div>
                                </div>

                                <div className="hidden md:block md:col-span-2 text-right">
                                    <p className="font-black text-lg text-slate">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}

                        <div className="pt-20 border-t border-slate/5 mb-20">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-12 block opacity-60">Complete The Look</span>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                {complementary.map(p => (
                                    <Link href={`/product/${p.id}`} key={p.id} className="group">
                                        <div className="aspect-[3/4] relative overflow-hidden rounded-[2rem] bg-slate/5 mb-4 group-hover:shadow-lg transition-all">
                                            <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        <h4 className="text-[9px] font-bold uppercase tracking-widest text-slate truncate">{p.name}</h4>
                                        <span className="text-[9px] font-black text-maroon">₹{p.price}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full xl:w-[450px]">
                        <div className="bg-white rounded-[3rem] p-8 md:p-10 shadow-2xl sticky top-32 border border-slate/5 relative overflow-hidden">
                            {/* Accental Top Border */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-maroon via-red-500 to-maroon" />

                            <h3 className="text-2xl font-body font-light uppercase tracking-widest text-maroon mb-10 text-center">
                                Order Summary
                            </h3>

                            {/* Coupon Input */}
                            <div className="mb-10 group relative z-10">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate/40 mb-3 block ml-2">Access Code</span>
                                <div className="flex gap-2 relative">
                                    <div className="flex-1 relative">
                                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate/30" />
                                        <input
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="ENTER CODE"
                                            className="w-full bg-slate/5 border border-slate/10 outline-none text-[11px] font-black uppercase tracking-widest text-slate placeholder:text-slate/20 pl-12 pr-4 py-4 rounded-xl focus:border-maroon/20 focus:bg-white transition-all"
                                        />
                                    </div>
                                    <Button
                                        onClick={handleApplyCoupon}
                                        className="bg-transparent border border-maroon/20 text-maroon hover:bg-maroon hover:text-white rounded-xl px-6 h-auto transition-all text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-lg"
                                    >
                                        Apply
                                    </Button>
                                </div>
                                {appliedCoupon && (
                                    <div className="mt-4 flex justify-between items-center px-4 py-3 bg-green-50 rounded-xl animate-in fade-in slide-in-from-top-2 border border-green-100/50">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase text-green-800 tracking-wider">Applied: {appliedCoupon.code}</span>
                                            <span className="text-[8px] font-bold uppercase text-green-600/70 tracking-widest">Savings Unlocked</span>
                                        </div>
                                        <button onClick={() => setAppliedCoupon(null)} className="text-green-700 hover:text-red-500 bg-white p-1 rounded-full shadow-sm hover:shadow-md transition-all"><X className="w-3 h-3" /></button>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6 mb-12 relative">
                                <div className="flex justify-between items-center text-[11px] font-bold text-slate/50 uppercase tracking-[0.2em]">
                                    <span>Subtotal</span>
                                    <span className="text-slate font-black tracking-normal">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold text-slate/50 uppercase tracking-[0.2em]">
                                    <span>Logistics</span>
                                    <span className={cn("font-black tracking-normal italic", shipping === 0 ? "text-green-600" : "text-slate")}>
                                        {shipping === 0 ? "Complimentary" : `₹${shipping}`}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between items-center text-[10px] font-bold text-green-600 uppercase tracking-[0.2em] bg-green-50/50 p-2 rounded-lg -mx-2">
                                        <span>Privilege Reduction</span>
                                        <span className="font-black tracking-normal">−₹{discountAmount.toLocaleString()}</span>
                                    </div>
                                )}

                                {/* Dashed Divider */}
                                <div className="border-t border-dashed border-slate/20 my-6" />

                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate/40 block">Final Value</span>
                                        <span className="text-5xl font-black text-slate leading-none tracking-tighter">₹{orderTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="translate-y-[-4px]">
                                        <span className="text-[8px] font-bold uppercase tracking-widest text-slate/30">Tax Included</span>
                                    </div>
                                </div>
                            </div>

                            <Link href="/checkout">
                                <Button className="w-full py-9 bg-maroon text-cream hover:bg-red-900 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-[0_15px_40px_-10px_rgba(128,0,0,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(128,0,0,0.6)] hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden ring-4 ring-maroon/5">
                                    <span className="relative z-10 flex items-center justify-center gap-4">Confirm Order <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" /></span>
                                    {/* Shine Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </Button>
                            </Link>

                            <div className="mt-10 flex justify-center">
                                <div className="flex items-center gap-3 text-slate/30 px-6 py-2 rounded-full bg-slate/5">
                                    <Lock className="w-4 h-4" />
                                    <span className="text-[9px] font-black uppercase tracking-widest leading-none pt-0.5">Secured Transaction</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
