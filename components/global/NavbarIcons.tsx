"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useTranslation } from "@/store/useLanguageStore";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// ... imports remain the same

function NavbarIcons({ isDarkHeroMode = false }: { isDarkHeroMode?: boolean }) {
    const { user } = useAuthStore();
    const cart = useCartStore((state) => state.cart);
    const wishlist = useWishlistStore((state) => state.wishlist);
    const pathname = usePathname();

    // Premium Color Palette
    const iconColor = isDarkHeroMode ? "text-cream" : "text-slate";
    const hoverColor = isDarkHeroMode ? "group-hover:text-gold" : "group-hover:text-maroon";

    // Glassmorphic Container
    const containerClass = cn(
        "relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full transition-all duration-500 cursor-pointer group backdrop-blur-md border border-transparent shadow-sm",
        isDarkHeroMode
            ? "bg-white/10 hover:bg-white/20 hover:border-white/30"
            : "bg-maroon/5 hover:bg-maroon/10 hover:border-maroon/20"
    );

    const badgeClass = cn(
        "absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-[9px] font-black rounded-full shadow-lg border-2 transition-transform duration-300",
        isDarkHeroMode
            ? "bg-gradient-to-br from-gold via-yellow-400 to-yellow-600 text-maroon border-black/20"
            : "bg-gradient-to-br from-maroon via-red-800 to-red-900 text-gold border-white"
    );

    const loginRedirect = `/login?redirect=${encodeURIComponent(pathname)}`;

    return (
        <div className="flex items-center gap-3 md:gap-4">
            {/* Search - Distinct Style */}
            <Link href="/search">
                <motion.div
                    className={cn(containerClass,
                        isDarkHeroMode ? "hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]" : "hover:shadow-[0_0_15px_rgba(128,0,0,0.2)]"
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Search className={cn("w-5 h-5 transition-colors duration-500", iconColor, hoverColor)} strokeWidth={1.5} />
                </motion.div>
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist">
                <motion.div
                    className={containerClass}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Heart
                        className={cn("w-5 h-5 transition-all duration-500", iconColor, hoverColor, wishlist.length > 0 && "fill-current text-maroon")}
                        strokeWidth={1.5}
                    />
                    <AnimatePresence>
                        {wishlist.length > 0 && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className={badgeClass}
                            >
                                {wishlist.length}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </Link>

            {/* Cart/Bag */}
            <Link href="/cart">
                <motion.div
                    className={containerClass}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ShoppingBag
                        className={cn("w-5 h-5 transition-colors duration-500", iconColor, hoverColor)}
                        strokeWidth={1.5}
                    />
                    <AnimatePresence>
                        {cart.length > 0 && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className={badgeClass}
                            >
                                {cart.length}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </Link>

            {/* Profile - Avatar Style with Name */}
            <Link href={user ? "/profile" : loginRedirect} className="flex items-center gap-3 group">
                {user && (
                    <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                            "hidden md:block text-[10px] font-black uppercase tracking-widest transition-colors",
                            isDarkHeroMode ? "text-white group-hover:text-gold" : "text-maroon group-hover:text-slate"
                        )}
                    >
                        Hi, {user.name.split(' ')[0]}
                    </motion.span>
                )}
                <motion.div
                    className={cn(containerClass, "overflow-hidden")}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <User
                        className={cn("w-5 h-5 transition-all duration-500",
                            user ? "text-[#007FFF]" : cn(iconColor, hoverColor)
                        )}
                        fill={user ? "#007FFF" : "none"}
                        stroke={user ? "none" : "currentColor"}
                        strokeWidth={user ? 0 : 1.5}
                    />
                </motion.div>
            </Link>
        </div>
    );
}

export default React.memo(NavbarIcons);
