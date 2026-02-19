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
            <div className="bg-[#FDFBF7] min-h-screen pt-48 pb-32 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Subtle Grid Background */}
                <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="container mx-auto px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10">
                    <div className="relative w-48 h-48 mx-auto mb-16">
                        <div className="absolute inset-0 bg-maroon/5 rounded-full blur-3xl animate-pulse" />
                        <div className="relative w-full h-full bg-white border-2 border-slate/5 rounded-full flex items-center justify-center shadow-2xl">
                            <Heart size={80} className="text-maroon/20" strokeWidth={1} />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase mb-8 tracking-tighter text-slate leading-none">{t('wishlist_desire')}</h2>
                    <p className="text-slate/40 text-[11px] uppercase tracking-[0.4em] font-black max-w-lg mx-auto mb-20 leading-relaxed text-center">{t('wishlist_empty_desc')}</p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-40">
                        <Link href="/shop/all" className="w-full sm:w-auto">
                            <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-maroon rounded-full px-20 h-24 text-[12px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl hover:scale-105 active:scale-95 group relative overflow-hidden">
                                <span className="relative z-10">Explore Archive</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            </Button>
                        </Link>
                        <Link href="/" className="w-full sm:w-auto">
                            <Button variant="outline" className="w-full sm:w-auto h-24 px-12 border-2 border-slate/5 bg-white text-slate rounded-full font-black uppercase tracking-[0.4em] hover:bg-slate/5 transition-all text-[11px] shadow-xl hover:scale-105">
                                {t('wishlist_return_home')}
                            </Button>
                        </Link>
                    </div>

                    <div className="pt-24 border-t-2 border-slate/5 w-full max-w-7xl mx-auto">
                        <span className="text-maroon font-black tracking-[0.6em] uppercase text-[11px] mb-16 block opacity-40">Curated Gems</span>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                            {suggestions.map((p, idx) => (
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

    return (
        <div className="bg-[#FDFBF7] min-h-screen pt-28 pb-32 relative font-sans overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 lg:px-12 max-w-[1700px] relative z-10">
                <div className="flex justify-start mb-8 lg:mb-12">
                    <BackButton />
                </div>

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
                    <div className="space-y-4">
                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] block opacity-60">Wishlist Count</span>
                        <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-slate italic leading-[0.8] flex items-center gap-6">
                            {t('wishlist_desire')}
                            <div className="relative flex items-center justify-center w-12 h-12 md:w-20 md:h-20 transform translate-y-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-maroon/20 animate-ping opacity-75 duration-1000"></span>
                                <div className="relative inline-flex items-center justify-center rounded-full h-full w-full bg-maroon text-cream text-2xl md:text-4xl font-heading font-black shadow-2xl ring-4 ring-maroon/10">
                                    <ShoppingBag size={24} className="md:w-8 md:h-8" />
                                </div>
                            </div>
                        </h1>
                    </div>

                    <div className="flex items-center gap-8 bg-white p-8 rounded-[2.5rem] border-2 border-slate/5 shadow-2xl animate-in fade-in slide-in-from-right-8 duration-1000">
                        <div className="text-right">
                            <span className="text-maroon font-black tracking-[0.4em] uppercase text-[10px] block mb-2 opacity-60">Items Curated</span>
                            <span className="text-6xl font-heading font-black text-slate tracking-titer leading-none">{wishlist.length}</span>
                        </div>
                        <div className="w-px h-16 bg-slate/10" />
                        <div className="w-16 h-16 rounded-full bg-slate/5 flex items-center justify-center text-maroon shadow-inner">
                            <Zap size={28} fill="currentColor" className="animate-pulse" />
                        </div>
                    </div>
                </div>

                {/* Wishlist Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-x-12 gap-y-20 mb-40">
                    {wishlist.map((product, idx) => (
                        <div key={product.id} className="animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Suggestions / Complete The Look */}
                <div className="border-t-2 border-slate/5 pt-32">
                    <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] block opacity-60">Curated For You</span>
                            <h2 className="text-4xl md:text-6xl font-heading font-black uppercase text-slate tracking-tight leading-none">
                                Complete The <span className="text-maroon italic">Aesthetic</span>
                            </h2>
                        </div>
                        <Link href="/shop/all">
                            <Button variant="ghost" className="text-[11px] font-black uppercase tracking-[0.4em] text-slate hover:text-maroon group h-16 px-10 rounded-full border border-slate/5 hover:border-maroon/20 bg-white/50 backdrop-blur-sm transition-all">
                                View Full Archive <ArrowRight size={14} className="ml-4 group-hover:translate-x-3 transition-transform" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {suggestions.map((p, idx) => (
                            <Link href={`/product/${p.id}`} key={p.id} className="group relative animate-in fade-in slide-in-from-bottom-8 overflow-hidden" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="aspect-[3/4] relative overflow-hidden rounded-[3rem] bg-white mb-8 shadow-xl shadow-slate/5 group-hover:shadow-3xl transition-all duration-700 border border-slate/5">
                                    <Image src={p.image} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-maroon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="absolute bottom-6 left-6 right-6 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
                                        <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-white/50">
                                            <p className="text-maroon text-[10px] font-black uppercase tracking-widest">Detail View</p>
                                        </div>
                                    </div>

                                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                                        <span className="text-[10px] font-black tracking-[0.2em] text-maroon uppercase">Suggested</span>
                                    </div>
                                </div>
                                <div className="space-y-2 px-4 text-center">
                                    <h3 className="font-heading text-xl font-black uppercase tracking-tight text-slate group-hover:text-maroon transition-colors">{p.name}</h3>
                                    <span className="text-sm font-black text-maroon tracking-wider">₹{p.price.toLocaleString()}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Gallery Footer Interaction */}
                <div className="mt-40 pt-32 border-t-2 border-slate/5 flex flex-col items-center space-y-16 text-center pb-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-maroon/[0.02] pointer-events-none" />
                    <div className="space-y-6 relative z-10">
                        <span className="text-[11px] font-black uppercase tracking-[0.6em] text-maroon opacity-40">Continue the Curation</span>
                        <h3 className="text-3xl md:text-5xl font-heading font-black text-slate italic tracking-tighter leading-none">Discovered something new?</h3>
                    </div>
                    <Link href="/shop/all" className="relative z-10">
                        <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-maroon rounded-full px-20 h-24 text-[12px] font-black uppercase tracking-[0.4em] transition-all shadow-2xl hover:scale-105 active:scale-95 group relative overflow-hidden">
                            <span className="relative z-10">{t('wishlist_back_to_collection')}</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
