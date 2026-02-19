"use client";
import React, { useState, useEffect, Suspense, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from "@/components/shop/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, Loader2, ArrowRight, X, Mic, Image as ImageIcon } from "lucide-react";
import { useRouter } from 'next/navigation';
import { BackButton } from "@/components/global/BackButton";

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';
    const [searchTerm, setSearchTerm] = useState(query);
    const [isExpanded, setIsExpanded] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const [isListening, setIsListening] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const router = useRouter();

    const TRENDING_KEYWORDS = ["Oversized Tee", "Graphic Hoodie", "Noir Denim", "Signature Maroon", "Cargo Shell", "Vintage Black", "Blazers"];

    // Load recent searches from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            try {
                setRecentSearches(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse recent searches:', e);
            }
        }
    }, []);

    // Save search to recent searches
    const saveToRecent = (search: string) => {
        if (!search.trim()) return;

        setRecentSearches(prev => {
            // Remove if already exists, then add to beginning
            const filtered = prev.filter(s => s.toLowerCase() !== search.toLowerCase());
            const updated = [search, ...filtered].slice(0, 5); // Keep max 5 recent searches
            localStorage.setItem('recentSearches', JSON.stringify(updated));
            return updated;
        });
    };

    // Remove individual search from recent
    const removeRecentSearch = (searchToRemove: string) => {
        setRecentSearches(prev => {
            const updated = prev.filter(s => s !== searchToRemove);
            localStorage.setItem('recentSearches', JSON.stringify(updated));
            return updated;
        });
    };

    useEffect(() => {
        setSearchTerm(query);
        setIsExpanded(false); // Reset expansion on new search
    }, [query]);

    const getFilteredProducts = () => {
        const lowerTerm = searchTerm.toLowerCase().trim();

        // Handle "Visual Match" from image search
        if (lowerTerm.startsWith("visual match")) {
            // Check if it's a specific color match
            if (lowerTerm.includes(":")) {
                const parts = lowerTerm.split(":");
                const targetHex = parts[1]?.trim();

                if (targetHex && targetHex.startsWith("#")) {
                    // Helper to calculate color distance (duplicate of outside function, but needed here for filter scope if not moved out)
                    const getDist = (h1: string, h2: string) => {
                        const r1 = parseInt(h1.substring(1, 3), 16);
                        const g1 = parseInt(h1.substring(3, 5), 16);
                        const b1 = parseInt(h1.substring(5, 7), 16);
                        const r2 = parseInt(h2.substring(1, 3), 16);
                        const g2 = parseInt(h2.substring(3, 5), 16);
                        const b2 = parseInt(h2.substring(5, 7), 16);
                        return Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2));
                    };

                    return MOCK_PRODUCTS.filter(p =>
                        p.colors && p.colors.some(c => getDist(c, targetHex) < 150)
                    ).slice(0, 48);
                }
            }

            // Return a curated subset for generic visual search
            return MOCK_PRODUCTS
                .filter(p => p.rating >= 4.5 || p.discount >= 30) // Example criteria for visual matches
                .sort(() => 0.5 - Math.random()) // Randomize for variety
                .slice(0, 24); // Show a good selection
        }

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

    const handleVoiceSearch = useCallback(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            // @ts-ignore
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                setIsListening(true);
            };

            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setSearchTerm(transcript);
                saveToRecent(transcript);
                router.push(`/search?q=${encodeURIComponent(transcript)}`);
                setIsListening(false);
            };

            recognition.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognition.start();
        } else {
            alert('Voice search is not supported in this browser.');
        }
    }, [router]);

    // Helper to extract dominant color from image
    const getDominantColor = (imageSrc: string): Promise<string> => {
        return new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = "Anonymous";
            img.src = imageSrc;
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                if (!ctx) return resolve("#000000");

                canvas.width = 1;
                canvas.height = 1;
                ctx.drawImage(img, 0, 0, 1, 1);
                const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;

                // Convert to Hex
                const hex = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
                resolve(hex);
            };
            img.onerror = () => resolve("#000000"); // Fallback
        });
    };

    // Helper to calculate color distance
    const getColorDistance = (hex1: string, hex2: string) => {
        // Simple RGB distance
        const r1 = parseInt(hex1.substring(1, 3), 16);
        const g1 = parseInt(hex1.substring(3, 5), 16);
        const b1 = parseInt(hex1.substring(5, 7), 16);

        const r2 = parseInt(hex2.substring(1, 3), 16);
        const g2 = parseInt(hex2.substring(3, 5), 16);
        const b2 = parseInt(hex2.substring(5, 7), 16);

        return Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2));
    };

    const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const result = reader.result as string;
                setImagePreview(result);

                // 1. Exact Name Match (Reverse Image Search Simulation)
                const rawName = file.name.replace(/\.[^/.]+$/, "").replace(/\s\(\d+\)$/, "");
                const exactMatch = MOCK_PRODUCTS.find(p => p.images.some(img => img.includes(rawName)) || p.image.includes(rawName));

                if (exactMatch) {
                    setSearchTerm(exactMatch.name);
                    saveToRecent(exactMatch.name);
                    return;
                }

                // 2. REAL Content Analysis: Dominant Color Extraction
                try {
                    const dominantColor = await getDominantColor(result);

                    // Find products with similar colors (Threshold < 120 is decent similarity)
                    const colorMatches = MOCK_PRODUCTS.filter(p =>
                        p.colors && p.colors.some(c => getColorDistance(c, dominantColor) < 120)
                    );

                    if (colorMatches.length > 0) {
                        // We set a special internal search term to trigger a custom filter
                        setSearchTerm(`Visual Match: ${dominantColor}`);
                        saveToRecent(`Visual Match`);
                        return;
                    }

                } catch (e) {
                    console.error("Color extraction failed", e);
                }

                // 3. Fallback Heuristics (Filename keywords)
                const productTypes = ['Tee', 'Hoodie', 'Joggers', 'Shell', 'Parka', 'Gilet', 'Trousers', 'Jumper', 'Cargo', 'Denim', 'Jacket', 'Vest', 'Windbreaker', 'Bomber', 'Shorts', 'Skirt'];
                const cleanName = rawName.replace(/[-_]/g, " ");
                const foundTypes = productTypes.filter(t => cleanName.toLowerCase().includes(t.toLowerCase()));

                if (foundTypes.length > 0) {
                    setSearchTerm(foundTypes.join(" "));
                    saveToRecent("Visual: " + foundTypes.join(" "));
                } else {
                    setSearchTerm("Visual Match");
                    saveToRecent("Visual Match");
                }
            };
            reader.readAsDataURL(file);
        }
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            saveToRecent(searchTerm.trim());
            router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
        }
        setShowSuggestions(false);
    };

    return (
        <div className="bg-[#FDFBF7] min-h-screen relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 pt-48 pb-32 max-w-[1600px] relative z-10">
                <BackButton className="mb-12" />
                <div className="max-w-5xl mx-auto mb-32 text-center relative z-[100]">
                    <span className="text-maroon font-black tracking-[1em] uppercase text-[10px] mb-10 block opacity-60" data-aos="fade-up">The Archive Search</span>
                    <h1 className="text-5xl md:text-7xl font-heading font-black uppercase mb-16 tracking-tighter text-slate leading-none" data-aos="fade-up" data-aos-delay="100">
                        Discover <span className="text-maroon italic">Pieces</span>
                    </h1>
                    <form
                        onSubmit={handleSearch}
                        className="relative group max-w-3xl mx-auto transform transition-all duration-700"
                        data-aos="fade-up"
                        data-aos-delay="200"
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    >
                        {/* Glassmorphism Background for Input - Improved Visibility */}
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-[3rem] border border-white/80 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] opacity-100 transition-all duration-700" />

                        <div className="relative flex items-center">
                            <SearchIcon className="absolute left-8 w-8 h-8 text-slate/40 group-focus-within:text-maroon transition-colors duration-500" />
                            <Input
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="IDENTIFY YOUR GARMENT..."
                                className="w-full bg-transparent border-none outline-none text-xl md:text-2xl font-heading font-black uppercase tracking-widest text-slate-900 placeholder:text-slate/40 px-24 py-12 rounded-[3rem] h-auto focus-visible:ring-0 shadow-none transition-all duration-700 relative z-10"
                            />

                            <div className="absolute right-6 flex items-center gap-3 z-20">
                                {/* Voice Search */}
                                <button
                                    type="button"
                                    onClick={handleVoiceSearch}
                                    className={`p-3 rounded-full transition-all duration-300 ${isListening ? 'bg-maroon text-white animate-pulse' : 'hover:bg-slate/10 text-slate/40 hover:text-maroon'}`}
                                    title="Voice Search"
                                >
                                    <Mic size={24} />
                                </button>

                                {/* Image Search */}
                                <div className="relative">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        title="Search by Image"
                                    />
                                    <button
                                        type="button"
                                        className="p-3 rounded-full hover:bg-slate/10 text-slate/40 hover:text-maroon transition-all duration-300"
                                    >
                                        <ImageIcon size={24} />
                                    </button>
                                </div>

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchTerm("");
                                            setImagePreview(null);
                                        }}
                                        className="p-3 rounded-full hover:bg-slate/10 text-slate/40 hover:text-maroon transition-all duration-300"
                                    >
                                        <X size={24} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Image Preview */}
                        {imagePreview && (
                            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md p-2 rounded-xl border border-white/50 shadow-lg animate-in slide-in-from-top-4 fade-in duration-500 z-50">
                                <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                                    <img src={imagePreview} alt="Search Preview" className="w-full h-full object-cover" />
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // Prevent form submit or other events
                                            setImagePreview(null);
                                        }}
                                        type="button"
                                        className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                                    >
                                        <X className="text-white w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Suggestions Dropdown */}
                        {showSuggestions && !imagePreview && (searchTerm.length > 0 || filteredKeywords.length > 0 || recentSearches.length > 0) && (
                            <div className="absolute top-full left-0 right-0 mt-4 bg-white/90 border border-white/60 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] p-12 z-[110] animate-in fade-in slide-in-from-top-6 duration-700 overflow-hidden backdrop-blur-3xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                                    {/* Left Column: Recent Searches & Keywords */}
                                    <div className="space-y-8">
                                        {/* Recent Searches */}
                                        {recentSearches.length > 0 && searchTerm.length === 0 && (
                                            <div className="space-y-4">
                                                <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px]">Recent Searches</span>
                                                <div className="flex flex-col gap-2">
                                                    {recentSearches.map((recent, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="group flex items-center justify-between px-4 py-3 bg-slate/5 hover:bg-slate/10 rounded-xl transition-all"
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setSearchTerm(recent);
                                                                    saveToRecent(recent);
                                                                    router.push(`/search?q=${encodeURIComponent(recent)}`);
                                                                }}
                                                                className="flex-1 text-left text-[11px] uppercase font-bold tracking-widest text-slate-800"
                                                            >
                                                                {recent}
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    removeRecentSearch(recent);
                                                                }}
                                                                className="opacity-0 group-hover:opacity-100 p-1 text-slate/40 hover:text-maroon transition-all"
                                                            >
                                                                <X size={14} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Trending Keywords */}
                                        {searchTerm.length > 0 && (
                                            <div className="space-y-4">
                                                <div className="flex flex-col gap-2">
                                                    <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px]">Curation Guidance</span>
                                                    {targetCategory && <span className="text-[8px] uppercase tracking-widest font-bold text-slate/40">Targeting Archive: {targetCategory}</span>}
                                                </div>
                                                <div className="flex flex-wrap gap-3">
                                                    {filteredKeywords.map((keyword, idx) => (
                                                        <button
                                                            key={idx}
                                                            type="button"
                                                            onClick={() => {
                                                                setSearchTerm(keyword);
                                                                saveToRecent(keyword);
                                                                router.push(`/search?q=${encodeURIComponent(keyword)}`);
                                                            }}
                                                            className="px-6 py-4 bg-slate/5 hover:bg-maroon hover:text-white rounded-full text-[10px] uppercase font-bold tracking-widest transition-all duration-300"
                                                        >
                                                            {keyword}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Right Column: Product Highlights */}
                                    {directHits.length > 0 && (
                                        <div className="space-y-8">
                                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px]">Archive Highlights</span>
                                            <div className="grid grid-cols-2 gap-4">
                                                {directHits.map((hit) => (
                                                    <button
                                                        key={hit.id}
                                                        onClick={() => {
                                                            setSearchTerm(hit.name);
                                                            saveToRecent(hit.name);
                                                            router.push(`/search?q=${encodeURIComponent(hit.name)}`);
                                                        }}
                                                        className="flex items-center gap-4 group/hit p-2 hover:bg-slate/5 rounded-2xl transition-all"
                                                    >
                                                        <div className="w-14 h-14 relative overflow-hidden rounded-xl bg-slate/5">
                                                            <img src={hit.image} alt={hit.name} className="object-cover w-full h-full" />
                                                        </div>
                                                        <div className="flex flex-col items-start overflow-hidden">
                                                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-800 truncate w-full">{hit.name}</span>
                                                            <span className="text-[9px] uppercase tracking-widest text-maroon font-black">₹{hit.price}</span>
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
                            <div className="flex items-center gap-4">
                                <span className="w-2 h-2 rounded-full bg-maroon animate-pulse" />
                                <p className="text-slate/40 text-[11px] uppercase tracking-[0.4em] font-medium">
                                    Archive Results for <span className="text-slate font-black">"{searchTerm}"</span>
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <span className="text-maroon font-black tracking-[0.4em] uppercase text-[9px]">Discovery Mode</span>
                                <h2 className="text-2xl font-heading font-black uppercase tracking-tight text-slate">Archive <span className="text-maroon italic">Gems</span></h2>
                                <p className="text-slate/30 text-[9px] uppercase tracking-widest font-bold">Showcasing the highest-rated items and significant reductions.</p>
                            </div>
                        )}
                    </div>

                    {filteredProducts.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-8 gap-y-16">
                                {displayProducts.map((product, idx) => (
                                    <div key={product.id} className="animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 50}ms` }}>
                                        <ProductCard product={product} />
                                    </div>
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
                                        <div className="w-20 h-20 rounded-full border border-maroon/20 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-cream transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-90 shadow-lg">
                                            <SearchIcon className="w-8 h-8" />
                                        </div>
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-52 bg-white rounded-[4rem] border-2 border-slate/5 shadow-2xl" data-aos="fade-up">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-8 block opacity-60">Zero Hits</span>
                            <h3 className="text-4xl lg:text-5xl font-heading font-black text-slate uppercase tracking-widest mb-6 italics">No items found</h3>
                            <p className="text-slate/40 text-[11px] uppercase tracking-[0.3em] mb-12">The requested search query yielded no matches within the archive.</p>
                            <button onClick={() => setSearchTerm("")} className="text-slate hover:text-maroon underline underline-offset-8 uppercase tracking-widest text-[10px] font-black transition-colors">Clear Criteria</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center p-40 h-screen"><Loader2 className="animate-spin text-maroon w-12 h-12" /></div>}>
            <SearchContent />
        </Suspense>
    );
}
