"use client";
import React from "react";
import { motion } from "framer-motion";
import { User, UserPlus, Baby, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const features = [
    {
        title: "Men's Collection",
        desc: "Precision-engineered archival menswear.",
        offer: "UPTO 60% OFF",
        icon: User,
        href: "/shop/men",
        delay: 0.1
    },
    {
        title: "Women's Collection",
        desc: "Curation optimized for the modern silhouette.",
        offer: "UPTO 80% OFF",
        icon: UserPlus,
        href: "/shop/women",
        delay: 0.2
    },
    {
        title: "Kids' Collection",
        desc: "Archival essentials for the next generation.",
        offer: "FLAT 50% OFF",
        icon: Baby,
        href: "/shop/kids",
        delay: 0.3
    }
];

export default function IsometricFeatures() {
    return (
        <section className="py-24 md:py-48 bg-[#FDFBF7] relative overflow-hidden">
            {/* Background Architectural Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(30deg, #000 1px, transparent 1px), linear-gradient(150deg, #000 1px, transparent 1px)', backgroundSize: '60px 104px' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center mb-24">
                    <span className="text-maroon font-black tracking-[0.6em] uppercase text-[10px] mb-6">Discovery Protocol</span>
                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase text-slate tracking-tighter italic leading-none">
                        Archival <span className="text-maroon not-italic">Infrastructure</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 perspective-1000">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, rotateX: 20, rotateY: -20, rotateZ: 10, y: 50 }}
                            whileInView={{ opacity: 1, rotateX: 0, rotateY: 0, rotateZ: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: feature.delay, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative"
                        >
                            <Link href={feature.href} className="block h-full">
                                <div
                                    className="relative bg-white/40 backdrop-blur-xl border-2 border-white/60 p-10 rounded-[2.5rem] shadow-2xl transition-all duration-700 group-hover:-translate-y-8 group-hover:rotate-x-12 group-hover:rotate-y-12 h-full flex flex-col items-center text-center overflow-hidden"
                                    style={{
                                        transform: 'skewY(-5deg) rotateX(10deg) rotateY(-10deg)',
                                        transformStyle: 'preserve-3d'
                                    }}
                                >
                                    {/* Sale Tag */}
                                    <div className="absolute top-6 right-6 z-50 transform translate-z-50">
                                        <span className="bg-maroon text-cream px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl animate-pulse">
                                            {feature.offer}
                                        </span>
                                    </div>

                                    {/* Isometric Depth Effect */}
                                    <div className="absolute top-0 left-0 w-full h-full bg-slate-100/20 translate-z-[-20px] rounded-[2.5rem]"></div>

                                    <div className="w-20 h-20 rounded-3xl bg-slate text-cream flex items-center justify-center mb-8 shadow-xl group-hover:bg-maroon transition-colors duration-500 transform translate-z-20">
                                        <feature.icon className="w-10 h-10" />
                                    </div>

                                    <h3 className="text-xl font-heading font-black uppercase text-slate mb-4 tracking-tight translate-z-30">
                                        {feature.title}
                                    </h3>

                                    <p className="text-[11px] font-bold text-slate/40 uppercase tracking-widest leading-relaxed mb-8 translate-z-10">
                                        {feature.desc}
                                    </p>

                                    <div className="mt-auto flex items-center gap-3 text-maroon font-black uppercase text-[10px] tracking-widest group-hover:gap-6 transition-all duration-500 translate-z-40">
                                        Access Archive <ArrowRight className="w-4 h-4" />
                                    </div>

                                    {/* Glass Glare */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0"></div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
