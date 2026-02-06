"use client";
import React from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export default function NavbarIcons() {
    const cart = useCartStore((state) => state.cart);
    const wishlist = useWishlistStore((state) => state.wishlist);

    return (
        <div className="flex items-center gap-3">
            <Link href="/search">
                <Button variant="ghost" size="icon" className="text-slate hover:text-maroon hover:bg-black/5 transition-colors">
                    <Search className="w-5 h-5" />
                </Button>
            </Link>

            <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="relative text-slate hover:text-maroon hover:bg-black/5 transition-colors">
                    <Heart className="w-5 h-5" />
                    {wishlist.length > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-maroon text-cream border-none text-[10px] font-bold">
                            {wishlist.length}
                        </Badge>
                    )}
                </Button>
            </Link>

            <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative text-slate hover:text-maroon hover:bg-black/5 transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                    {cart.length > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-gold text-slate border-none text-[10px] font-bold">
                            {cart.length}
                        </Badge>
                    )}
                </Button>
            </Link>

            <Link href="/profile">
                <Button variant="ghost" size="icon" className="text-slate hover:text-maroon hover:bg-black/5 transition-colors">
                    <User className="w-5 h-5" />
                </Button>
            </Link>
        </div>

    );
}
