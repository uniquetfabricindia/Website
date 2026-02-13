"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MOCK_PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
    // Get 4 random products for recommendations
    const recommendedProducts = MOCK_PRODUCTS
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-cream flex flex-col items-center justify-center pt-32 pb-20 px-6">
            <div className="text-center max-w-2xl mx-auto space-y-6 mb-16">
                <h1 className="text-[120px] leading-none font-heading font-black text-maroon/20 select-none">
                    404
                </h1>
                <div className="-mt-12 relative z-10 space-y-6">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-widest">
                        Archive Not Located
                    </h2>
                    <p className="text-white/60 text-lg font-body italic">
                        The requested item appears to have been moved or does not exist in our current timeline.
                    </p>

                    <div className="flex items-center justify-center gap-4 pt-4">
                        <Link href="/">
                            <Button size="lg" className="bg-maroon hover:bg-maroon/80 text-white rounded-full px-8">
                                <ArrowLeft className="mr-2 w-4 h-4" />
                                Return to Base
                            </Button>
                        </Link>
                        <Link href="/shop">
                            <Button size="lg" variant="outline" className="border-gold/30 text-gold hover:bg-gold/10 rounded-full px-8">
                                <Search className="mr-2 w-4 h-4" />
                                Browse The Archive
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto">
                <h3 className="text-xl font-heading font-black uppercase tracking-[0.2em] text-[#c5a572] mb-8 border-b border-white/10 pb-4">
                    Curated Alternatives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}
