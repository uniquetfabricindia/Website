"use client";
import React, { use, useState, useEffect } from 'react';
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductCard from "@/components/shop/ProductCard";
import ProductCardSkeleton from "@/components/shop/ProductCardSkeleton";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MOCK_PRODUCTS } from "@/lib/data";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { BackButton } from "@/components/global/BackButton";

export default function ShopPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = use(params);
    const [sortBy, setSortBy] = React.useState("featured");
    const [isLoading, setIsLoading] = useState(true);

    // Simulate Loading
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, [category]);

    // Lifted Filter State
    const [priceRange, setPriceRange] = React.useState([0, 15000]);
    const [discountRange, setDiscountRange] = React.useState([0, 100]);
    const [selectedSizes, setSelectedSizes] = React.useState<string[]>([]);
    const [selectedColors, setSelectedColors] = React.useState<string[]>([]);
    const [selectedSubCats, setSelectedSubCats] = React.useState<string[]>([]);
    const [minRating, setMinRating] = React.useState(0);
    const [selectedAvailability, setSelectedAvailability] = React.useState<string[]>([]);

    // New Women's Filters State
    const [exclusiveOnline, setExclusiveOnline] = React.useState(false);
    const [selectedCollections, setSelectedCollections] = React.useState<string[]>([]);
    const [selectedDressStyles, setSelectedDressStyles] = React.useState<string[]>([]);
    const [selectedPatterns, setSelectedPatterns] = React.useState<string[]>([]);
    const [selectedProductTypes, setSelectedProductTypes] = React.useState<string[]>([]);
    const [selectedFabrics, setSelectedFabrics] = React.useState<string[]>([]);
    const [selectedFits, setSelectedFits] = React.useState<string[]>([]);
    const [selectedLengths, setSelectedLengths] = React.useState<string[]>([]);
    const [selectedOccasions, setSelectedOccasions] = React.useState<string[]>([]);
    const [selectedWaistRises, setSelectedWaistRises] = React.useState<string[]>([]);
    const [selectedSleeves, setSelectedSleeves] = React.useState<string[]>([]);
    // Men's Specific
    const [selectedNecks, setSelectedNecks] = React.useState<string[]>([]);

    const [searchQuery, setSearchQuery] = React.useState("");

    const normalizedCategory = category === 'new-arrivals' ? 'New Arrivals' : category.charAt(0).toUpperCase() + category.slice(1);

    // Reset All Filters
    const handleReset = () => {
        setPriceRange([0, 15000]);
        setDiscountRange([0, 100]);
        setSelectedSizes([]);
        setSelectedColors([]);
        setSelectedSubCats([]);
        setMinRating(0);
        setSortBy("featured");
        setSearchQuery("");
        setSelectedAvailability([]);

        // Reset Women's Filters
        setExclusiveOnline(false);
        setSelectedCollections([]);
        setSelectedDressStyles([]);
        setSelectedPatterns([]);
        setSelectedProductTypes([]);
        setSelectedFabrics([]);
        setSelectedFits([]);
        setSelectedLengths([]);
        setSelectedOccasions([]);
        setSelectedWaistRises([]);
        setSelectedSleeves([]);
        // Reset Men's
        setSelectedNecks([]);
    };

    // Advanced Filter and Sort implementation
    const getProcessedProducts = () => {
        let filtered = MOCK_PRODUCTS.filter(p => {
            // Category Filter
            const categoryMatch = category === 'all' || category === 'new-arrivals'
                ? true
                : p.category.toLowerCase() === category.toLowerCase();

            // Search Query Filter
            const searchMatch = !searchQuery ||
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase());

            // Sub-category (Mock logic for specific types like 'T-Shirts')
            const subCatMatch = selectedSubCats.length === 0 || selectedSubCats.some(sc => p.name.includes(sc));

            // Price Filter
            const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];

            // Discount Filter
            const discountMatch = p.discount >= discountRange[0] && p.discount <= discountRange[1];

            // Size Filter
            const sizeMatch = selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s));

            // Color Filter (Simplified hex/group match)
            const colorMatch = selectedColors.length === 0 || p.colors.some(c => selectedColors.includes(c));

            // Rating Filter
            const ratingMatch = p.rating >= minRating;

            // Availability Filter
            const availabilityMatch = selectedAvailability.length === 0 || (
                (selectedAvailability.includes('In Stock') && p.inStock) ||
                (selectedAvailability.includes('Out of Stock') && !p.inStock)
            );

            // New Arrivals specific
            const newArrivalMatch = category === 'new-arrivals' ? p.isNew : true;

            // Women's Specific Filters
            let womenMatch = true;
            if (category === 'women') {
                const exclusiveMatch = !exclusiveOnline || p.exclusiveOnline === true;
                const collectionMatch = selectedCollections.length === 0 || (p.collection ? selectedCollections.includes(p.collection) : false);
                const dressStyleMatch = selectedDressStyles.length === 0 || (p.dressStyle ? selectedDressStyles.includes(p.dressStyle) : false);
                const patternMatch = selectedPatterns.length === 0 || (p.pattern ? selectedPatterns.includes(p.pattern) : false);
                const productTypeMatch = selectedProductTypes.length === 0 || (p.productType ? selectedProductTypes.includes(p.productType) : false);
                const fabricMatch = selectedFabrics.length === 0 || (p.fabric ? selectedFabrics.includes(p.fabric) : false);
                const fitMatch = selectedFits.length === 0 || (p.fit ? selectedFits.includes(p.fit) : false);
                const lengthMatch = selectedLengths.length === 0 || (p.length ? selectedLengths.includes(p.length) : false);
                const occasionMatch = selectedOccasions.length === 0 || (p.occasion ? selectedOccasions.includes(p.occasion) : false);
                const waistRiseMatch = selectedWaistRises.length === 0 || (p.waistRise ? selectedWaistRises.includes(p.waistRise) : false);
                const sleevesMatch = selectedSleeves.length === 0 || (p.sleeves ? selectedSleeves.includes(p.sleeves) : false);

                womenMatch = exclusiveMatch && collectionMatch && dressStyleMatch && patternMatch && productTypeMatch && fabricMatch && fitMatch && lengthMatch && occasionMatch && waistRiseMatch && sleevesMatch;
            }

            // Men's Specific Filters
            let menMatch = true;
            if (category === 'men') {
                const productTypeMatch = selectedProductTypes.length === 0 || (p.productType ? selectedProductTypes.includes(p.productType) : false);
                const fabricMatch = selectedFabrics.length === 0 || (p.fabric ? selectedFabrics.includes(p.fabric) : false);
                const patternMatch = selectedPatterns.length === 0 || (p.pattern ? selectedPatterns.includes(p.pattern) : false);
                const neckMatch = selectedNecks.length === 0 || (p.neck ? selectedNecks.includes(p.neck) : false);
                const sleevesMatch = selectedSleeves.length === 0 || (p.sleeves ? selectedSleeves.includes(p.sleeves) : false);
                const occasionMatch = selectedOccasions.length === 0 || (p.occasion ? selectedOccasions.includes(p.occasion) : false);
                const waistRiseMatch = selectedWaistRises.length === 0 || (p.waistRise ? selectedWaistRises.includes(p.waistRise) : false);
                const fitMatch = selectedFits.length === 0 || (p.fit ? selectedFits.includes(p.fit) : false);

                menMatch = productTypeMatch && fabricMatch && patternMatch && neckMatch && sleevesMatch && occasionMatch && waistRiseMatch && fitMatch;
            }

            // Kids' Specific Filters
            let kidsMatch = true;
            if (category === 'kids') {
                const productTypeMatch = selectedProductTypes.length === 0 || (p.productType ? selectedProductTypes.includes(p.productType) : false);
                const fabricMatch = selectedFabrics.length === 0 || (p.fabric ? selectedFabrics.includes(p.fabric) : false);
                const patternMatch = selectedPatterns.length === 0 || (p.pattern ? selectedPatterns.includes(p.pattern) : false);
                const neckMatch = selectedNecks.length === 0 || (p.neck ? selectedNecks.includes(p.neck) : false);
                const sleevesMatch = selectedSleeves.length === 0 || (p.sleeves ? selectedSleeves.includes(p.sleeves) : false);
                const occasionMatch = selectedOccasions.length === 0 || (p.occasion ? selectedOccasions.includes(p.occasion) : false);
                const waistRiseMatch = selectedWaistRises.length === 0 || (p.waistRise ? selectedWaistRises.includes(p.waistRise) : false);
                const fitMatch = selectedFits.length === 0 || (p.fit ? selectedFits.includes(p.fit) : false);

                kidsMatch = productTypeMatch && fabricMatch && patternMatch && neckMatch && sleevesMatch && occasionMatch && waistRiseMatch && fitMatch;
            }

            return categoryMatch && searchMatch && subCatMatch && priceMatch && discountMatch && sizeMatch && colorMatch && ratingMatch && availabilityMatch && newArrivalMatch && womenMatch && menMatch && kidsMatch;
        });

        switch (sortBy) {
            case "newest":
                return [...filtered].sort((a, b) => (new Date(b.addedDate || 0).getTime() - new Date(a.addedDate || 0).getTime()));
            case "price-low":
                return [...filtered].sort((a, b) => a.price - b.price);
            case "price-high":
                return [...filtered].sort((a, b) => b.price - a.price);
            case "popularity":
                return [...filtered].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
            default:
                return filtered;
        }
    };

    const products = getProcessedProducts();
    const totalPossible = MOCK_PRODUCTS.filter(p =>
        category === 'all' || category === 'new-arrivals' ? true : p.category.toLowerCase() === category.toLowerCase()
    ).length;

    return (
        <div className="bg-[#FDFBF7] min-h-screen relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8 py-12 pt-32 relative z-10">
                {/* Breadcrumbs - Left Aligned & High Visibility */}
                <div className="mb-6">
                    <BackButton className="mb-4" />
                </div>
                <div className="mb-10 flex justify-start">
                    <Breadcrumb className="text-slate/40">
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/" className="hover:text-maroon transition-colors uppercase tracking-widest text-[10px] font-bold">Home</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="text-slate/10" />
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/shop/all" className="hover:text-maroon transition-colors uppercase tracking-widest text-[10px] font-bold">Shop</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="text-slate/10" />
                            <BreadcrumbItem>
                                <BreadcrumbPage className="text-maroon font-bold uppercase tracking-widest text-[10px]">{normalizedCategory}</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar (Desktop) */}
                    <aside className="hidden lg:block w-[300px] flex-shrink-0">
                        <FilterSidebar
                            category={category}
                            searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                            priceRange={priceRange} setPriceRange={setPriceRange}
                            discountRange={discountRange} setDiscountRange={setDiscountRange}
                            selectedSizes={selectedSizes} setSelectedSizes={setSelectedSizes}
                            selectedColors={selectedColors} setSelectedColors={setSelectedColors}
                            selectedSubCats={selectedSubCats} setSelectedSubCats={setSelectedSubCats}
                            minRating={minRating} setMinRating={setMinRating}
                            onReset={handleReset}

                            // Women's Specific Props
                            exclusiveOnline={exclusiveOnline}
                            setExclusiveOnline={setExclusiveOnline}
                            selectedCollections={selectedCollections}
                            setSelectedCollections={setSelectedCollections}
                            selectedDressStyles={selectedDressStyles}
                            setSelectedDressStyles={setSelectedDressStyles}
                            selectedPatterns={selectedPatterns}
                            setSelectedPatterns={setSelectedPatterns}
                            selectedProductTypes={selectedProductTypes}
                            setSelectedProductTypes={setSelectedProductTypes}
                            selectedFabrics={selectedFabrics}
                            setSelectedFabrics={setSelectedFabrics}
                            selectedFits={selectedFits}
                            setSelectedFits={setSelectedFits}
                            selectedLengths={selectedLengths}
                            setSelectedLengths={setSelectedLengths}
                            selectedOccasions={selectedOccasions}
                            setSelectedOccasions={setSelectedOccasions}
                            selectedWaistRises={selectedWaistRises}
                            setSelectedWaistRises={setSelectedWaistRises}
                            selectedSleeves={selectedSleeves}
                            setSelectedSleeves={setSelectedSleeves}

                            // Men's Specific Props
                            selectedNecks={selectedNecks}
                            setSelectedNecks={setSelectedNecks}
                            // Availability
                            selectedAvailability={selectedAvailability}
                            setSelectedAvailability={setSelectedAvailability}
                        />
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Header & Controls - Architectural Logic */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 border-b border-slate/5 pb-10">
                            <div className="text-left">
                                <span className="text-maroon font-black tracking-[0.8em] uppercase text-[10px] mb-4 block opacity-60">The Collection</span>
                                <h1 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter text-slate italic leading-none">{normalizedCategory}</h1>
                                <p className="text-slate/40 text-[10px] uppercase tracking-[0.4em] font-black mt-4">Curated Selection: <span className="text-slate font-black">{products.length}</span> of {totalPossible} Items</p>
                            </div>

                            <div className="flex items-center gap-6 w-full md:w-auto">
                                {/* Mobile Filter */}
                                <div className="lg:hidden">
                                    <Sheet>
                                        <SheetTrigger asChild>
                                            <Button variant="outline" className="gap-3 border-slate/10 text-slate hover:bg-slate/5 rounded-full px-6 py-6 text-[10px] uppercase tracking-widest font-black">
                                                <SlidersHorizontal size={14} /> Filters
                                            </Button>
                                        </SheetTrigger>
                                        <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto bg-cream border-r-slate/5 p-8">
                                            <div className="mb-10">
                                                <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px] mb-2 block">Curation</span>
                                                <h2 className="text-2xl font-body font-light uppercase tracking-widest text-slate">Filters</h2>
                                            </div>
                                            <FilterSidebar
                                                category={category}
                                                searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                                                priceRange={priceRange} setPriceRange={setPriceRange}
                                                discountRange={discountRange} setDiscountRange={setDiscountRange}
                                                selectedSizes={selectedSizes} setSelectedSizes={setSelectedSizes}
                                                selectedColors={selectedColors} setSelectedColors={setSelectedColors}
                                                selectedSubCats={selectedSubCats} setSelectedSubCats={setSelectedSubCats}
                                                minRating={minRating} setMinRating={setMinRating}
                                                onReset={handleReset}

                                                // Women's Specific Props
                                                exclusiveOnline={exclusiveOnline}
                                                setExclusiveOnline={setExclusiveOnline}
                                                selectedCollections={selectedCollections}
                                                setSelectedCollections={setSelectedCollections}
                                                selectedDressStyles={selectedDressStyles}
                                                setSelectedDressStyles={setSelectedDressStyles}
                                                selectedPatterns={selectedPatterns}
                                                setSelectedPatterns={setSelectedPatterns}
                                                selectedProductTypes={selectedProductTypes}
                                                setSelectedProductTypes={setSelectedProductTypes}
                                                selectedFabrics={selectedFabrics}
                                                setSelectedFabrics={setSelectedFabrics}
                                                selectedFits={selectedFits}
                                                setSelectedFits={setSelectedFits}
                                                selectedLengths={selectedLengths}
                                                setSelectedLengths={setSelectedLengths}
                                                selectedOccasions={selectedOccasions}
                                                setSelectedOccasions={setSelectedOccasions}
                                                selectedWaistRises={selectedWaistRises}
                                                setSelectedWaistRises={setSelectedWaistRises}
                                                selectedSleeves={selectedSleeves}
                                                setSelectedSleeves={setSelectedSleeves}

                                                // Men's Specific Props
                                                selectedNecks={selectedNecks}
                                                setSelectedNecks={setSelectedNecks}
                                                // Availability
                                                selectedAvailability={selectedAvailability}
                                                setSelectedAvailability={setSelectedAvailability}
                                            />
                                        </SheetContent>
                                    </Sheet>
                                </div>

                                {/* Sort - Premium Minimalist */}
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate/40 hidden sm:block">Sort By</span>
                                    <Select value={sortBy} onValueChange={setSortBy}>
                                        <SelectTrigger className="w-[180px] bg-white border border-slate/10 text-slate hover:border-maroon/30 transition-all duration-300 rounded-full px-5 py-5 text-[10px] uppercase tracking-widest font-bold shadow-sm hover:shadow-md">
                                            <div className="flex items-center gap-2">
                                                <ArrowUpDown size={12} className="text-maroon/80" />
                                                <SelectValue placeholder="Featured" />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent align="end" className="bg-white/90 backdrop-blur-xl border-slate/10 text-slate rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] p-2 min-w-[200px]">
                                            <SelectItem value="featured" className="focus:bg-slate/5 focus:text-maroon rounded-xl text-[10px] uppercase tracking-widest font-bold py-3 pl-4 transition-colors cursor-pointer mb-1">Featured Collection</SelectItem>
                                            <SelectItem value="newest" className="focus:bg-slate/5 focus:text-maroon rounded-xl text-[10px] uppercase tracking-widest font-bold py-3 pl-4 transition-colors cursor-pointer mb-1">Newest Arrivals</SelectItem>
                                            <SelectItem value="popularity" className="focus:bg-slate/5 focus:text-maroon rounded-xl text-[10px] uppercase tracking-widest font-bold py-3 pl-4 transition-colors cursor-pointer mb-1">Popularity</SelectItem>
                                            <SelectItem value="price-low" className="focus:bg-slate/5 focus:text-maroon rounded-xl text-[10px] uppercase tracking-widest font-bold py-3 pl-4 transition-colors cursor-pointer mb-1">Price: Low to High</SelectItem>
                                            <SelectItem value="price-high" className="focus:bg-slate/5 focus:text-maroon rounded-xl text-[10px] uppercase tracking-widest font-bold py-3 pl-4 transition-colors cursor-pointer">Price: High to Low</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        {isLoading ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6 gap-x-5 gap-y-12">
                                {[...Array(10)].map((_, i) => (
                                    <ProductCardSkeleton key={i} />
                                ))}
                            </div>
                        ) : products.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6 gap-x-5 gap-y-12">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 bg-white rounded-[4rem] border-2 border-slate/5 shadow-2xl">
                                <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-6 block opacity-60">Zero Hits</span>
                                <h3 className="text-3xl font-heading font-black mb-4 text-slate uppercase tracking-widest italic">No products found</h3>
                                <p className="text-slate/40 text-xs uppercase tracking-[0.3em] font-black">The requested archive subset is currently empty.</p>
                                <Button
                                    onClick={handleReset}
                                    variant="outline"
                                    className="mt-8 border-2 border-slate/5 text-slate hover:bg-maroon hover:text-white rounded-full px-10 h-16 text-[10px] uppercase tracking-widest font-black transition-all shadow-xl hover:scale-105"
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
