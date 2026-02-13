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
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream/30 transform-style-3d">
          {/* Status Badges - Boutique Solid Style */}
          <div className="absolute top-0 right-0 z-20 pointer-events-none transform translate-z-20">
            {product.discount > 0 && (
              <div className="bg-red-600 px-4 py-2 rounded-bl-2xl shadow-lg animate__animated animate__flash animate__infinite animate__slower" style={{ animationDelay: '1s' }}>
                <span className="text-[9px] uppercase font-black tracking-[0.4em] text-white">{product.discount}% OFF</span>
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
              className="object-cover transition-transform duration-1000 group-hover:scale-110 transform-style-3d"
            />
          </div>

          {/* Quick Action Buttons - Scaled Down */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 md:translate-y-12 md:opacity-0 transition-all duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100 z-20 px-4 transform translate-z-30">
            <Button
              onClick={handleAddToCart}
              size="icon"
              className="rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-white text-maroon hover:bg-cream border border-white/50 w-10 h-10 transition-all duration-300 hover:scale-110 animate__animated animate__pulse animate__infinite"
            >
              <ShoppingBag className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleWishlist}
              size="icon"
              variant="ghost"
              className={cn(
                "rounded-full shadow-xl bg-white/80 backdrop-blur-md border border-white/20 w-10 h-10 transition-all duration-300 hover:scale-110",
                isWishlisted ? "text-maroon animate__animated animate__heartBeat" : "text-slate hover:text-maroon"
              )}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
            </Button>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-center transform translate-z-10">
          {product.isNew && (
            <span className="text-[10px] text-gold font-bold uppercase tracking-[0.6em] mb-2 block animate__animated animate__pulse animate__infinite animate__slower" style={{ animationDelay: '0.5s' }}>New Arrival</span>
          )}
          <p className="text-[9px] text-maroon/60 uppercase tracking-[0.5em] font-medium">{product.category}</p>
          <h3 className="font-body font-medium text-lg text-slate/80 leading-relaxed uppercase tracking-widest transition-colors group-hover:text-black">{product.name}</h3>
          <div className="flex items-center justify-center gap-4 pt-1">
            <span className="font-bold text-maroon text-base">₹{product.price}</span>
            <span className="text-xs text-slate/30 line-through tracking-wider">₹{product.originalPrice}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}