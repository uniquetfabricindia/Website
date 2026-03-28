"use client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/store/useLanguageStore";

export default function Hero() {
    const { t } = useTranslation();
    const HERO_SLIDES = [
        {
            id: 1,
            asset: "/videos/womens.mp4",
            type: "video",
            title: t('hero_slide1_title'),
            subtitle: t('hero_slide1_sub'),
            link: "/shop/women"
        },
        {
            id: 2,
            asset: "/videos/mens.mp4",
            type: "video",
            title: t('hero_slide2_title'),
            subtitle: t('hero_slide2_sub'),
            link: "/shop/men"
        },
        {
            id: 3,
            asset: "/videos/kids.mp4",
            type: "video",
            title: t('hero_slide3_title'),
            subtitle: t('hero_slide3_sub'),
            link: "/shop/kids"
        }
    ];

    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    const plugin = useRef(
        Autoplay({ delay: 8000, stopOnInteraction: false })
    )

    useEffect(() => {
        if (!api) return;

        setCurrent(api.selectedScrollSnap());

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);

    const { scrollY } = useScroll();
    const yText = useTransform(scrollY, [0, 300], [0, 100]);
    const ySub = useTransform(scrollY, [0, 300], [0, 50]);

    return (
        <section className="w-full h-screen min-h-[600px] md:min-h-[800px] relative overflow-hidden bg-[#1C1C1C]">
            <Carousel
                setApi={setApi}
                plugins={[plugin.current]}
                className="w-full h-full"
                opts={{
                    loop: true,
                }}
            >
                <CarouselContent className="h-screen min-h-[600px] md:min-h-[800px] ml-0">
                    {HERO_SLIDES.map((slide) => (
                        <CarouselItem key={slide.id} className="pl-0 relative w-full h-full">
                            {/* Deep Cinematic Overlays */}
                            <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                            <div className="absolute inset-y-0 left-0 w-[50%] bg-gradient-to-r from-black/80 via-black/20 to-transparent z-10 hidden md:block" />

                            {slide.type === "video" ? (
                                <video
                                    src={slide.asset}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="absolute inset-0 w-full h-full object-cover object-center"
                                />
                            ) : (
                                <Image
                                    src={slide.asset}
                                    alt={slide.title}
                                    fill
                                    className="object-cover object-center transition-transform duration-[12s] ease-out scale-105"
                                    priority
                                />
                            )}

                            <div className="absolute inset-0 z-20 flex flex-col items-start justify-end pb-32 md:justify-center md:pb-0 container mx-auto px-6 md:px-20 overflow-hidden pt-24 md:pt-32">
                                <div className="max-w-4xl space-y-8">
                                    <div className="overflow-hidden">
                                        <motion.span
                                            style={{ y: ySub }}
                                            className="text-white font-black tracking-[0.6em] uppercase text-[10px] md:text-xs mb-4 block animate__animated animate__fadeInDown"
                                        >
                                            Unique T - Signature Drop
                                        </motion.span>
                                    </div>

                                    <motion.p
                                        style={{ y: yText }}
                                        className="text-xl md:text-3xl font-body font-semibold text-white max-w-4xl leading-tight uppercase tracking-[0.15em] animate__animated animate__fadeInLeft"
                                    >
                                        {slide.title}
                                    </motion.p>

                                    <div className="overflow-hidden">
                                        <motion.p
                                            style={{ y: ySub }}
                                            className="text-white/70 text-base md:text-xl font-body mt-6 max-w-xl leading-relaxed italic border-l-2 border-maroon/30 pl-8 animate__animated animate__fadeInUp"
                                        >
                                            {slide.subtitle}
                                        </motion.p>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Minimalist Line Indicators (_ _ _) */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-4 items-center">
                    {HERO_SLIDES.map((_, index) => (
                        <div
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            className="cursor-pointer group py-4 relative"
                        >
                            {/* Background Track */}
                            <div className={cn(
                                "h-1.5 rounded-full transition-all duration-500 backdrop-blur-md border border-white/10",
                                current === index
                                    ? "w-24 bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                    : "w-12 bg-white/10 hover:w-16 hover:bg-white/20"
                            )}>
                                {/* Progress Bar (Only for current) */}
                                {current === index && (
                                    <motion.div
                                        layoutId="active-indicator"
                                        className="absolute inset-0 h-full bg-gradient-to-r from-maroon via-red-800 to-maroon rounded-full z-10 shadow-[0_0_10px_rgba(128,0,0,0.8)]"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 8, ease: "linear" }}
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </Carousel>
        </section>
    );
}
