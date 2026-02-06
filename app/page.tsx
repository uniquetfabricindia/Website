"use client";

import Hero from "@/components/home/Hero";
import ProductCard from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { CATEGORIES, MOCK_PRODUCTS } from "@/lib/data";
import { ArrowRight, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Home() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 20);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Bento Categories Grid */}
      <section className="py-48 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="flex flex-col text-center mb-32">
            <span className="text-maroon font-black tracking-[0.8em] uppercase text-[11px] mb-8" data-aos="fade-up">The Architecture</span>
            <p className="text-lg md:text-2xl font-body font-medium text-slate/60 max-w-4xl mx-auto leading-relaxed uppercase tracking-[0.2em]" data-aos="fade-up" data-aos-delay="100">
              Curated Silhouettes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-8 h-auto md:h-[900px]">
            {/* Featured: Men (Large 2x2 tile) */}
            <Link
              href="/shop/men"
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-[4rem] shadow-2xl transition-all duration-1000"
              data-aos="fade-up"
            >
              <Image
                src={CATEGORIES.find(c => c.id === 'men')?.image || ''}
                alt="Men"
                fill
                className="object-cover transition-transform duration-[3s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/80 opacity-40 group-hover:opacity-80 transition-opacity duration-700" />

              {/* Internal Glass Tile on Hover */}
              <div className="absolute inset-0 glass-card m-16 rounded-[3.5rem] border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center text-white scale-95 group-hover:scale-100 backdrop-blur-2xl">
                <span className="text-gold font-medium tracking-[0.5em] uppercase text-[9px] mb-4">Archive 01</span>
                <h3 className="text-3xl font-body font-light uppercase mb-10 tracking-[0.3em] text-center">MEN</h3>
                <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-slate transition-all duration-500">
                  <ArrowRight size={20} />
                </div>
              </div>

              {/* Static Labels */}
              <div className="absolute bottom-12 left-12 text-cream group-hover:opacity-0 transition-opacity duration-500">
                <h3 className="text-2xl font-body font-medium uppercase tracking-[0.2em]">Men</h3>
                <span className="text-[9px] uppercase font-medium tracking-[0.4em] text-gold/80 mt-2 block">Explore Collection</span>
              </div>
            </Link>

            {/* Architecture: Women (Tall 1x2 tile) */}
            <Link
              href="/shop/women"
              className="md:col-span-1 md:row-span-2 group relative overflow-hidden rounded-[4rem] shadow-2xl transition-all duration-1000"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <Image
                src={CATEGORIES.find(c => c.id === 'women')?.image || ''}
                alt="Women"
                fill
                className="object-cover transition-transform duration-[3s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/80 opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
              <div className="absolute bottom-12 left-10 right-10 text-center text-cream">
                <h3 className="text-xl font-body font-medium uppercase tracking-[0.2em] mb-4">Women</h3>
                <div className="w-8 mx-auto h-[1px] bg-gold/30 mb-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                <span className="text-[9px] uppercase font-medium tracking-[0.4em] text-gold/60 opacity-0 group-hover:opacity-100 transition-all duration-500">The Signature Femme</span>
              </div>
            </Link>

            {/* Heritage Tile (Minimalist Glass) */}
            <div
              className="md:col-span-1 md:row-span-1 glass-card rounded-[3rem] p-10 flex flex-col justify-between border-white/20 shadow-xl overflow-hidden group relative"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-maroon/5 rounded-full blur-3xl group-hover:bg-maroon/10 transition-colors" />
              <span className="text-maroon font-medium tracking-[0.4em] uppercase text-[9px] relative z-10">Boutique Heritage</span>
              <p className="text-sm font-body font-medium text-slate/60 leading-relaxed relative z-10 uppercase tracking-widest italic">
                "Crafting digital elegance through urban threads."
              </p>
              <div className="space-y-4 relative z-10">
                <div className="h-[1px] w-8 bg-maroon/40" />
                <span className="text-[9px] uppercase font-medium tracking-[0.3em] text-slate/30 block">Est. 2024</span>
              </div>
            </div>

            {/* Signature: Kids (1x1 tile) */}
            <Link
              href="/shop/kids"
              className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-[3rem] shadow-2xl transition-all duration-1000"
              data-aos="fade-up"
              data-aos-delay="450"
            >
              <Image
                src={CATEGORIES.find(c => c.id === 'kids')?.image || ''}
                alt="Kids"
                fill
                className="object-cover transition-transform duration-[3s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/80 opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
              <div className="absolute inset-0 flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700">
                <div className="w-14 h-14 rounded-full bg-cream/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white">
                  <ArrowRight size={18} />
                </div>
              </div>
              <div className="absolute bottom-8 left-8 text-cream">
                <h3 className="text-lg font-body font-medium uppercase tracking-[0.2em]">Kids</h3>
                <span className="text-[8px] uppercase tracking-[0.3em] text-gold/40 block mt-2">New Collection</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* The Philosophy */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none select-none">
          <h2 className="text-[30rem] font-black uppercase leading-none transform -rotate-12 translate-y-32">UNIQUE</h2>
        </div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <span className="text-maroon font-black tracking-[0.8em] uppercase text-[11px] mb-10">Our Essence</span>
          <p className="text-lg md:text-2xl font-body font-medium text-slate/60 max-w-4xl leading-relaxed uppercase tracking-[0.2em]" data-aos="fade-up">
            Redefining the Street through Minimalist Architecture and Premium Soul.
          </p>
          <p className="text-xl md:text-3xl font-body text-slate/40 mt-16 max-w-3xl leading-relaxed italic font-medium" data-aos="fade-up" data-aos-delay="200">
            "We don't just create garments. We engineer the bridge between urban rebellion and refined luxury."
          </p>
          <Link href="/about" className="mt-20 group" data-aos="fade-up" data-aos-delay="400">
            <Button variant="ghost" className="text-slate font-black uppercase tracking-[0.4em] text-xs gap-4 group-hover:text-maroon transition-all">
              Discover Our Story <div className="p-3 bg-slate text-cream rounded-full group-hover:bg-maroon transition-all"><ArrowRight size={16} /></div>
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Drops Stage */}
      <section className="py-48 bg-white/30 backdrop-blur-sm relative border-y border-slate/5">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-32 gap-12">
            <div className="text-center md:text-left">
              <span className="text-maroon font-black tracking-[0.8em] uppercase text-[11px] mb-8 block" data-aos="fade-right">The Archive</span>
              <p className="text-lg md:text-2xl font-body font-medium text-slate/60 max-w-4xl leading-relaxed uppercase tracking-[0.2em]" data-aos="fade-right" data-aos-delay="100">
                Featured Artworks
              </p>
            </div>
            <Link href="/shop/all" data-aos="fade-left">
              <Button variant="ghost" className="text-maroon font-black text-xs uppercase tracking-[0.4em] hover:text-slate transition-all p-0 flex items-center gap-6 group">
                VIew THE FULL DROP <div className="w-12 h-12 rounded-full border border-maroon/20 flex items-center justify-center group-hover:bg-maroon group-hover:text-cream transition-all duration-500"><ArrowRight className="w-5 h-5" /></div>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 2xl:grid-cols-6 gap-8 md:gap-12">
            {featuredProducts.map((product, index) => (
              <div key={product.id} data-aos="fade-up" data-aos-delay={index * 150} className={index % 2 !== 0 ? "md:translate-y-8" : ""}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate Promo Banner - Light Visibility Version */}
      <section className="py-48 relative overflow-hidden flex items-center bg-cream/50 border-t border-slate/5">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2070&auto=format&fit=crop"
            alt="Promo"
            fill
            className="object-cover opacity-10 mix-blend-multiply"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center">
          <div className="space-y-10 max-w-4xl">
            <span className="text-maroon font-black tracking-[1em] uppercase text-[10px] mb-8 block" data-aos="fade-down">Seasonal Exit</span>
            <h2 className="text-4xl md:text-7xl font-body font-medium leading-tight mb-10 tracking-[0.2em] uppercase text-slate" data-aos="zoom-in">
              The Great <br /><span className="text-maroon italic font-light lowercase">Clearance</span>
            </h2>
            <div className="flex flex-col items-center gap-10" data-aos="fade-up">
              <p className="text-lg md:text-2xl font-body tracking-[0.4em] font-light uppercase text-slate/40">
                Relinquishing Up to <span className="font-medium text-maroon italic px-2">50% OF value</span>
              </p>
              <Link href="/shop/sale">
                <Button
                  size="sm"
                  className="bg-maroon text-cream hover:bg-slate hover:text-white px-10 py-7 rounded-full font-bold text-[10px] uppercase tracking-[0.5em] transition-all duration-700 transform hover:scale-110 shadow-xl border-none group"
                >
                  Enter the Archive <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
