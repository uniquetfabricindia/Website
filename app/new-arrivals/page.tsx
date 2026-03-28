"use client";
import { MOCK_PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";
import { BackButton } from "@/components/global/BackButton";
import Link from "next/link";

export default function NewArrivalsPage() {
    // Filter products added within the last 6 days
    const sixDaysAgo = new Date();
    sixDaysAgo.setDate(sixDaysAgo.getDate() - 6);

    const newArrivals = MOCK_PRODUCTS.filter(product => {
        if (!product.addedDate) return false;
        return new Date(product.addedDate) >= sixDaysAgo;
    });

    return (
        <div className="min-h-screen bg-cream pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Header */}
                <div className="mb-16">
                    <BackButton className="mb-8" />

                    <div className="space-y-4">
                        <span className="text-maroon font-black tracking-[0.6em] uppercase text-[11px] block">Fresh Drops</span>
                        <h1 className="text-5xl md:text-7xl font-body font-light uppercase text-slate tracking-tight italic">
                            New <span className="text-maroon not-italic font-bold">Arrivals</span>
                        </h1>
                        <p className="text-slate/60 text-sm uppercase tracking-widest font-medium max-w-2xl">
                            Discover our latest additions from the past week
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                {newArrivals.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {newArrivals.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="max-w-md mx-auto space-y-6">
                            <div className="w-20 h-20 rounded-full bg-slate/5 flex items-center justify-center mx-auto">
                                <span className="text-4xl">📦</span>
                            </div>
                            <h3 className="text-2xl font-body font-medium text-slate uppercase tracking-wide">No New Arrivals</h3>
                            <p className="text-slate/60 text-sm uppercase tracking-widest">
                                Check back soon for fresh drops
                            </p>
                            <Link href="/shop/all" className="inline-block mt-8 px-8 py-4 bg-slate text-cream rounded-full text-xs uppercase tracking-widest font-bold hover:bg-maroon transition-colors">
                                Browse All Products
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
