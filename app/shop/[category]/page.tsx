"use client";
import React, { use } from 'react';
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductCard from "@/components/shop/ProductCard";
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

export default function ShopPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = use(params);
    const [sortBy, setSortBy] = React.useState("featured");

    // Lifted Filter State
    const [priceRange, setPriceRange] = React.useState([0, 15000]);
    const [discountRange, setDiscountRange] = React.useState([0, 100]);
    const [selectedSizes, setSelectedSizes] = React.useState<string[]>([]);
    const [selectedColors, setSelectedColors] = React.useState<string[]>([]);
    const [selectedSubCats, setSelectedSubCats] = React.useState<string[]>([]);
    const [minRating, setMinRating] = React.useState(0);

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

            // New Arrivals specific
            const newArrivalMatch = category === 'new-arrivals' ? p.isNew : true;

            return categoryMatch && searchMatch && subCatMatch && priceMatch && discountMatch && sizeMatch && colorMatch && ratingMatch && newArrivalMatch;
        });

        switch (sortBy) {
            case "price-low":
                return [...filtered].sort((a, b) => a.price - b.price);
            case "price-high":
                return [...filtered].sort((a, b) => b.price - a.price);
            case "newest":
                return [...filtered].sort((a, b) => (a.isNew ? -1 : 1));
            default:
                return filtered;
        }
    };

    const products = getProcessedProducts();
    const totalPossible = MOCK_PRODUCTS.filter(p =>
        category === 'all' || category === 'new-arrivals' ? true : p.category.toLowerCase() === category.toLowerCase()
    ).length;

    return (
        <div className="bg-cream/20 min-h-screen">
            <div className="container mx-auto px-6 py-12 pt-32">
                {/* Breadcrumbs - Left Aligned & High Visibility */}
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

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Sidebar (Desktop) */}
                    <aside className="hidden lg:block w-1/4 min-w-[300px]">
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
                        />
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Header & Controls - Architectural Logic */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 border-b border-slate/5 pb-10">
                            <div className="text-left">
                                <span className="text-maroon font-black tracking-[0.8em] uppercase text-[10px] mb-4 block">The Collection</span>
                                <h1 className="text-5xl font-body font-light uppercase tracking-[0.3em] text-slate mb-4">{normalizedCategory}</h1>
                                <p className="text-slate/40 text-[10px] uppercase tracking-[0.4em] font-medium">Archive Selection: <span className="text-slate font-bold">{products.length}</span> of {totalPossible} Artifacts</p>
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
                                            />
                                        </SheetContent>
                                    </Sheet>
                                </div>

                                {/* Sort */}
                                <div className="flex items-center gap-4">
                                    <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate/30 hidden sm:block">Sort By:</span>
                                    <Select value={sortBy} onValueChange={setSortBy}>
                                        <SelectTrigger className="w-[200px] bg-white border-slate/10 text-slate focus:ring-maroon hover:bg-slate/5 transition-all rounded-full px-6 py-6 text-[10px] uppercase tracking-widest font-bold h-auto">
                                            <SelectValue placeholder="Featured" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-slate/5 text-slate rounded-2xl shadow-2xl p-2">
                                            <SelectItem value="featured" className="focus:bg-slate/5 focus:text-maroon rounded-lg text-[10px] uppercase tracking-widest font-bold py-3 transition-colors cursor-pointer">Featured</SelectItem>
                                            <SelectItem value="newest" className="focus:bg-slate/5 focus:text-maroon rounded-lg text-[10px] uppercase tracking-widest font-bold py-3 transition-colors cursor-pointer">Newest Arrivals</SelectItem>
                                            <SelectItem value="price-low" className="focus:bg-slate/5 focus:text-maroon rounded-lg text-[10px] uppercase tracking-widest font-bold py-3 transition-colors cursor-pointer">Price: Low to High</SelectItem>
                                            <SelectItem value="price-high" className="focus:bg-slate/5 focus:text-maroon rounded-lg text-[10px] uppercase tracking-widest font-bold py-3 transition-colors cursor-pointer">Price: High to Low</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-8 gap-y-16">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 bg-slate/5 rounded-[4rem] border border-slate/5 backdrop-blur-sm">
                                <span className="text-maroon font-black tracking-[0.5em] uppercase text-[10px] mb-6 block">Zero Hits</span>
                                <h3 className="text-3xl font-body font-light mb-4 text-slate uppercase tracking-widest">No products found</h3>
                                <p className="text-slate/40 text-xs uppercase tracking-[0.3em]">The requested archive subset is currently empty.</p>
                                <Button
                                    onClick={handleReset}
                                    variant="outline"
                                    className="mt-8 border-maroon text-maroon hover:bg-maroon hover:text-white rounded-full px-10 py-6 text-[10px] uppercase tracking-widest font-bold"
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
