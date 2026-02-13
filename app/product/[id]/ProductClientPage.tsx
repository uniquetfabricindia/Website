"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MOCK_PRODUCTS } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import Link from "next/link";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/shop/ProductCard";
import { getColorName } from "@/lib/colors";
import SizeGuide from "@/components/shop/SizeGuide";
import ZoomImage from "@/components/shop/ZoomImage";
import ProductDetailSkeleton from "@/components/shop/ProductDetailSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguageStore } from "@/store/useLanguageStore";
import { Heart, Minus, Plus, ShoppingBag, Star, Share2, ShieldCheck, Leaf, Sparkles, ChevronDown, ArrowRight, ArrowLeft, Truck } from "lucide-react";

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
    const { t } = useLanguageStore();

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

    const checkDelivery = async () => {
        if (!pincode || pincode.length !== 6) {
            toast.error("Please enter a valid 6-digit pincode");
            return;
        }

        setIsCheckingPincode(true);
        setLocation(null);
        setDeliveryDate(null);

        try {
            const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
            const data = await response.json();

            if (data && data[0].Status === "Success") {
                const postOffice = data[0].PostOffice[0];
                const state = postOffice.State;
                const district = postOffice.District;
                const locationString = `${district}, ${state}`;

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
        addToCart(product, selectedSize, selectedColor);
        toast.success(t('product_add_to_bag'), {
            description: `${product.name} added to bag`,
            style: { background: '#FFFFFF', color: '#8B0000', border: '1px solid #8B0000' }
        });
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
        <div className="min-h-screen bg-white text-slate selection:bg-maroon selection:text-white pt-32 pb-20">
            <div className="container mx-auto px-0 md:px-4 lg:px-6">
                {/* Back Button */}
                <div className="mb-8 px-4 lg:px-0">
                    <Link
                        href={`/shop/${product.category.toLowerCase()}`}
                        className="inline-flex items-center gap-2 text-slate/60 hover:text-maroon transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-bold uppercase tracking-widest">Back to {product.category} Section</span>
                    </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Left: Image Grid (Myntra Style) */}
                    <div className="w-full lg:w-[60%] flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {images.map((img, idx) => (
                                <div key={idx} className="relative w-full aspect-[3/4]">
                                    <ZoomImage
                                        src={img}
                                        alt={`${product.name} - View ${idx + 1}`}
                                        priority={idx < 2}
                                    />
                                    {/* Zoom Hint Icon */}
                                    <div className="absolute bottom-4 right-4 bg-white/80 p-2 rounded-full opacity-100 pointer-events-none z-10">
                                        <Sparkles className="w-4 h-4 text-maroon" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-xs text-slate/50 font-bold uppercase tracking-widest mt-2 flex items-center justify-center gap-2">
                            <Sparkles size={12} /> Left click to zoom the image
                        </p>
                    </div>

                    {/* Right: Product Details (Sticky) */}
                    <div className="w-full lg:w-[40%] relative">
                        <div className="sticky top-24 px-6 lg:px-0 space-y-8">

                            {/* Header */}
                            <div className="border-b border-slate/10 pb-6">
                                <h1 className="text-2xl font-bold text-slate mb-1">{product.name}</h1>
                                <p className="text-slate/60 text-lg mb-4 font-light">Unisex Oversized Cotton T-shirt</p>
                                <div className="flex items-center gap-4 mb-2">
                                    <span className="text-2xl font-bold text-slate">₹{product.price.toLocaleString()}</span>
                                    <span className="text-xl text-slate/40 line-through font-light">MRP ₹{product.originalPrice.toLocaleString()}</span>
                                    <span className="text-[#B22222] font-bold text-lg">({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF)</span>
                                </div>
                                <p className="text-[#7A7A7A] text-xs font-bold uppercase tracking-wider">inclusive of all taxes</p>
                            </div>

                            {/* Select Color */}
                            <div className="space-y-4">
                                <span className="text-sm font-bold uppercase tracking-wider text-slate block mb-2">
                                    Select Color: <span className="text-maroon ml-2">{getColorName(selectedColor)}</span>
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
                                    <span className="text-sm font-bold uppercase tracking-wider text-slate">
                                        Select Size: <span className="text-maroon ml-2">{selectedSize}</span>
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
                                                "w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold border transition-all duration-200",
                                                selectedSize === size
                                                    ? "bg-[#F4B400] text-maroon border-[#F4B400] ring-1 ring-[#F4B400] scale-110 shadow-md"
                                                    : "border-slate/20 text-slate hover:border-maroon hover:text-maroon"
                                            )}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="hidden lg:flex gap-4 pt-4">
                                <Button
                                    onClick={handleAddToCart}
                                    className="flex-1 h-14 bg-maroon hover:bg-maroon/90 text-gold font-black uppercase tracking-wider rounded-md text-sm shadow-md transition-transform active:scale-[0.98]"
                                >
                                    <ShoppingBag className="mr-2 h-4 w-4" /> Add to Bag
                                </Button>
                                <Button
                                    onClick={handleWishlist}
                                    variant="outline"
                                    className="flex-1 h-14 border-slate/20 text-slate hover:border-slate font-bold uppercase tracking-wider rounded-md text-sm transition-colors"
                                >
                                    <Heart className={cn("mr-2 h-4 w-4", isWishlisted && "fill-maroon text-maroon")} /> Wishlist
                                </Button>
                            </div>

                            {/* Delivery Options */}
                            <div className="space-y-3 pt-4">
                                <div className="flex items-center gap-2 text-slate font-bold text-sm uppercase tracking-wider">
                                    Delivery Options <Truck size={16} />
                                </div>
                                <div className="flex gap-2 relative">
                                    <input
                                        type="text"
                                        placeholder="Enter pincode"
                                        maxLength={6}
                                        value={pincode}
                                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                                        className="w-full border border-slate/20 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-maroon transition-colors"
                                    />
                                    <button
                                        onClick={checkDelivery}
                                        disabled={pincode.length !== 6 || isCheckingPincode}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-maroon font-bold text-xs px-3 hover:text-maroon/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isCheckingPincode ? "Checking..." : "Check"}
                                    </button>
                                </div>
                                {deliveryDate ? (
                                    <div className="space-y-1">
                                        <p className="text-xs text-green-700 font-bold flex items-center gap-1">
                                            <Truck size={12} /> {deliveryDate}
                                        </p>
                                        {location && (
                                            <p className="text-xs text-slate/60 font-medium">
                                                Delivering to: <span className="text-slate/80">{location}</span>
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-xs text-slate/50 leading-relaxed">
                                        Please enter PIN code to check delivery time & Pay on Delivery Availability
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
                            <div className="pt-6 border-t border-slate/10 space-y-3">
                                <div className="flex items-center gap-2 text-slate font-bold text-sm uppercase tracking-wider">
                                    Product Details <Leaf size={16} />
                                </div>
                                <p className="text-sm text-slate/70 leading-relaxed">
                                    {product.description}. Made from 100% premium cotton, this piece is designed for ultimate comfort and style. Machine wash cold.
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
        </div>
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
