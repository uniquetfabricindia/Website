"use client";
import ProductCard from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/useWishlistStore";
import Link from "next/link";
import { Heart, Search, Sparkles, ArrowRight, Zap } from "lucide-react";

export default function WishlistPage() {
    const wishlist = useWishlistStore((state) => state.wishlist);

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen bg-white/50 pt-48 pb-32 flex items-center justify-center px-6">
                <div className="max-w-2xl w-full text-center space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <div className="relative w-32 h-32 mx-auto mb-16">
                        <div className="absolute inset-0 bg-maroon rounded-full blur-3xl opacity-10 animate-pulse" />
                        <div className="relative w-full h-full bg-slate/5 rounded-full flex items-center justify-center border-2 border-slate/5">
                            <Heart size={48} className="text-slate/10" />
                        </div>
                        <Sparkles className="absolute -top-4 -right-4 text-maroon animate-bounce" size={24} />
                    </div>

                    <div className="space-y-6">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] block">Archival Desire</span>
                        <h1 className="text-5xl md:text-7xl font-body font-light uppercase text-slate tracking-tight italic">
                            Gallery of <span className="text-maroon not-italic font-bold">Desires</span>
                        </h1>
                        <p className="text-slate/40 text-[11px] font-black uppercase tracking-[0.3em] max-w-md mx-auto leading-relaxed">
                            "Your personal repository of curated statements is currently empty. Begin your archival journey through our latest drops."
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
                        <Link href="/shop/all" className="w-full sm:w-auto">
                            <Button className="w-full h-20 px-12 bg-slate text-cream rounded-2xl font-black uppercase tracking-[0.4em] hover:bg-maroon transition-all shadow-2xl flex items-center gap-4">
                                Explore Archive <Search size={16} />
                            </Button>
                        </Link>
                        <Link href="/" className="w-full sm:w-auto">
                            <Button variant="outline" className="w-full h-20 px-12 border-2 border-slate/5 text-slate rounded-2xl font-black uppercase tracking-[0.4em] hover:bg-slate/5 transition-all">
                                Return Home
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white/50 pt-48 pb-32">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
                    <div className="space-y-6">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] block text-center md:text-left">Archival Selections</span>
                        <h1 className="text-6xl md:text-8xl font-body font-light uppercase text-slate tracking-tighter italic text-center md:text-left">
                            Your <span className="text-maroon not-italic font-bold">Gallery</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-8 bg-white p-6 rounded-[2.5rem] border border-slate/5 shadow-xl">
                        <div className="text-right">
                            <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] block mb-1">Curation Count</span>
                            <span className="text-3xl font-black text-slate tracking-tighter">{wishlist.length} <span className="text-xs uppercase text-slate/20 tracking-widest ml-1">Items</span></span>
                        </div>
                        <div className="w-px h-12 bg-slate/5" />
                        <Zap size={24} className="text-maroon" />
                    </div>
                </div>

                {/* Wishlist Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {wishlist.map((product, idx) => (
                        <div key={product.id} className="animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Gallery Footer Interaction */}
                <div className="mt-40 pt-20 border-t-2 border-slate/5 flex flex-col items-center space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate/30">Continue the Curation</h3>
                        <p className="text-3xl font-body font-light text-slate italic italic">Discovered something new?</p>
                    </div>
                    <Link href="/shop/all">
                        <Button variant="ghost" className="h-20 px-16 group flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.5em] text-slate hover:text-maroon transition-all border-2 border-transparent hover:border-maroon/10 rounded-full">
                            Back to Collection <ArrowRight className="group-hover:translate-x-4 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
