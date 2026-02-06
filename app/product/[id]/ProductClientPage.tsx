"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_PRODUCTS } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { Heart, Minus, Plus, ShoppingBag, Star, Share2, Truck, RotateCcw, ShieldCheck, Leaf, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/shop/ProductCard";
import { getColorName } from "@/lib/colors";
import SizeGuide from "@/components/shop/SizeGuide";

export default function ProductClientPage({ params }: { params: { id: string } }) {
    const id = params.id;
    const product = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];
    const { addToCart } = useCartStore();
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlistStore();

    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState(product.image);
    const [activeIndex, setActiveIndex] = useState(0);

    const isWishlisted = isInWishlist(product.id);
    const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    const images = product.images || [product.image];

    const nextImage = () => setActiveIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

    const handleAddToCart = () => {
        addToCart(product, selectedSize, selectedColor);
        toast.success(`Succesfully added ${product.name} to your bag!`, {
            style: { background: '#fcfbf9', color: '#2c3e50', border: '1px solid #800000' }
        });
    };

    const handleWishlist = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
            toast.info("Removed from your wishlist");
        } else {
            addToWishlist(product);
            toast.success("Added to your exclusive wishlist", {
                icon: <Heart className="fill-maroon text-maroon" />
            });
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: `Unique T. | ${product.name}`,
            text: product.description,
            url: typeof window !== "undefined" ? window.location.href : "",
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                toast.success("Product link copied to clipboard!");
            }
        } catch (err) {
            console.error("Error sharing:", err);
        }
    };

    return (
        <div className="min-h-screen pb-32">
            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="flex flex-col lg:flex-row gap-20 xl:gap-32 items-start">
                    {/* Left: Enhanced Image Gallery */}
                    <div className="w-full lg:w-[55%] sticky top-32">
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Desktop Thumbnails */}
                            <div className="hidden md:flex flex-col gap-6 w-24">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        className={cn(
                                            "relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 border-2 group",
                                            activeIndex === idx ? "border-maroon shadow-2xl scale-105" : "border-transparent opacity-40 hover:opacity-100"
                                        )}
                                        onClick={() => setActiveIndex(idx)}
                                    >
                                        <Image src={img} alt={`${product.name} thumbnail ${idx}`} fill className="object-cover transition-transform group-hover:scale-110" />
                                    </button>
                                ))}
                            </div>

                            {/* Main Interactive Stage */}
                            <div className="flex-1 relative aspect-[3/4] rounded-[3rem] overflow-hidden bg-white shadow-3xl group">
                                <Image
                                    src={images[activeIndex]}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-all duration-1000 group-hover:scale-110"
                                    priority
                                />

                                {/* Overlay Controls */}
                                <div className="absolute inset-x-8 bottom-8 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="flex gap-3">
                                        <Button onClick={prevImage} variant="ghost" size="icon" className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white hover:bg-white hover:text-slate">
                                            <ChevronLeft size={24} />
                                        </Button>
                                        <Button onClick={nextImage} variant="ghost" size="icon" className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white hover:bg-white hover:text-slate">
                                            <ChevronRight size={24} />
                                        </Button>
                                    </div>
                                    <div className="bg-black/20 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20 text-white font-bold text-xs uppercase tracking-[0.2em]">
                                        {activeIndex + 1} / {images.length}
                                    </div>
                                </div>

                                {product.isNew && (
                                    <div className="absolute top-8 left-8 bg-gold text-slate font-black uppercase tracking-[0.3em] px-6 py-3 rounded-2xl shadow-2xl border border-white/30 backdrop-blur-md text-[10px] animate-pulse">
                                        The Signature Drop
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: Premium Details Stage */}
                    <div className="w-full lg:w-[45%] space-y-12">
                        <div className="glass-card p-10 md:p-14 rounded-[3.5rem] border-white/50 space-y-12 animate-slide-up">
                            <div className="space-y-6">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] mb-2 block animate-fade-in">{product.category}</span>
                                        <h1 className="text-5xl md:text-7xl font-heading font-black text-slate leading-[1.1] uppercase tracking-tighter">
                                            {product.name.split(' ').map((word, i) => (
                                                <span key={i} className={i === 1 ? "italic font-medium text-maroon block md:inline" : ""}>
                                                    {word}{" "}
                                                </span>
                                            ))}
                                        </h1>
                                    </div>
                                    <Button onClick={handleShare} variant="ghost" size="icon" className="rounded-full w-14 h-14 hover:bg-maroon/5 text-slate hover:text-maroon transition-all">
                                        <Share2 size={24} />
                                    </Button>
                                </div>

                                <div className="flex items-center gap-8 py-2">
                                    <div className="flex items-center text-maroon gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i >= Math.floor(product.rating) ? "text-slate/20" : ""} />
                                        ))}
                                    </div>
                                    <Separator orientation="vertical" className="h-4 bg-slate/10" />
                                    <span className="text-[11px] font-bold text-slate/40 uppercase tracking-[0.25em]">{product.reviewCount} Artisanal Reviews</span>
                                </div>

                                <div className="flex flex-wrap items-baseline gap-6 pt-6">
                                    <span className="text-6xl font-black text-slate tracking-tighter italic">₹{product.price}</span>
                                    <span className="text-2xl text-slate/20 line-through font-medium">₹{product.originalPrice}</span>
                                    <div className="px-5 py-2 bg-maroon/5 text-maroon rounded-full text-xs font-black uppercase tracking-widest border border-maroon/10">
                                        {product.discount}% OFF EXCLUSIVE
                                    </div>
                                </div>
                            </div>

                            <Separator className="bg-slate/5" />

                            <div className="space-y-10">
                                {/* Enhanced Color Selector */}
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <h3 className="font-heading font-bold text-sm text-slate uppercase tracking-[0.3em]">
                                            Curated <span className="text-maroon">Palette</span>
                                        </h3>
                                        <span className="text-[10px] uppercase font-bold text-slate/40 tracking-widest">{getColorName(selectedColor)}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-6">
                                        {product.colors.map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => setSelectedColor(color)}
                                                className={cn(
                                                    "w-14 h-14 rounded-full border-4 transition-all relative flex items-center justify-center ring-offset-4 hover:ring-2 ring-maroon/20",
                                                    selectedColor === color ? "border-maroon ring-4 ring-maroon/10 scale-110 shadow-xl" : "border-white shadow-md hover:scale-105"
                                                )}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Enhanced Size Selector */}
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <h3 className="font-heading font-bold text-sm text-slate uppercase tracking-[0.3em]">
                                            The <span className="text-maroon">Fit</span>
                                        </h3>
                                        <SizeGuide />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        {product.sizes.map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={cn(
                                                    "h-16 flex items-center justify-center rounded-2xl border-2 font-black transition-all text-xs uppercase tracking-[0.2em] relative overflow-hidden group",
                                                    selectedSize === size
                                                        ? "bg-slate text-cream border-slate shadow-2xl scale-[1.05]"
                                                        : "bg-white/50 text-slate border-slate/5 hover:border-maroon/30 hover:bg-white"
                                                )}
                                            >
                                                <span className="relative z-10">{size}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Enhanced Actions */}
                            <div className="flex flex-col gap-6 pt-10">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex items-center border-2 border-slate/5 rounded-3xl h-20 bg-white/50 p-2 gap-4 shadow-inner w-full sm:w-auto">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            disabled={quantity <= 1}
                                            className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-maroon/5 hover:text-maroon disabled:opacity-20 transition-all font-bold"
                                        >
                                            <Minus size={20} />
                                        </button>
                                        <span className="font-black text-xl w-8 text-center tabular-nums">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-maroon/5 hover:text-maroon transition-all font-bold"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                    <Button
                                        onClick={handleAddToCart}
                                        size="lg"
                                        className="flex-1 h-20 bg-maroon text-cream hover:bg-slate rounded-[2rem] text-sm font-black uppercase tracking-[0.3em] transition-all duration-500 shadow-2xl hover:shadow-maroon/20 group translate-y-0 hover:-translate-y-2 active:scale-95"
                                    >
                                        <ShoppingBag className="mr-4 w-6 h-6 transition-transform group-hover:rotate-12" /> Acquire This Drop
                                    </Button>
                                </div>

                                <Button
                                    onClick={handleWishlist}
                                    variant="ghost"
                                    size="lg"
                                    className={cn(
                                        "w-full h-20 rounded-[2rem] font-bold uppercase tracking-[0.25em] transition-all border-2",
                                        isWishlisted ? "bg-maroon/5 text-maroon border-maroon/10" : "border-slate/5 hover:bg-white hover:border-maroon/20"
                                    )}
                                >
                                    <Heart className={cn("mr-4 h-6 w-6 transition-all duration-500", isWishlisted && "fill-maroon scale-125")} />
                                    {isWishlisted ? "Saved to Sanctuary" : "Add to Sanctuary"}
                                </Button>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-slate/5">
                                <div className="flex flex-col items-center gap-3 text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-gold/5 flex items-center justify-center text-gold">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate/60 leading-tight">Master Craftsmanship</span>
                                </div>
                                <div className="flex flex-col items-center gap-3 text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-maroon/5 flex items-center justify-center text-maroon">
                                        <Leaf size={24} />
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate/60 leading-tight">Artisanal Cotton</span>
                                </div>
                                <div className="flex flex-col items-center gap-3 text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-slate/5 flex items-center justify-center text-slate">
                                        <Sparkles size={24} />
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate/60 leading-tight">Limited Edition</span>
                                </div>
                            </div>
                        </div>

                        {/* Details Tabs - Clean UI */}
                        <div className="space-y-10 px-10">
                            <div className="flex gap-12 border-b border-slate/5">
                                <button className="pb-6 border-b-2 border-maroon text-maroon font-black uppercase tracking-[0.3em] text-[11px]">Description</button>
                                <button className="pb-6 text-slate/30 font-bold uppercase tracking-[0.3em] text-[11px] hover:text-slate transition-colors">Details & Care</button>
                                <button className="pb-6 text-slate/30 font-bold uppercase tracking-[0.3em] text-[11px] hover:text-slate transition-colors">Shipping</button>
                            </div>
                            <div className="space-y-8">
                                <p className="text-slate/70 font-body text-xl leading-[1.8] italic font-medium">
                                    "{product.description}"
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-slate uppercase tracking-widest">The Fabric</h4>
                                        <p className="text-sm text-slate/60 font-medium">100% Signature Premium Cotton, pre-shrunk for the forever fit.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-slate uppercase tracking-widest">The Cut</h4>
                                        <p className="text-sm text-slate/60 font-medium">Drop-shoulder oversized silhouette. Modern architecture in fashion.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products Stage */}
                <div className="mt-48 pt-32 border-t border-slate/5">
                    <div className="flex flex-col text-center mb-24">
                        <span className="text-gold font-bold tracking-[0.6em] uppercase text-[10px] mb-6">Celestial Pairing</span>
                        <h2 className="text-5xl md:text-8xl font-heading font-black text-slate uppercase">Complete the <span className="italic font-medium text-maroon">Vibration</span></h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
                        {relatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
