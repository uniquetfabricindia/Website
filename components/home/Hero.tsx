"use client";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const HERO_SLIDES = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
        title: "Streetwear Redefined",
        subtitle: "Discover the latest collection of oversized tees and hoodies.",
        cta: "Shop Men",
        link: "/shop/men"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1529139574466-a302d2052574?q=80&w=2070&auto=format&fit=crop",
        title: "Urban Esthetics",
        subtitle: "Bold prints and premium fabrics for the modern woman.",
        cta: "Shop Women",
        link: "/shop/women"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1503919545800-82bdba6ce4b7?q=80&w=2070&auto=format&fit=crop",
        title: "New Arrivals",
        subtitle: "Be the first to cop the freshest drops of the season.",
        cta: "Explore Now",
        link: "/shop/new-arrivals"
    }
];

export default function Hero() {
    const plugin = useRef(
        Autoplay({ delay: 6000, stopOnInteraction: true })
    )

    return (
        <section className="w-full h-screen min-h-[800px] relative overflow-hidden bg-[#0a0a0a]">
            <Carousel
                plugins={[plugin.current]}
                className="w-full h-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
                opts={{
                    loop: true,
                }}
            >
                <CarouselContent className="h-screen min-h-[800px] ml-0">
                    {HERO_SLIDES.map((slide) => (
                        <CarouselItem key={slide.id} className="pl-0 relative w-full h-full">
                            {/* Deep Cinematic Overlays */}
                            <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                            <div className="absolute inset-y-0 left-0 w-[50%] bg-gradient-to-r from-black/80 via-black/20 to-transparent z-10 hidden md:block" />

                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover object-center transition-transform duration-[12s] ease-out scale-105 group-hover:scale-110"
                                priority
                            />

                            <div className="absolute inset-0 z-20 flex flex-col items-start justify-end pb-32 md:justify-center md:pb-0 container mx-auto px-6 md:px-20 overflow-hidden">
                                <div className="max-w-4xl space-y-8">
                                    <div className="overflow-hidden">
                                        <span
                                            data-aos="reveal-up"
                                            className="text-gold font-black tracking-[0.6em] uppercase text-[10px] md:text-xs mb-4 block animate-slide-up"
                                        >
                                            Unique T. Signature Drop
                                        </span>
                                    </div>

                                    <p
                                        data-aos="fade-up"
                                        className="text-2xl md:text-4xl font-body font-medium text-white max-w-4xl leading-tight uppercase tracking-[0.2em]"
                                    >
                                        {slide.title}
                                    </p>

                                    <div className="overflow-hidden">
                                        <p
                                            data-aos="fade-up"
                                            data-aos-delay="400"
                                            className="text-white/60 text-lg md:text-2xl font-body mt-8 max-w-xl leading-relaxed italic border-l-2 border-maroon/30 pl-8"
                                        >
                                            {slide.subtitle}
                                        </p>
                                    </div>

                                    <div className="pt-10 flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="600">
                                        <Link href={slide.link}>
                                            <Button
                                                size="sm"
                                                className="bg-maroon text-white hover:bg-transparent hover:text-white px-8 py-6 rounded-full font-bold text-[10px] uppercase tracking-[0.4em] transition-all duration-500 hover:scale-110 active:scale-95 group border border-transparent hover:border-white shadow-xl"
                                            >
                                                Acquire Now
                                            </Button>
                                        </Link>
                                        <Link href="/shop/all">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="border-white/10 text-white bg-white/5 px-8 py-6 rounded-full font-bold text-[10px] uppercase tracking-[0.4em] backdrop-blur-md transition-all hover:scale-110 active:scale-95"
                                            >
                                                The Archive
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Minimalist Controls */}
                <div className="absolute bottom-12 right-12 z-30 flex gap-4">
                    <CarouselPrevious className="relative static translate-x-0 translate-y-0 w-16 h-16 bg-white/10 backdrop-blur-2xl border-white/20 text-white hover:bg-maroon hover:border-maroon transition-all duration-500" />
                    <CarouselNext className="relative static translate-x-0 translate-y-0 w-16 h-16 bg-white/10 backdrop-blur-2xl border-white/20 text-white hover:bg-maroon hover:border-maroon transition-all duration-500" />
                </div>
            </Carousel>
        </section>
    );
}
