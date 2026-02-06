"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from "@/components/shop/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { useRouter } from 'next/navigation';

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';
    const [searchTerm, setSearchTerm] = useState(query);
    const [isExpanded, setIsExpanded] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const router = useRouter();

    const TRENDING_KEYWORDS = ["Oversized Tee", "Graphic Hoodie", "Noir Denim", "Signature Maroon", "Cargo Shell", "Vintage Black", "Blazers"];

    useEffect(() => {
        setSearchTerm(query);
        setIsExpanded(false); // Reset expansion on new search
    }, [query]);

    const getFilteredProducts = () => {
        const lowerTerm = searchTerm.toLowerCase().trim();

        // DEFAULT STATE: Show High-Value "Archive Gems" if nothing typed
        if (!lowerTerm) {
            return MOCK_PRODUCTS
                .filter(p => p.discount >= 40 || p.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 48); // Show a rich selection of gems
        }

        // Normalize plurals for category detection
        const normalized = lowerTerm.replace(/s$/, ""); // "mens" -> "men"

        let targetCategory = "";
        if (normalized === "men" || lowerTerm === "mens") targetCategory = "Men";
        else if (normalized === "women" || lowerTerm === "womens") targetCategory = "Women";
        else if (normalized === "kid" || lowerTerm === "kids") targetCategory = "Kids";

        // If it's a broad category search (e.g. "mens", "women"), show all in that category
        const isBroadCategorySearch = targetCategory && (
            lowerTerm === targetCategory.toLowerCase() ||
            lowerTerm === targetCategory.toLowerCase() + "s"
        );

        if (isBroadCategorySearch) {
            return MOCK_PRODUCTS.filter(p => p.category === targetCategory);
        }

        // Standard filtering with category awareness
        return MOCK_PRODUCTS.filter(p => {
            const matchesCategory = targetCategory ? p.category === targetCategory : true;
            const matchesName = p.name.toLowerCase().includes(lowerTerm) || p.name.toLowerCase().includes(normalized);

            // If we detected a category but it's not a broad search (e.g. "men hoodie"),
            // we MUST match both the category AND the name/text
            if (targetCategory && !isBroadCategorySearch) {
                return (p.category === targetCategory) && (matchesName);
            }

            return matchesName || p.category.toLowerCase().includes(lowerTerm);
        });
    };

    const filteredProducts = getFilteredProducts();

    // Initial limit (4 lines on 2xl is 24 items)
    const INITIAL_LIMIT = 24;
    const displayProducts = isExpanded ? filteredProducts : filteredProducts.slice(0, INITIAL_LIMIT);

    // Category Intent Detection & Suggestion Logic
    const getCurationHelp = () => {
        const lowerTerm = searchTerm.toLowerCase().trim();
        const normalized = lowerTerm.replace(/s$/, "");

        let targetCategory = "";
        if (normalized === "men" || lowerTerm === "mens") targetCategory = "Men";
        else if (normalized === "women" || lowerTerm === "womens") targetCategory = "Women";
        else if (normalized === "kid" || lowerTerm === "kids") targetCategory = "Kids";

        const filteredKeywords = TRENDING_KEYWORDS.filter(k =>
            k.toLowerCase().includes(lowerTerm) ||
            k.toLowerCase().includes(normalized) ||
            (targetCategory && k.toLowerCase().includes(targetCategory.toLowerCase()))
        );

        const directHits = MOCK_PRODUCTS.filter(p => {
            const matchesCategory = targetCategory ? p.category === targetCategory : true;
            const matchesName = p.name.toLowerCase().includes(lowerTerm) || p.name.toLowerCase().includes(normalized);

            const isBroad = targetCategory && (lowerTerm === targetCategory.toLowerCase() || lowerTerm === targetCategory.toLowerCase() + "s");
            if (isBroad) return p.category === targetCategory;

            return matchesCategory && matchesName;
        }).slice(0, 4);

        return { filteredKeywords, directHits, targetCategory };
    };

    const { filteredKeywords, directHits, targetCategory } = getCurationHelp();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
        setShowSuggestions(false);
    };

    return (
        <div className="bg-cream/20 min-h-screen">
            <div className="container mx-auto px-6 pt-48 pb-32">
                <div className="max-w-4xl mx-auto mb-32 text-center relative z-[100]">
                    <span className="text-maroon font-black tracking-[1em] uppercase text-[11px] mb-10 block" data-aos="fade-up">The Archive Search</span>
                    <h1 className="text-4xl md:text-7xl font-body font-light uppercase mb-16 tracking-[0.25em] text-slate leading-tight" data-aos="fade-up" data-aos-delay="100">
                        Discover <span className="text-maroon italic font-light lowercase">Pieces</span>
                    </h1>
                    <form
                        onSubmit={handleSearch}
                        className="relative group max-w-2xl mx-auto"
                        data-aos="fade-up"
                        data-aos-delay="200"
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    >
                        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-slate/5 group-focus-within:bg-transparent transition-colors duration-500" />
                        <Input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Identify your garment..."
                            className="bg-transparent border-none border-b-2 border-slate/10 focus-visible:border-maroon rounded-none px-12 py-10 text-xl md:text-2xl font-body font-light uppercase tracking-widest text-slate placeholder:text-slate/20 transition-all duration-700 focus-visible:ring-0 shadow-none h-auto group-focus-within:bg-white/40 group-focus-within:backdrop-blur-xl"
                        />
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-maroon w-6 h-6 group-focus-within:scale-110 transition-transform duration-500 group-focus-within:animate-pulse" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-maroon group-focus-within:w-full transition-all duration-700 shadow-[0_4px_12px_rgba(128,0,0,0.3)]" />

                        {/* Suggestions Dropdown */}
                        {showSuggestions && (searchTerm.length > 0 || filteredKeywords.length > 0) && (
                            <div className="absolute top-full left-0 right-0 mt-6 bg-white border border-slate/5 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] p-10 z-[110] animate-in fade-in slide-in-from-top-6 duration-700 overflow-hidden backdrop-blur-3xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                                    <div className="space-y-8">
                                        <div className="flex flex-col gap-2">
                                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px]">Curation Guidance</span>
                                            {targetCategory && <span className="text-[8px] uppercase tracking-widest font-bold text-slate/30">Targeting Archive: {targetCategory}</span>}
                                        </div>
                                        <div className="flex flex-wrap gap-3">
                                            {filteredKeywords.map((keyword, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => {
                                                        setSearchTerm(keyword);
                                                        router.push(`/search?q=${encodeURIComponent(keyword)}`);
                                                    }}
                                                    className="px-5 py-3 bg-slate/5 hover:bg-maroon hover:text-cream rounded-full text-[9px] uppercase font-bold tracking-widest transition-all duration-300"
                                                >
                                                    {keyword}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {directHits.length > 0 && (
                                        <div className="space-y-8">
                                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px]">Archive Highlights</span>
                                            <div className="grid grid-cols-2 gap-4">
                                                {directHits.map((hit) => (
                                                    <button
                                                        key={hit.id}
                                                        onClick={() => {
                                                            setSearchTerm(hit.name);
                                                            router.push(`/search?q=${encodeURIComponent(hit.name)}`);
                                                        }}
                                                        className="flex items-center gap-4 group/hit p-2 hover:bg-slate/5 rounded-2xl transition-all"
                                                    >
                                                        <div className="w-12 h-12 relative overflow-hidden rounded-xl bg-slate/5">
                                                            <img src={hit.image} alt={hit.name} className="object-cover w-full h-full" />
                                                        </div>
                                                        <div className="flex flex-col items-start overflow-hidden">
                                                            <span className="text-[9px] font-bold uppercase tracking-widest text-slate truncate w-full">{hit.name}</span>
                                                            <span className="text-[8px] uppercase tracking-widest text-maroon font-black">₹{hit.price}</span>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </form>
                </div>

                <div className="space-y-16 relative z-10">
                    <div className="flex justify-between items-end border-b border-slate/5 pb-8" data-aos="fade-in">
                        {searchTerm ? (
                            <p className="text-slate/40 text-[10px] uppercase tracking-[0.4em] font-medium">Found <span className="text-slate font-black">{filteredProducts.length}</span> results for curation: <span className="text-maroon">"{searchTerm}"</span></p>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <span className="text-maroon font-black tracking-[0.4em] uppercase text-[9px]">Discovery Mode</span>
                                <h2 className="text-2xl font-body font-light uppercase tracking-[0.2em] text-slate">Archive <span className="text-maroon italic">Gems</span></h2>
                                <p className="text-slate/30 text-[9px] uppercase tracking-widest font-bold">Showcasing the highest-rated artifacts and significant reductions.</p>
                            </div>
                        )}
                    </div>

                    {filteredProducts.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-8 gap-y-16">
                                {displayProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>

                            {!isExpanded && filteredProducts.length > INITIAL_LIMIT && (
                                <div className="mt-32 flex flex-col items-center" data-aos="fade-up">
                                    <div className="w-[1px] h-24 bg-gradient-to-b from-maroon/0 via-maroon to-maroon/0 mb-12" />
                                    <button
                                        onClick={() => setIsExpanded(true)}
                                        className="group flex flex-col items-center gap-6"
                                    >
                                        <span className="text-maroon font-black tracking-[0.8em] uppercase text-[11px] group-hover:tracking-[1.2em] transition-all duration-700">Reveal Full Archive</span>
                                        <div className="w-16 h-16 rounded-full border border-maroon/20 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-cream transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-90">
                                            <SearchIcon className="w-6 h-6" />
                                        </div>
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-40 bg-slate/5 rounded-[4rem] border border-slate/5 backdrop-blur-sm" data-aos="fade-up">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-6 block">Zero Hits</span>
                            <h3 className="text-3xl font-body font-light text-slate uppercase tracking-widest mb-4">No artifacts found</h3>
                            <p className="text-slate/40 text-[10px] uppercase tracking-[0.3em]">The requested search query yielded no matches within the archive.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>}>
            <SearchContent />
        </Suspense>
    );
}
