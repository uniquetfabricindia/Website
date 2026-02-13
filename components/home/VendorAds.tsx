"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Tag, X, Clock, TrendingUp, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useTranslation } from "@/store/useLanguageStore";

export default function VendorAds() {
    const { t } = useTranslation();

    // Sample vendor ads
    const VENDOR_ADS = [
        {
            id: 1,
            vendorName: "Urban Collective",
            title: t('hero_slide1_title'), // Reusing or adding new
            description: t('hero_slide1_sub'),
            highlights: [t('vendor_limited'), "Handmade", "Premium Quality"],
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=2128&auto=format&fit=crop",
            link: "/shop/accessories",
            backgroundColor: "#1C1C1C",
        },
        {
            id: 2,
            vendorName: "Minimalist Atelier",
            title: t('hero_slide2_title'),
            description: t('hero_slide2_sub'),
            highlights: ["Sustainable", "Minimalist", "Versatile"],
            image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
            link: "/shop/women",
            backgroundColor: "#1C1C1C",
        },
        {
            id: 3,
            vendorName: "Heritage Footwear",
            title: t('hero_slide3_title'),
            description: t('hero_slide3_sub'),
            highlights: ["Artisan Made", "Street Style", "Premium"],
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop",
            link: "/shop/men",
            backgroundColor: "#1C1C1C",
        },
    ];

    // Sample coupons with terms and conditions
    const AVAILABLE_COUPONS = [
        {
            id: 1,
            code: "WELCOME20",
            discount: "20%",
            title: "New User",
            description: "First purchase",
            validUntil: "2026-03-31",
            isUsed: false,
            terms: [
                "Valid for first-time customers only",
                "Minimum purchase of ₹1000 required",
                "Cannot be combined with other offers",
                "Valid until March 31, 2026"
            ]
        },
        {
            id: 2,
            code: "SUMMER25",
            discount: "25%",
            title: "Summer Sale",
            description: "Limited time",
            validUntil: "2026-04-15",
            isUsed: false,
            terms: [
                "Valid on all summer collection items",
                "Minimum purchase of ₹2000 required",
                "Valid until April 15, 2026",
                "Excludes sale items"
            ]
        },
        {
            id: 3,
            code: "EXCLUSIVE30",
            discount: "30%",
            title: "VIP Member",
            description: "Exclusive access",
            validUntil: "2026-05-01",
            isUsed: false,
            terms: [
                "Exclusive for VIP members",
                "Valid on entire catalog",
                "No minimum purchase required",
                "Valid until May 1, 2026"
            ]
        },
        {
            id: 4,
            code: "FREESHIP",
            discount: "FREE",
            title: "Free Shipping",
            description: "All orders",
            validUntil: "2026-12-31",
            isUsed: false,
            terms: [
                "Free shipping on all orders",
                "Valid across India",
                "No minimum purchase required",
                "Valid until December 31, 2026"
            ]
        },
    ];

    const [currentAd, setCurrentAd] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [currentCouponLeft, setCurrentCouponLeft] = useState(0);
    const [currentCouponRight, setCurrentCouponRight] = useState(1);
    const [selectedCoupon, setSelectedCoupon] = useState<typeof AVAILABLE_COUPONS[0] | null>(null);
    const [showTerms, setShowTerms] = useState(false);

    // Filter only valid and unused coupons
    const validCoupons = AVAILABLE_COUPONS.filter(coupon =>
        !coupon.isUsed && new Date(coupon.validUntil) > new Date()
    );

    // Auto-rotate vendor ads every 5 seconds
    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            setCurrentAd((prev) => (prev + 1) % VENDOR_ADS.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [isPaused]);

    // Auto-rotate left coupon every 3 seconds
    useEffect(() => {
        if (validCoupons.length === 0) return;
        const timer = setInterval(() => {
            setCurrentCouponLeft((prev) => (prev + 1) % validCoupons.length);
        }, 3000);

        return () => clearInterval(timer);
    }, [validCoupons.length]);

    // Auto-rotate right coupon every 3.5 seconds
    useEffect(() => {
        if (validCoupons.length === 0) return;
        const timer = setInterval(() => {
            setCurrentCouponRight((prev) => (prev + 1) % validCoupons.length);
        }, 3500);

        return () => clearInterval(timer);
    }, [validCoupons.length]);

    const goToNext = () => {
        setCurrentAd((prev) => (prev + 1) % VENDOR_ADS.length);
    };

    const goToPrevious = () => {
        setCurrentAd((prev) => (prev - 1 + VENDOR_ADS.length) % VENDOR_ADS.length);
    };

    const handleCouponClick = (coupon: typeof AVAILABLE_COUPONS[0]) => {
        setSelectedCoupon(coupon);
        setShowTerms(true);
    };

    const currentAdData = VENDOR_ADS[currentAd];
    const leftCoupon = validCoupons[currentCouponLeft % validCoupons.length];
    const rightCoupon = validCoupons[currentCouponRight % validCoupons.length];

    if (validCoupons.length === 0) {
        return null; // Don't show section if no valid coupons
    }

    return (
        <>
            <section
                className="relative py-24 md:py-32 overflow-hidden border-y border-gold/10"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-cream/50 to-cream" />

                <div className="container mx-auto px-6 relative z-10">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <span className="text-maroon font-bold tracking-[0.8em] uppercase text-[11px] mb-4 block">
                            {t('vendor_featured')}
                        </span>
                        <p className="text-sm font-body text-slate/40 uppercase tracking-[0.3em]">
                            {t('vendor_curated')}
                        </p>
                    </div>

                    {/* Main Content Grid - Full Width */}
                    <div className="w-full">
                        {/* Main Vendor Ad - Full Width */}
                        <div className="w-full max-w-7xl mx-auto px-2 md:px-0">
                            <div className="relative h-[400px] md:h-[700px] rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl">
                                {/* Ad Background Image */}
                                <Image
                                    src={currentAdData.image}
                                    alt={currentAdData.title}
                                    fill
                                    className="object-cover transition-transform duration-1000"
                                    priority
                                />

                                {/* Overlay gradient */}
                                <div
                                    className="absolute inset-0 transition-opacity duration-1000"
                                    style={{
                                        background: `linear-gradient(to right, ${currentAdData.backgroundColor}f0 0%, ${currentAdData.backgroundColor}95 50%, ${currentAdData.backgroundColor}00 100%)`
                                    }}
                                />

                                {/* Trending Badge */}
                                <div className="absolute top-8 right-8 bg-gold/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                                    <TrendingUp size={16} className="text-slate-900" />
                                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-900">
                                        {t('vendor_trending')}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
                                    <div className="max-w-2xl">
                                        {/* Vendor badge */}
                                        <div className="inline-flex items-center gap-2 bg-gold/90 text-slate-900 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                                            <Award size={16} />
                                            <span className="text-[9px] font-black uppercase tracking-[0.3em]">
                                                {currentAdData.vendorName}
                                            </span>
                                        </div>

                                        {/* Highlights */}
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {currentAdData.highlights.map((highlight, index) => (
                                                <span
                                                    key={index}
                                                    className="bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/20"
                                                >
                                                    {highlight}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Ad Title */}
                                        <h3 className="text-2xl md:text-7xl font-body font-light text-white mb-2 md:mb-4 tracking-wide leading-tight">
                                            {currentAdData.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-base md:text-2xl text-white/90 mb-6 md:mb-8 font-body leading-relaxed max-w-md">
                                            {currentAdData.description}
                                        </p>

                                        {/* CTA Button */}
                                        <Link href={currentAdData.link}>
                                            <Button
                                                className="bg-white text-slate-900 hover:bg-gold hover:text-slate-900 px-6 py-4 md:px-10 md:py-7 rounded-full font-bold text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.4em] transition-all duration-500 shadow-xl group h-auto"
                                            >
                                                {t('vendor_explore')}
                                                <ExternalLink className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>

                                {/* Navigation arrows */}
                                <button
                                    onClick={goToPrevious}
                                    className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/40 text-white hover:bg-white hover:text-slate-900 transition-all duration-300 flex items-center justify-center backdrop-blur-md z-20"
                                    aria-label="Previous ad"
                                >
                                    <ChevronLeft size={20} className="md:w-6 md:h-6" />
                                </button>

                                <button
                                    onClick={goToNext}
                                    className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/40 text-white hover:bg-white hover:text-slate-900 transition-all duration-300 flex items-center justify-center backdrop-blur-md z-20"
                                    aria-label="Next ad"
                                >
                                    <ChevronRight size={20} className="md:w-6 md:h-6" />
                                </button>

                                {/* Progress indicators */}
                                <div className="absolute bottom-8 md:bottom-12 right-8 md:right-12 flex gap-3">
                                    {VENDOR_ADS.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentAd(index)}
                                            className={cn(
                                                "h-2 rounded-full transition-all duration-500",
                                                index === currentAd
                                                    ? "w-16 bg-gold"
                                                    : "w-2 bg-white/40 hover:bg-white/60"
                                            )}
                                            aria-label={`Go to ad ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sponsor disclaimer */}
                    <p className="text-center text-xs text-slate/30 mt-6 uppercase tracking-widest">
                        {t('vendor_sponsored')}
                    </p>
                </div>
            </section>

            {/* Terms & Conditions Modal */}
            {showTerms && selectedCoupon && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[#1C1C1C] border-2 border-gold/30 rounded-3xl max-w-md w-full p-8 relative">
                        <button
                            onClick={() => setShowTerms(false)}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="text-center mb-6">
                            <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-2 rounded-full mb-4">
                                <Tag size={16} />
                                <span className="text-[10px] font-black uppercase tracking-wider">
                                    {t('vendor_details')}
                                </span>
                            </div>
                            <h3 className="text-3xl font-black text-gold mb-2">
                                {selectedCoupon.discount} OFF
                            </h3>
                            <p className="text-white text-lg font-bold uppercase">
                                {selectedCoupon.title}
                            </p>
                        </div>

                        <div className="bg-black/30 rounded-2xl p-4 mb-6 border border-gold/10">
                            <p className="text-neutral-400 text-xs uppercase tracking-wider mb-2">
                                {t('vendor_code')}
                            </p>
                            <p className="text-[#FFE8A1] font-black text-2xl tracking-widest text-center">
                                {selectedCoupon.code}
                            </p>
                        </div>

                        <div className="space-y-3 mb-6">
                            <p className="text-neutral-400 text-sm font-bold uppercase tracking-wider">
                                Terms & Conditions:
                            </p>
                            <ul className="space-y-2">
                                {selectedCoupon.terms.map((term, index) => (
                                    <li key={index} className="flex items-start gap-2 text-neutral-300 text-sm">
                                        <span className="text-gold mt-1">•</span>
                                        <span>{term}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            onClick={() => setShowTerms(false)}
                            className="w-full bg-gold hover:bg-gold/80 text-black font-bold uppercase tracking-wider py-6 rounded-full"
                        >
                            {t('vendor_got_it')}
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}
