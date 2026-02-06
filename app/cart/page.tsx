"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/useCartStore";
import { Minus, Plus, Trash2, ArrowRight, Tag, Truck, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { MOCK_PRODUCTS } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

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
    const { cart, removeFromCart, updateQuantity, updateSize, total, appliedCoupon, setAppliedCoupon } = useCartStore();
    const [couponCode, setCouponCode] = useState("");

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
            <div className="bg-cream/20 min-h-screen pt-48 pb-32">
                <div className="container mx-auto px-6 text-center">
                    <span className="text-maroon font-black tracking-[1em] uppercase text-[11px] mb-10 block">Empty Archive</span>
                    <h2 className="text-4xl md:text-7xl font-body font-light uppercase mb-8 tracking-[0.2em] text-slate">Bag is <span className="text-maroon italic">Silent</span></h2>
                    <p className="text-slate/40 text-[11px] uppercase tracking-[0.4em] font-medium max-w-lg mx-auto mb-16">Your curation repository is currently awaiting its first archival artifact.</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                        {complementary.map(p => (
                            <Link href={`/product/${p.id}`} key={p.id} className="group">
                                <div className="aspect-[3/4] relative overflow-hidden rounded-3xl bg-slate/5 mb-6">
                                    <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                                        <span className="text-[10px] font-black tracking-widest text-maroon uppercase">Gem</span>
                                    </div>
                                </div>
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate mb-2">{p.name}</h3>
                                <span className="text-[10px] font-black text-maroon">₹{p.price}</span>
                            </Link>
                        ))}
                    </div>

                    <Link href="/shop/all">
                        <Button size="lg" className="bg-slate text-cream hover:bg-maroon rounded-full px-12 py-8 text-[11px] font-black uppercase tracking-[0.4em] transition-all shadow-xl hover:scale-105">Recommence Selection</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-cream/20 min-h-screen pt-48 pb-32">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12">
                    <div className="space-y-6">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] block">Curation Repository</span>
                        <h1 className="text-5xl md:text-8xl font-body font-light uppercase tracking-tight text-slate leading-none">
                            Shopping <span className="text-maroon italic font-light lowercase">Bag</span>
                        </h1>
                    </div>

                    {subtotal < freeShippingThreshold && (
                        <div className="w-full lg:max-w-md bg-white border border-slate/5 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-maroon">Shipping Milestone</span>
                                <Truck className="w-5 h-5 text-slate/20" />
                            </div>
                            <p className="text-[11px] font-bold text-slate uppercase tracking-widest mb-6">Unlocking complimentary archival delivery in <span className="text-maroon">₹{freeShippingThreshold - subtotal}</span></p>
                            <div className="h-2 w-full bg-slate/5 rounded-full overflow-hidden">
                                <div className="h-full bg-maroon transition-all duration-1000 shadow-[0_0_12px_rgba(128,0,0,0.4)]" style={{ width: `${progressToFreeShip}%` }} />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col xl:flex-row gap-20">
                    {/* Cart Items */}
                    <div className="flex-1 space-y-10">
                        <div className="hidden md:grid grid-cols-12 gap-6 text-[9px] font-black uppercase tracking-[0.5em] text-slate/30 border-b border-slate/5 pb-6">
                            <div className="col-span-6">Archive Piece</div>
                            <div className="col-span-2 text-center">Scale</div>
                            <div className="col-span-2 text-center">Volume</div>
                            <div className="col-span-2 text-right">Value</div>
                        </div>

                        {cart.map((item) => (
                            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-center group">
                                <div className="md:col-span-6 flex gap-8 items-center">
                                    <div className="relative w-28 md:w-40 aspect-[3/4] flex-shrink-0 bg-slate/5 rounded-[2rem] overflow-hidden group-hover:shadow-2xl transition-all duration-700">
                                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="space-y-3">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-maroon">{item.category}</span>
                                        <h3 className="font-body text-xl md:text-2xl font-light uppercase tracking-widest text-slate leading-tight">{item.name}</h3>
                                        <div className="flex items-center gap-4">
                                            <div className="w-4 h-4 rounded-full border border-slate/20" style={{ backgroundColor: item.selectedColor }} />
                                            <span className="text-[10px] uppercase tracking-widest font-bold text-slate/40">{item.selectedColor === "#000000" ? "Obsidian Noir" : "Archival White"}</span>
                                        </div>
                                        <button
                                            onClick={() => {
                                                removeFromCart(item.id, item.selectedSize, item.selectedColor);
                                                toast.error("Piece removed from curation.");
                                            }}
                                            className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/20 hover:text-maroon transition-colors flex items-center gap-2"
                                        >
                                            <Trash2 className="w-3 h-3" /> Remove Piece
                                        </button>
                                    </div>
                                </div>

                                <div className="md:col-span-2 flex flex-col items-center gap-4">
                                    <span className="md:hidden text-[9px] font-black uppercase tracking-widest text-slate/20">Scale</span>
                                    <Select
                                        defaultValue={item.selectedSize}
                                        onValueChange={(val) => updateSize(item.id, item.selectedSize, item.selectedColor, val)}
                                    >
                                        <SelectTrigger className="w-20 bg-white/50 border-slate/5 focus:ring-0 rounded-xl text-[10px] font-black uppercase tracking-widest h-10 shadow-sm transition-all hover:bg-white">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-slate/5 rounded-2xl p-2 shadow-2xl">
                                            {item.sizes.map(s => (
                                                <SelectItem key={s} value={s} className="text-[10px] font-black uppercase tracking-widest py-3 hover:bg-slate/5 focus:bg-maroon focus:text-white rounded-lg transition-all">{s}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="md:col-span-2 flex flex-col items-center gap-4">
                                    <span className="md:hidden text-[9px] font-black uppercase tracking-widest text-slate/20">Volume</span>
                                    <div className="flex items-center bg-white/50 border border-slate/5 rounded-2xl p-1 shadow-sm">
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center text-slate/40 hover:text-maroon transition-all"
                                        >
                                            <Minus size={12} strokeWidth={3} />
                                        </button>
                                        <span className="font-black text-[11px] w-8 text-center text-slate">{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateQty(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center text-slate/40 hover:text-maroon transition-all"
                                        >
                                            <Plus size={12} strokeWidth={3} />
                                        </button>
                                    </div>
                                </div>

                                <div className="md:col-span-2 text-right">
                                    <span className="md:hidden text-[9px] font-black uppercase tracking-widest text-slate/20 block mb-2 text-center">Value</span>
                                    <p className="font-black text-xl text-slate text-center md:text-right">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}

                        <div className="pt-20 border-t border-slate/5 mb-20">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-12 block">Complementary Pieces</span>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                {complementary.map(p => (
                                    <Link href={`/product/${p.id}`} key={p.id} className="group">
                                        <div className="aspect-[3/4] relative overflow-hidden rounded-3xl bg-slate/5 mb-4 group-hover:shadow-lg transition-all">
                                            <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        <h4 className="text-[9px] font-bold uppercase tracking-widest text-slate">{p.name}</h4>
                                        <span className="text-[9px] font-black text-maroon">₹{p.price}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full xl:w-[450px]">
                        <div className="bg-white border border-slate/5 rounded-[3.5rem] p-12 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] sticky top-32">
                            <h3 className="text-2xl font-body font-light uppercase tracking-widest text-slate mb-12 flex items-center gap-4">
                                Archive <span className="text-maroon italic">Summary</span>
                            </h3>

                            {/* Coupon Input */}
                            <div className="mb-10 group">
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-maroon mb-4 block">Archival Reduction Code</span>
                                <div className="flex gap-4 p-2 bg-slate/5 rounded-[1.5rem] group-focus-within:bg-white border border-transparent group-focus-within:border-slate/5 transition-all">
                                    <div className="flex-1 px-4 py-3 flex items-center gap-3">
                                        <Tag className="w-4 h-4 text-slate/20" />
                                        <input
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="ENTER CODE..."
                                            className="w-full bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest placeholder:text-slate/20"
                                        />
                                    </div>
                                    <Button
                                        onClick={handleApplyCoupon}
                                        className="bg-slate text-cream hover:bg-maroon rounded-2xl px-8 h-auto transition-all text-[9px] font-black uppercase tracking-widest"
                                    >
                                        Apply
                                    </Button>
                                </div>
                                {appliedCoupon && (
                                    <div className="mt-4 flex justify-between items-center px-4 py-2 bg-green-50 rounded-xl animate-in fade-in slide-in-from-top-2">
                                        <span className="text-[9px] font-black uppercase text-green-700 tracking-wider">Applied: {appliedCoupon.code}</span>
                                        <button onClick={() => setAppliedCoupon(null)} className="text-green-700 hover:text-red-500"><Plus className="w-3 h-3 rotate-45" /></button>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6 mb-12">
                                <div className="flex justify-between text-[11px] font-bold text-slate/40 uppercase tracking-[0.2em]">
                                    <span>Subtotal</span>
                                    <span className="text-slate font-black tracking-normal">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-bold text-slate/40 uppercase tracking-[0.2em]">
                                    <span>Shipping</span>
                                    <span className="font-black tracking-normal text-green-600 italic">
                                        {shipping === 0 ? "Complimentary" : `₹${shipping}`}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-[11px] font-bold text-green-600 uppercase tracking-[0.2em]">
                                        <span>Archival Reduction</span>
                                        <span className="font-black tracking-normal">−₹{discountAmount.toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="pt-6 border-t border-slate/5 flex justify-between items-end">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-maroon block">Total Value</span>
                                        <span className="text-4xl font-black text-slate leading-none tracking-tighter">₹{orderTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[8px] font-bold uppercase tracking-widest text-slate/30">Tax Included</span>
                                        <span className="text-[8px] font-bold uppercase tracking-widest text-slate/30">Secured Entry</span>
                                    </div>
                                </div>
                            </div>

                            <Link href="/checkout">
                                <Button className="w-full py-10 bg-slate text-cream hover:bg-maroon rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl group relative overflow-hidden">
                                    <span className="relative z-10 flex items-center gap-3">Confirm Curation <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform duration-500" /></span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </Button>
                            </Link>

                            <div className="mt-12 flex flex-col gap-8">
                                <div className="flex items-center gap-4 text-slate/30 group">
                                    <ShieldCheck className="w-6 h-6 group-hover:text-maroon transition-colors" />
                                    <span className="text-[10px] font-black uppercase tracking-widest leading-tight">Archival Protection<br />Secured Transaction</span>
                                </div>
                                <div className="flex gap-4 justify-center items-center py-6 bg-slate/5 rounded-3xl opacity-50 transition-opacity hover:opacity-100">
                                    <div className="w-10 h-6 bg-slate/20 rounded-md" />
                                    <div className="w-10 h-6 bg-slate/20 rounded-md" />
                                    <div className="w-10 h-6 bg-slate/20 rounded-md" />
                                    <div className="w-10 h-6 bg-slate/20 rounded-md" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
