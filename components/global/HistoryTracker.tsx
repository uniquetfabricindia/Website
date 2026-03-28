"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useNavigationStore } from "@/store/useNavigationStore";

const PAGE_NAMES: Record<string, string> = {
    "/": "Home",
    "/shop": "Shop",
    "/about": "About",
    "/contact": "Contact",
    "/returns": "Returns",
    "/profile": "Profile",
    "/cart": "Bag",
    "/checkout": "Checkout",
    "/faq": "FAQ",
    "/wishlist": "Wishlist",
    "/search": "Search",
    "/new-arrivals": "New Arrivals",
    "/privacy": "Privacy",
    "/terms": "Terms",
    "/shipping": "Shipping",
    "/track-order": "Track Order"
};

export function HistoryTracker() {
    const pathname = usePathname();
    const pushHistory = useNavigationStore(state => state.pushHistory);

    useEffect(() => {
        let name = PAGE_NAMES[pathname] || "Previous Page";

        // Handle dynamic routes like /product/[id]
        if (pathname.startsWith("/product/")) {
            name = "Product";
        }

        pushHistory(pathname, name);
    }, [pathname, pushHistory]);

    return null;
}
