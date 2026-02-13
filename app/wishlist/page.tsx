"use client";
import ProductCard from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/useWishlistStore";
import Link from "next/link";
import { Heart, Search, Sparkles, ArrowRight, Zap, ShoppingBag, AlertCircle } from "lucide-react";
import { useLanguageStore } from "@/store/useLanguageStore";
import { MOCK_PRODUCTS } from "@/lib/data";
import Image from "next/image";
import { BackButton } from "@/components/global/BackButton";

export default function WishlistPage() {
    const wishlist = useWishlistStore((state) => state.wishlist);
    const { t } = useLanguageStore();

    // Get suggestions (products not in wishlist)
    const suggestions = MOCK_PRODUCTS
        .filter(p => !wishlist.find(w => w.id === p.id))
        .sort(() => 0.5 - Math.random()) // Shuffle
        .slice(0, 4);

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen bg-cream/20 pt-48 pb-32 flex items-center justify-center px-6">
                <div className="max-w-2xl w-full text-center space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <div className="relative w-36 h-36 mx-auto mb-16 group">
                        <div className="absolute inset-0 bg-maroon rounded-full blur-3xl opacity-10 animate-pulse group-hover:opacity-20 transition-opacity" />
                        <div className="relative w-full h-full bg-white/40 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/60 shadow-xl group-hover:scale-110 transition-transform duration-700">
                            <Heart size={56} className="text-maroon/20 group-hover:text-maroon/40 transition-colors" />
                        </div>
                        <Sparkles className="absolute -top-2 -right-2 text-maroon animate-bounce" size={24} />
                    </div>

                    <div className="space-y-8">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] block opacity-60">{t('wishlist_desire')}</span>
                        <h1 className="text-4xl md:text-6xl font-body font-light uppercase text-slate tracking-tight italic">
                            {t('wishlist_desire')}
                        </h1>
                        <p className="text-slate/40 text-[10px] font-black uppercase tracking-[0.3em] max-w-md mx-auto leading-relaxed">
                            {t('wishlist_empty_desc')}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                        <Link href="/shop/all" className="w-full sm:w-auto">
                            <Button className="w-full sm:w-auto h-20 px-12 bg-slate text-cream rounded-[2.5rem] font-black uppercase tracking-[0.4em] hover:bg-maroon transition-all shadow-xl hover:shadow-maroon/20 hover:scale-105 flex items-center justify-center gap-4 text-[11px]">
                                Explore Archive <Search size={16} />
                            </Button>
                        </Link>
                        <Link href="/" className="w-full sm:w-auto">
                            <Button variant="outline" className="w-full sm:w-auto h-20 px-12 border border-slate/10 bg-transparent text-slate rounded-[2.5rem] font-black uppercase tracking-[0.4em] hover:bg-slate/5 transition-all text-[11px]">
                                {t('wishlist_return_home')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream/20 pt-48 pb-32">
            <div className="container mx-auto px-6 max-w-[1600px]">
                <BackButton className="mb-12" />
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
                    <div className="space-y-6">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] block text-center md:text-left">{t('wishlist_curation_count')}</span>
                        <div className="flex items-center justify-center md:justify-start gap-6">
                            <h1 className="text-5xl md:text-7xl font-body font-light uppercase text-slate tracking-tighter italic leading-none">
                                {t('wishlist_desire')}
                            </h1>
                            {/* Animated Cart Icon with Alert */}
                            <div className="relative group cursor-pointer animate-in fade-in zoom-in duration-700">
                                <div className="w-16 h-16 rounded-full bg-white/60 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                    <ShoppingBag size={24} className="text-slate group-hover:text-maroon transition-colors" />
                                </div>
                                <div className="absolute -top-1 -right-1 w-6 h-6 bg-maroon rounded-full flex items-center justify-center text-cream text-[10px] font-black border-2 border-cream animate-bounce shadow-md">
                                    !
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-8 bg-white/60 backdrop-blur-md p-8 rounded-[3rem] border border-white/60 shadow-xl animate-in fade-in slide-in-from-right-8 duration-700">
                        <div className="text-right">
                            <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] block mb-2">{t('wishlist_curation_count')}</span>
                            <span className="text-4xl font-black text-slate tracking-tighter">{wishlist.length} <span className="text-[10px] uppercase text-slate/30 tracking-widest ml-1 font-bold">{t('wishlist_items')}</span></span>
                        </div>
                        <div className="w-px h-16 bg-slate/10" />
                        <div className="w-16 h-16 rounded-full bg-slate/5 flex items-center justify-center text-maroon">
                            <Zap size={28} fill="currentColor" className="animate-pulse" />
                        </div>
                    </div>
                </div>

                {/* Wishlist Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-x-8 gap-y-16 mb-32">
                    {wishlist.map((product, idx) => (
                        <div key={product.id} className="animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Suggestions / Complete The Look */}
                <div className="border-t border-slate/5 pt-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="space-y-4">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] block opacity-60">Curated For You</span>
                            <h2 className="text-3xl md:text-5xl font-body font-light uppercase text-slate tracking-tight">
                                Complete The <span className="text-maroon italic">Aesthetic</span>
                            </h2>
                        </div>
                        <Link href="/shop/all">
                            <Button variant="ghost" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate hover:text-maroon group">
                                View Full Archive <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {suggestions.map((p, idx) => (
                            <Link href={`/product/${p.id}`} key={p.id} className="group relative animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="aspect-[3/4] relative overflow-hidden rounded-[2.5rem] bg-slate/5 mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-700">
                                    <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/80 to-transparent">
                                        <p className="text-white text-[10px] font-black uppercase tracking-widest mb-2">Quick View</p>
                                    </div>

                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                                        <span className="text-[8px] font-black tracking-widest text-maroon uppercase">Suggested</span>
                                    </div>
                                </div>
                                <div className="space-y-1 px-2">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate group-hover:text-maroon transition-colors">{p.name}</h3>
                                    <span className="text-[10px] font-black text-slate/40">₹{p.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Gallery Footer Interaction */}
                <div className="mt-32 pt-24 border-t border-slate/5 flex flex-col items-center space-y-12 text-center">
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.6em] text-slate/30">Continue the Curation</h3>
                        <p className="text-4xl font-body font-light text-slate italic">Discovered something new?</p>
                    </div>
                    <Link href="/shop/all">
                        <Button variant="ghost" className="h-24 px-20 group flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.5em] text-slate hover:text-maroon transition-all border border-transparent hover:border-maroon/10 rounded-full hover:bg-white/40">
                            {t('wishlist_back_to_collection')} <ArrowRight className="group-hover:translate-x-4 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
