"use client";

import Hero from "@/components/home/Hero";
import CouponCarousel from "@/components/home/CouponCarousel";
import VendorAds from "@/components/home/VendorAds";
import CategoryGrid from "@/components/home/CategoryGrid";
import IsometricFeatures from "@/components/home/IsometricFeatures";
import ProductCard from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { CATEGORIES, MOCK_PRODUCTS } from "@/lib/data";
import { ArrowRight, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import ProductCardSkeleton from "@/components/shop/ProductCardSkeleton";
import { useTranslation } from "@/store/useLanguageStore";

import SaleMarquee from "@/components/home/SaleMarquee";

export default function Home() {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000); // 2s premium entry
    return () => clearTimeout(timer);
  }, []);

  const featuredProducts = MOCK_PRODUCTS.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7] relative overflow-hidden">
      {/* Subtle Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative z-10 flex flex-col w-full">
        <Hero />
        <SaleMarquee />
        <CategoryGrid />
        <CouponCarousel />

        {/* The Philosophy */}
        <section className="py-24 md:py-48 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.04] pointer-events-none select-none flex items-center justify-center">
            <h2 className="text-[25vw] md:text-[20vw] font-heading italic leading-none">Unique t</h2>
          </div>
          <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
            <span className="text-maroon font-bold tracking-[0.8em] uppercase text-[11px] mb-10 animate__animated animate__fadeInDown">{t('philosophy_essence')}</span>
            <p className="text-lg md:text-xl font-body font-medium text-slate/60 max-w-4xl leading-relaxed uppercase tracking-[0.2em] animate__animated animate__fadeInUp" data-aos="fade-up">
              {t('philosophy_desc')}
            </p>
            <p className="text-xl md:text-2xl font-body text-slate/40 mt-16 max-w-3xl leading-relaxed italic font-medium animate__animated animate__fadeInUp" data-aos="fade-up" data-aos-delay="200" style={{ animationDelay: '0.4s' }}>
              {t('philosophy_quote')}
            </p>
            <Link href="/about" className="mt-20 group animate__animated animate__fadeIn" data-aos="fade-up" data-aos-delay="400" style={{ animationDelay: '0.8s' }}>
              <Button variant="ghost" className="text-slate font-bold uppercase tracking-[0.4em] text-xs gap-4 group-hover:text-maroon transition-all group-hover:animate__animated animate__pulse">
                {t('philosophy_cta')} <div className="p-3 bg-slate text-cream rounded-full group-hover:bg-maroon transition-all"><ArrowRight size={16} /></div>
              </Button>
            </Link>
          </div>
        </section>

        {/* Isometric Brand Protocol */}
        <IsometricFeatures />

        {/* Vendor Advertisement Section */}
        <VendorAds />

        {/* Featured Drops Stage */}
        <section className="py-24 md:py-48 bg-white/30 backdrop-blur-sm relative border-y border-slate/5">
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-32 gap-12">
              <div className="text-center md:text-left">
                <span className="text-maroon font-bold tracking-[0.8em] uppercase text-[11px] mb-8 block animate__animated animate__fadeInLeft" data-aos="fade-right">{t('featured_archive')}</span>
                <h2 className="text-4xl md:text-5xl font-heading font-black uppercase mb-6 tracking-tighter text-slate leading-none animate__animated animate__fadeInLeft" data-aos="fade-right" data-aos-delay="100" style={{ animationDelay: '0.2s' }}>
                  {t('featured_title')}
                </h2>
              </div>
              <Link href="/shop/all" data-aos="fade-left" className="animate__animated animate__fadeInRight">
                <Button variant="ghost" className="text-maroon font-bold text-xs uppercase tracking-[0.4em] hover:text-slate transition-all p-0 flex items-center gap-6 group">
                  {t('featured_cta')} <div className="w-12 h-12 rounded-full border border-maroon/20 flex items-center justify-center group-hover:bg-maroon group-hover:text-cream transition-all duration-500"><ArrowRight className="w-5 h-5" /></div>
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 2xl:grid-cols-6 gap-8 md:gap-12">
              {isLoading
                ? [...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)
                : featuredProducts.map((product, index) => (
                  <div key={product.id} data-aos="fade-up" data-aos-delay={index * 150} className={cn(index % 2 !== 0 ? "md:translate-y-8" : "", "animate__animated animate__zoomIn")} style={{ animationDelay: `${index * 0.1}s` }}>
                    <ProductCard product={product} />
                  </div>
                ))
              }
            </div>
          </div>
        </section>


        {/* Ultimate Promo Banner - Light Visibility Version */}
        <section className="py-24 md:py-48 relative overflow-hidden flex items-center bg-cream/50 border-t border-slate/5">
          <div className="absolute inset-0">
            <Image
              src="/display_img/salecouple.jpg"
              alt="Promo"
              fill
              className="object-cover opacity-10 mix-blend-multiply"
            />
          </div>
          <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center">
            <div className="space-y-10 max-w-4xl">
              <span className="text-maroon font-bold tracking-[1em] uppercase text-[10px] mb-8 block animate__animated animate__fadeInDown" data-aos="fade-down">{t('promo_exit')}</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black leading-none mb-10 tracking-tighter uppercase text-slate animate__animated animate__jackInTheBox" data-aos="zoom-in">
                {t('promo_title')}
              </h2>
              <div className="flex flex-col items-center gap-10 animate__animated animate__fadeInUp" data-aos="fade-up" style={{ animationDelay: '0.4s' }}>
                <p className="text-lg md:text-2xl font-body tracking-[0.4em] font-light uppercase text-slate/40">
                  {t('promo_sub')}
                </p>
                <Link href="/shop/sale">
                  <Button
                    size="sm"
                    className="bg-maroon text-cream hover:bg-slate hover:text-white px-10 py-7 rounded-full font-bold text-[10px] uppercase tracking-[0.5em] transition-all duration-700 transform hover:scale-110 shadow-xl border-none group animate__animated animate__pulse animate__infinite"
                  >
                    {t('promo_cta')} <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
