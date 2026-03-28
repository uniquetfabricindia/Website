"use client";
import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";
import Image from "next/image";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCartStore();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]); // Default first option
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/product/${product.id}`} className="block h-full animate__animated animate__fadeInUp">
      <motion.div
        className="magic-card group h-full perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-white/20 backdrop-blur-xl border border-white/40 shadow-2xl transform-style-3d group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-700 ring-1 ring-inset ring-white/20">
          {/* Subtle Shimmer Effect on Hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10 pointer-events-none"></div>

          {/* Prevent Right Click Context Menu on Card */}
          <div className="absolute inset-0 z-50 pointer-events-none" onContextMenu={(e) => e.preventDefault()} />
          {/* Status Badges - Boutique Solid Style */}
          <div className="absolute top-0 right-0 z-20 pointer-events-none transform translate-z-20">
            {product.discount > 0 && (
              <div className="bg-maroon/90 backdrop-blur-md px-6 py-2 rounded-bl-3xl shadow-2xl border-l border-b border-white/20">
                <span className="text-[10px] uppercase font-black tracking-[0.4em] text-cream">{product.discount}% OFF</span>
              </div>
            )}
          </div>


          {/* Product Image */}
          <div className="h-full w-full relative transform-style-3d">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110 transform-style-3d selection:bg-none"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>

          {/* Quick Action Buttons - Scaled Down */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 md:translate-y-12 md:opacity-0 transition-all duration-700 md:group-hover:translate-y-0 md:group-hover:opacity-100 z-20 px-4 transform translate-z-30">
            <Button
              onClick={handleAddToCart}
              size="icon"
              className="rounded-full shadow-2xl bg-slate text-cream hover:bg-maroon border border-white/10 w-12 h-12 transition-all duration-500 hover:scale-110 active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
            </Button>
            <Button
              onClick={handleWishlist}
              size="icon"
              variant="ghost"
              className={cn(
                "rounded-full shadow-2xl bg-white/90 backdrop-blur-xl border border-white/40 w-12 h-12 transition-all duration-500 hover:scale-110 active:scale-95",
                isWishlisted ? "text-maroon" : "text-slate hover:text-maroon"
              )}
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
            </Button>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-center transform translate-z-10 px-2">
          <div className="flex flex-col items-center gap-1">
            {product.isNew && (
              <span className="text-[10px] text-maroon font-black uppercase tracking-[0.5em] mb-1">New Arrival</span>
            )}
            <p className="text-[8px] text-slate/40 uppercase tracking-[0.4em] font-black">{product.category} Archive</p>
          </div>

          <h3 className="font-heading font-black text-xl text-slate tracking-tighter uppercase leading-none transition-colors group-hover:text-maroon duration-500">{product.name}</h3>

          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-8 bg-slate/10 group-hover:w-12 transition-all duration-700"></div>
            <div className="flex items-center gap-3">
              <span className="font-black text-slate text-lg">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-[10px] text-slate/30 line-through tracking-widest">₹{product.originalPrice}</span>
              )}
            </div>
            <div className="h-px w-8 bg-slate/10 group-hover:w-12 transition-all duration-700"></div>
          </div>

          <p className="text-[10px] text-maroon font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
            {product.description.split(' ').slice(0, 4).join(' ')}...
          </p>
        </div>
      </motion.div>
    </Link>
  );
}