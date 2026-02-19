"use client";
import { MOCK_PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { BackButton } from "@/components/global/BackButton";

export default function ShopAllPage() {
    const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'popular'>('newest');

    const sortedProducts = [...MOCK_PRODUCTS].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'popular':
                return b.rating - a.rating;
            case 'newest':
            default:
                return 0;
        }
    });

    return (
        <div className="bg-[#FDFBF7] min-h-screen pt-32 pb-20 relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="mb-16">
                    <BackButton className="mb-8" />

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                        <div className="space-y-4">
                            <span className="text-maroon font-black tracking-[0.6em] uppercase text-[11px] block opacity-60">Complete Collection</span>
                            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase text-slate tracking-tighter italic leading-none">
                                Shop <span className="text-maroon not-italic">All</span>
                            </h1>
                            <p className="text-slate/40 text-[10px] uppercase tracking-[0.4em] font-black">
                                {MOCK_PRODUCTS.length} Premium Pieces
                            </p>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="flex items-center gap-3">
                            <SlidersHorizontal size={16} className="text-slate/40" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as any)}
                                className="px-6 py-3 bg-white border border-slate/10 rounded-full text-xs uppercase tracking-widest font-bold text-slate focus:outline-none focus:ring-2 focus:ring-maroon/20 cursor-pointer"
                            >
                                <option value="newest">Newest First</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="popular">Most Popular</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {sortedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}
