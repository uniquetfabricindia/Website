"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Copy, Check, X, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Coupon Data derived from public/coupons.txt
const COUPONS = [
    { code: "FIRST100", type: "FLAT", value: "₹100 OFF", desc: "For first-time archival acquisitions.", min: "No min order" },
    { code: "UNIQUE10", type: "PERCENT", value: "10% OFF", desc: "Flat 10% reduction across the entire collection.", min: "No min order" },
    { code: "ARCHIVE20", type: "PERCENT", value: "20% OFF", desc: "Unlock 20% reduction for curated collections.", min: "Orders > ₹5,000" },
    { code: "LUXE500", type: "FLAT", value: "₹500 OFF", desc: "Premium reduction for large orders.", min: "Orders > ₹3,000" },
    { code: "STEAL15", type: "PERCENT", value: "15% OFF", desc: "Limited-time 15% reduction on all artifacts.", min: "No min order" },
    { code: "MAROON", type: "FLAT", value: "₹200 OFF", desc: "Signature Maroon season special reduction.", min: "Orders > ₹1,500" },
    { code: "FREESHIP", type: "SHIPPING", value: "FREE SHIP", desc: "Complimentary global archival delivery.", min: "No min order" },
];

export default function CouponCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-rotate
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % COUPONS.length);
        }, 4000); // Rotate every 4 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="w-full bg-gradient-to-b from-transparent via-white/5 to-transparent py-8 overflow-hidden relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative h-[120px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "backOut" }}
                            className="relative w-full max-w-5xl mx-auto"
                        >
                            {/* Clean Coupon Ticket */}
                            <div className="relative bg-[#FFFFFF] shadow-lg rounded-2xl flex items-center justify-between gap-4 md:gap-8 px-6 md:px-12 py-5 h-[100px] w-full border-2 border-dashed border-maroon/15">

                                {/* Left: Offer */}
                                <div className="flex flex-col justify-center items-start flex-1 min-w-0">
                                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-maroon/40 mb-1">Discount Offer</span>
                                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#8B0000] leading-tight">
                                        Get {COUPONS[currentIndex].value.replace(" OFF", "")} <span className="text-lg md:text-xl">Off</span>
                                    </h3>
                                    <p className="text-[9px] md:text-[10px] font-bold text-slate/50 uppercase mt-0.5">
                                        {COUPONS[currentIndex].min}*
                                    </p>
                                </div>

                                {/* Right: Code Box */}
                                <div className="relative bg-white rounded-xl px-4 md:px-8 py-2 md:py-3 shadow-md border border-maroon/10 flex flex-col items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0">
                                    <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-slate/40 mb-0.5">Coupon Code</span>
                                    <span className="text-base md:text-lg font-black uppercase tracking-widest text-maroon whitespace-nowrap">{COUPONS[currentIndex].code}</span>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
