"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MOCK_PRODUCTS } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";

import { useWishlistStore } from "@/store/useWishlistStore";
import { useOrderStore } from "@/store/useOrderStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/shop/ProductCard";
import { getColorName } from "@/lib/colors";
import SizeGuide from "@/components/shop/SizeGuide";
import ZoomImage from "@/components/shop/ZoomImage";
import ProductDetailSkeleton from "@/components/shop/ProductDetailSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguageStore } from "@/store/useLanguageStore";
import { Heart, Minus, Plus, ShoppingBag, Star, Share2, ShieldCheck, Leaf, Sparkles, ChevronDown, ArrowRight, ArrowLeft, Truck, RefreshCcw } from "lucide-react";

// --- Components ---

const AccordionItem = ({ title, children, isOpen, onClick }: { title: string, children: React.ReactNode, isOpen: boolean, onClick: () => void }) => {
    return (
        <div className="border-b border-maroon/10 last:border-0">
            <button
                onClick={onClick}
                className="w-full py-6 flex items-center justify-between group text-left"
            >
                <span className="text-sm font-heading font-black uppercase tracking-[0.2em] text-slate group-hover:text-maroon transition-colors">
                    {title}
                </span>
                <ChevronDown
                    className={cn(
                        "w-4 h-4 text-maroon/50 transition-transform duration-500 will-change-transform",
                        isOpen && "rotate-180 text-maroon"
                    )}
                />
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="pb-8 text-slate/70 font-body leading-relaxed text-sm">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function ProductClientPage({ params }: { params: { id: string } }) {
    const id = params.id;
    const product = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];
    const { addToCart } = useCartStore();
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlistStore();
    const { activeReplacement, processReplacement, updateActiveReplacement } = useOrderStore();
    const { t } = useLanguageStore();
    const router = useRouter();

    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [quantity, setQuantity] = useState(1);
    const [openAccordion, setOpenAccordion] = useState<string | null>("description");
    const [pincode, setPincode] = useState("");
    const [isCheckingPincode, setIsCheckingPincode] = useState(false);
    const [deliveryDate, setDeliveryDate] = useState<string | null>(null);
    const [location, setLocation] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isExchangeModalOpen, setIsExchangeModalOpen] = useState(false);

    // ALL HOOKS MUST COME BEFORE ANY CONDITIONAL RETURNS
    const isWishlisted = isInWishlist(product.id);
    const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const images = product.images || [product.image];

    // Simulate Loading
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, [id]);

    // Manual fallback for specific pincodes or new areas not yet in API
    const MANUAL_PINCODES: Record<string, { location: string; state: string }> = {
        "411115": { location: "Hinjewadi, Pune", state: "Maharashtra" },
        "411057": { location: "Hinjewadi, Pune", state: "Maharashtra" }
    };

    const checkDelivery = async () => {
        if (!pincode || pincode.length !== 6) {
            toast.error("Please enter a valid 6-digit pincode");
            return;
        }

        setIsCheckingPincode(true);
        setLocation(null);
        setDeliveryDate(null);

        // check manual list first
        if (MANUAL_PINCODES[pincode]) {
            const { location, state } = MANUAL_PINCODES[pincode];
            const unserviceableStates = ["Andaman & Nicobar Islands", "Lakshadweep"];

            if (unserviceableStates.includes(state)) {
                setLocation(`${location}, ${state}`);
                toast.error(`Service Unavailable: We do not ship to ${state} yet.`);
                setIsCheckingPincode(false);
                return;
            }

            setLocation(`${location}, ${state}`);

            // Calculate dynamic delivery date
            const today = new Date();
            const deliveryDateObj = new Date(today);
            deliveryDateObj.setDate(today.getDate() + 4);

            const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
            const formattedDate = deliveryDateObj.toLocaleDateString('en-US', options);

            setDeliveryDate(`Get it by ${formattedDate}`);
            toast.success("Service available at this location");
            setIsCheckingPincode(false);
            return;
        }

        try {
            const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
            const data = await response.json();

            if (data && data[0].Status === "Success") {
                const postOffice = data[0].PostOffice[0];
                const state = postOffice.State;
                const district = postOffice.District;
                const name = postOffice.Name; // Specific area name
                const locationString = `${name}, ${district}, ${state}`;

                // Real-world restriction simulation
                const unserviceableStates = ["Andaman & Nicobar Islands", "Lakshadweep"];

                if (unserviceableStates.includes(state)) {
                    setLocation(locationString);
                    toast.error(`Service Unavailable: We do not ship to ${state} yet.`);
                } else {
                    setLocation(locationString);

                    // Calculate dynamic delivery date (3-5 days from now)
                    const today = new Date();
                    const deliveryDateObj = new Date(today);
                    deliveryDateObj.setDate(today.getDate() + 4); // Average 4 days

                    const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
                    const formattedDate = deliveryDateObj.toLocaleDateString('en-US', options);

                    setDeliveryDate(`Get it by ${formattedDate}`);
                    toast.success("Service available at this location");
                }
            } else {
                // Try Zippopotam fallback if main API fails (sometimes reliable for other codes)
                try {
                    const fallbackResponse = await fetch(`https://api.zippopotam.us/in/${pincode}`);
                    if (fallbackResponse.ok) {
                        const fallbackData = await fallbackResponse.json();
                        const place = fallbackData.places[0];
                        const state = place.state;
                        const placeName = place['place name'];
                        const locationString = `${placeName}, ${state}`;

                        setLocation(locationString);
                        // Calculate dynamic delivery date
                        const today = new Date();
                        const deliveryDateObj = new Date(today);
                        deliveryDateObj.setDate(today.getDate() + 4);

                        const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
                        const formattedDate = deliveryDateObj.toLocaleDateString('en-US', options);

                        setDeliveryDate(`Get it by ${formattedDate}`);
                        toast.success("Service available at this location");
                        return;
                    }
                } catch (e) {
                    console.log("Fallback API also failed");
                }

                toast.error("Invalid Pincode: Please check the code and try again.");
            }
        } catch (error) {
            console.error("Failed to check pincode", error);
            toast.error("Failed to verify pincode. Please try again.");
        } finally {
            setIsCheckingPincode(false);
        }
    };

    const handleAddToCart = () => {
        if (activeReplacement) {
            setIsExchangeModalOpen(true);
            return;
        }

        addToCart(product, selectedSize, selectedColor, quantity);
        toast.success(t('product_add_to_bag'), {
            description: `${product.name} added to bag`,
            style: { background: '#FFFFFF', color: '#8B0000', border: '1px solid #8B0000' }
        });
    };

    const handleConfirmExchange = () => {
        if (!activeReplacement) return;

        updateActiveReplacement({
            pendingItem: {
                ...product,
                selectedSize,
                selectedColor,
                quantity: 1
            }
        });
        setIsExchangeModalOpen(false);
        router.push('/replacement-payment');
    };

    const handleWishlist = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
            toast.info(t('product_wishlist_remove'));
        } else {
            addToWishlist(product);
            toast.success(t('product_wishlist_add'), {
                icon: <Heart className="fill-maroon text-maroon" />
            });
        }
    };

    // Conditional rendering instead of early return
    if (isLoading) {
        return <ProductDetailSkeleton />;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-slate selection:bg-maroon selection:text-white pt-32 pb-20 relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-0 md:px-4 lg:px-6 relative z-10">
                {/* Back Button */}
                <div className="mb-8 px-4 lg:px-0">
                    <Link
                        href={`/shop/${product.category.toLowerCase()}`}
                        className="inline-flex items-center gap-2 text-slate/40 hover:text-maroon transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Back to {product.category} Section</span>
                    </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Left: Image Grid (Myntra Style) */}
                    <div className="w-full lg:w-[60%] flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {images.map((img, idx) => (
                                <div key={idx} className="relative w-full aspect-[3/4] bg-white rounded-[2rem] overflow-hidden border border-slate/5 shadow-xl">
                                    <ZoomImage
                                        src={img}
                                        alt={`${product.name} - View ${idx + 1}`}
                                        priority={idx < 2}
                                    />
                                    {/* Zoom Hint Icon */}
                                    <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-white/50 pointer-events-none z-10">
                                        <Sparkles className="w-4 h-4 text-maroon" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-[9px] text-slate/40 font-black uppercase tracking-[0.4em] mt-6 flex items-center justify-center gap-3">
                            <Sparkles size={12} className="text-maroon/40" /> Left click to zoom the image
                        </p>
                    </div>

                    {/* Right: Product Details (Sticky) */}
                    <div className="w-full lg:w-[40%] relative">
                        <div className="sticky top-24 px-6 lg:px-0 space-y-8">

                            {/* Header */}
                            <div className="border-b-2 border-slate/5 pb-8">
                                <h1 className="text-3xl md:text-5xl font-heading font-black text-slate mb-2 tracking-tighter uppercase">{product.name}</h1>
                                <p className="text-slate/40 text-sm mb-6 font-black uppercase tracking-[0.3em]">Unisex Oversized Cotton Piece</p>
                                <div className="flex items-center gap-6 mb-4">
                                    <span className="text-3xl font-heading font-black text-slate tracking-tighter italic">₹{product.price.toLocaleString()}</span>
                                    <span className="text-xl text-slate/20 line-through font-light">MRP ₹{product.originalPrice.toLocaleString()}</span>
                                    <span className="text-maroon font-black text-xs uppercase tracking-widest">({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% reduction)</span>
                                </div>
                                <p className="text-slate/20 text-[9px] font-black uppercase tracking-[0.4em]">inclusive of all archival taxes</p>
                            </div>

                            {/* Select Color */}
                            <div className="space-y-4">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate/40 block mb-4">
                                    Current Hue: <span className="text-maroon ml-2 italic">{getColorName(selectedColor)}</span>
                                </span>
                                <div className="flex gap-6">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={cn(
                                                "w-10 h-10 rounded-full border transition-all duration-200 shadow-sm",
                                                selectedColor === color
                                                    ? "ring-2 ring-offset-2 ring-maroon scale-110"
                                                    : "hover:scale-105 border-slate/20"
                                            )}
                                            style={{ backgroundColor: color }}
                                            title={getColorName(color)}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Select Size */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate/40">
                                        Archetype Size: <span className="text-maroon ml-2 italic">{selectedSize}</span>
                                    </span>
                                    <SizeGuide
                                        selectedSize={selectedSize}
                                        category={product.category}
                                        productName={product.name}
                                    />
                                </div>
                                <div className="flex gap-4">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={cn(
                                                "w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-black border-2 transition-all duration-500",
                                                selectedSize === size
                                                    ? "bg-maroon text-white border-maroon scale-110 shadow-2xl"
                                                    : "border-slate/5 bg-white text-slate hover:border-maroon/20 hover:text-maroon"
                                            )}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity Selection */}
                            <div className="space-y-4 pt-4 border-t border-slate/5">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate/40 block">
                                    Quantity Archetype
                                </span>
                                <div className="flex items-center gap-4">
                                    <Select
                                        value={quantity > 5 ? "bulk" : quantity.toString()}
                                        onValueChange={(val) => {
                                            if (val === "bulk") {
                                                setQuantity(6);
                                            } else {
                                                setQuantity(parseInt(val));
                                            }
                                        }}
                                    >
                                        <SelectTrigger className="w-full h-14 rounded-2xl border-2 border-slate/5 bg-white text-slate font-black uppercase tracking-widest text-[11px] focus:ring-maroon focus:border-maroon transition-all shadow-sm">
                                            <SelectValue placeholder="Select Quantity" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border-2 border-slate/5 rounded-2xl shadow-2xl">
                                            {[1, 2, 3, 4, 5].map((num) => (
                                                <SelectItem
                                                    key={num}
                                                    value={num.toString()}
                                                    className="font-black uppercase tracking-widest text-[10px] py-3 focus:bg-maroon/5 focus:text-maroon cursor-pointer"
                                                >
                                                    {num} {num === 1 ? 'Piece' : 'Pieces'}
                                                </SelectItem>
                                            ))}
                                            <SelectItem
                                                value="bulk"
                                                className="font-black uppercase tracking-widest text-[10px] py-3 focus:bg-maroon/5 focus:text-maroon cursor-pointer text-maroon"
                                            >
                                                Bulk / Custom
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {quantity > 5 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="relative mt-4"
                                    >
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-maroon mb-2 block">Specify Bulk Units</span>
                                        <input
                                            type="number"
                                            min="1"
                                            value={quantity}
                                            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                            className="w-full bg-white border-2 border-maroon/20 rounded-xl px-6 py-4 text-sm font-black text-slate outline-none shadow-inner focus:border-maroon transition-all"
                                            placeholder="Enter quantity..."
                                        />
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-maroon/40">
                                            <Sparkles size={16} />
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="hidden lg:flex gap-4 pt-4">
                                <Button
                                    onClick={handleAddToCart}
                                    className={cn(
                                        "flex-1 h-20 font-black uppercase tracking-[0.4em] rounded-full text-[11px] shadow-2xl transition-all hover:scale-105 active:scale-95 group relative overflow-hidden",
                                        activeReplacement
                                            ? "bg-slate text-white hover:bg-slate/90"
                                            : "bg-[#1A1A1A] text-white hover:bg-maroon"
                                    )}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-4">
                                        {activeReplacement ? (
                                            <>
                                                <RefreshCcw className="w-4 h-4" /> Exchange Piece
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingBag className="w-4 h-4" /> Add to Bag
                                            </>
                                        )}
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </Button>
                                <Button
                                    onClick={handleWishlist}
                                    variant="outline"
                                    className="flex-1 h-20 border-2 border-slate/5 bg-white text-slate hover:bg-slate/5 font-black uppercase tracking-[0.4em] rounded-full text-[11px] transition-all hover:scale-105 shadow-xl"
                                >
                                    <Heart className={cn("mr-3 w-4 h-4", isWishlisted && "fill-maroon text-maroon")} /> {isWishlisted ? "Wishlisted" : "Wishlist"}
                                </Button>
                            </div>

                            {/* Delivery Options */}
                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 text-maroon font-black text-[10px] uppercase tracking-[0.5em] opacity-60">
                                    Logistics Check <Truck size={14} />
                                </div>
                                <div className="flex gap-3 relative group">
                                    <input
                                        type="text"
                                        placeholder="Pincode Lookup"
                                        maxLength={6}
                                        value={pincode}
                                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                                        className="w-full bg-slate/5 border-2 border-transparent focus:border-maroon/20 focus:bg-white rounded-2xl px-6 py-4 text-[11px] font-black uppercase tracking-widest outline-none transition-all shadow-inner"
                                    />
                                    <button
                                        onClick={checkDelivery}
                                        disabled={pincode.length !== 6 || isCheckingPincode}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-maroon font-black text-[10px] px-3 hover:scale-110 transition-transform disabled:opacity-20 uppercase tracking-widest"
                                    >
                                        {isCheckingPincode ? "..." : "Verify"}
                                    </button>
                                </div>
                                {deliveryDate ? (
                                    <div className="space-y-2 p-4 bg-green-50/50 rounded-2xl border border-green-100 italic">
                                        <p className="text-[10px] text-green-800 font-black uppercase tracking-widest flex items-center gap-2">
                                            <Truck size={12} /> {deliveryDate}
                                        </p>
                                        {location && (
                                            <p className="text-[9px] text-green-700/60 font-bold uppercase tracking-widest">
                                                Curation available at: <span className="text-green-800">{location}</span>
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-[9px] text-slate/30 leading-relaxed font-black uppercase tracking-widest px-2">
                                        Enter your coordinates to discover the arrival timeline.
                                    </p>
                                )}
                            </div>

                            {/* Best Offers */}
                            <div className="space-y-3 pt-6 border-t border-slate/10">
                                <div className="flex items-center gap-2 text-slate font-bold text-sm uppercase tracking-wider">
                                    Best Offers <Sparkles size={16} />
                                </div>
                                <ul className="space-y-2">
                                    <li className="text-sm text-slate/70 flex items-start gap-2">
                                        <span className="text-maroon font-bold">•</span>
                                        <span>Use Code <span className="font-bold text-slate">UNIQUE10</span> for Flat 10% Off</span>
                                    </li>
                                    <li className="text-sm text-slate/70 flex items-start gap-2">
                                        <span className="text-maroon font-bold">•</span>
                                        <span>Code <span className="font-bold text-slate">ARCHIVE20</span> on orders above ₹5000</span>
                                    </li>
                                    <li className="text-sm text-slate/70 flex items-start gap-2">
                                        <span className="text-maroon font-bold">•</span>
                                        <span>Get extra <span className="font-bold text-slate">15% off</span> with code <span className="font-bold text-slate">STEAL15</span></span>
                                    </li>
                                </ul>
                            </div>

                            {/* Product Details Header */}
                            <div className="pt-8 border-t-2 border-slate/5 space-y-4">
                                <div className="flex items-center gap-3 text-maroon font-black text-[10px] uppercase tracking-[0.5em] opacity-60">
                                    Archive Specifics <Leaf size={14} />
                                </div>
                                <p className="text-[11px] text-slate/40 leading-relaxed font-black uppercase tracking-[0.2em]">
                                    {product.description}. Curated from 100% premium archival cotton. Designed for timeless durability and effortless silhouette.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Authenticity Strip (Retained & Styled) --- */}
                <div className="py-20 mt-20 border-t border-slate/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate/10">
                        <div className="px-4 py-4 space-y-3">
                            <ShieldCheck className="w-10 h-10 text-slate/40 mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-widest text-slate">100% Original</h4>
                            <p className="text-slate/50 text-xs">All products are original and go through strict quality checks.</p>
                        </div>
                        <div className="px-4 py-4 space-y-3">
                            <Truck className="w-10 h-10 text-slate/40 mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-widest text-slate">Easy 14 days returns</h4>
                            <p className="text-slate/50 text-xs">Return within 14 days of receiving your order.</p>
                        </div>
                        <div className="px-4 py-4 space-y-3">
                            <Leaf className="w-10 h-10 text-slate/40 mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-widest text-slate">Curated Fashion</h4>
                            <p className="text-slate/50 text-xs">Handpicked pieces for the modern wardrobe.</p>
                        </div>
                    </div>
                </div>

                {/* --- Mobile Sticky Action Bar --- */}
                <div className="lg:hidden fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-slate/10 z-50 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <Button onClick={handleAddToCart} className="flex-1 bg-maroon text-white font-bold uppercase tracking-wider rounded-md text-sm">
                        Add to Bag
                    </Button>
                    <Button onClick={handleWishlist} variant="outline" className="flex-1 border-slate/20 text-slate font-bold uppercase tracking-wider rounded-md text-sm">
                        Wishlist
                    </Button>
                </div>
            </div>

            {/* Exchange Confirmation Dialog */}
            <Dialog open={isExchangeModalOpen} onOpenChange={setIsExchangeModalOpen}>
                <DialogContent className="max-w-md bg-white p-6 rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-slate uppercase tracking-widest">Confirm Exchange</DialogTitle>
                        <DialogDescription className="text-sm text-slate/60">
                            You are about to replace your old item with this new one.
                        </DialogDescription>
                    </DialogHeader>

                    {activeReplacement && (
                        <div className="space-y-4 py-4">
                            <div className="flex justify-between items-center text-xs uppercase font-bold text-slate/70">
                                <span>Returning:</span>
                                <span>{activeReplacement?.originalItemName}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs uppercase font-bold text-slate/70">
                                <span>New Item:</span>
                                <span>{product.name} ({selectedSize}, {getColorName(selectedColor)})</span>
                            </div>
                            <div className="h-px bg-slate/10 my-2" />
                            <div className="flex justify-between items-center text-sm font-black text-slate">
                                <span>Price Difference:</span>
                                <span className={product.price - (activeReplacement?.originalItemPrice || 0) > 0 ? "text-maroon" : "text-green-600"}>
                                    {product.price - (activeReplacement?.originalItemPrice || 0) > 0
                                        ? `Pay ₹${product.price - (activeReplacement?.originalItemPrice || 0)}`
                                        : `Refund ₹${Math.abs(product.price - (activeReplacement?.originalItemPrice || 0))}`}
                                </span>
                            </div>


                        </div>
                    )}

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="outline" onClick={() => setIsExchangeModalOpen(false)} className="flex-1">
                            Cancel
                        </Button>
                        <Button onClick={handleConfirmExchange} className="flex-1 bg-maroon text-white hover:bg-maroon/90">
                            Confirm & Proceed
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div >
    );
}

// Add custom scrollbar hiding for clean UI
const css = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
