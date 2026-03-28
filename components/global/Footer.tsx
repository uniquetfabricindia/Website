"use client";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, Zap, ArrowUpRight, Globe, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "@/store/useLanguageStore";

export default function Footer() {
    const { t } = useTranslation();
    return (
        <footer className="relative bg-[#1C1C1C] text-[#FFFFFF] pt-12 pb-6 overflow-hidden border-t border-white/5">
            {/* Architectural Background Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-[12vw] font-brand text-white/[0.03] leading-none whitespace-nowrap translate-y-4 tracking-tighter">
                    Unique t
                </span>
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Primary Architectural Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-10">
                    {/* Brand Signature & Philosophy */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-6">
                        <div className="space-y-3">
                            <Link href="/" className="text-3xl md:text-4xl font-brand text-[#FFE8A1] flex items-center gap-2 group tracking-tight">
                                Unique <span className="text-white">t</span>
                                <div className="h-1.5 w-1.5 rounded-full bg-[#FFE8A1] group-hover:scale-[2.5] transition-transform duration-700 ease-out" />
                            </Link>
                            <p className="text-white/70 text-xs leading-relaxed font-body italic max-w-sm border-l-2 border-[#FFE8A1]/20 pl-4 py-1">
                                "{t('footer_philosophy')}"
                            </p>
                        </div>

                        {/* Certified Craftsmanship Block */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-3 bg-white/[0.03] backdrop-blur-md rounded-xl border border-white/5 group hover:bg-white/[0.07] hover:border-[#FFE8A1]/20 transition-all duration-700">
                                <ShieldCheck className="text-[#FFE8A1] mb-2 group-hover:rotate-[360deg] transition-transform duration-1000" size={16} />
                                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] mb-1 text-white">{t('footer_certified')}</h4>
                                <p className="text-[8px] text-white/80 uppercase font-bold tracking-widest">Made in India</p>
                            </div>
                            <div className="p-3 bg-white/[0.03] backdrop-blur-md rounded-xl border border-white/5 group hover:bg-white/[0.07] hover:border-[#FFE8A1]/20 transition-all duration-700">
                                <Zap className="text-[#FFE8A1] mb-2 group-hover:scale-125 transition-transform duration-700" size={16} />
                                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] mb-1 text-white">{t('footer_materials')}</h4>
                                <p className="text-[8px] text-white/80 uppercase font-bold tracking-widest">GOTS Certified Organic</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 relative items-start">
                        {/* Shop Links */}
                        <div className="space-y-3">
                            <h3 className="text-[#FFE8A1] font-black uppercase tracking-[0.3em] text-[10px] mb-3">Shop</h3>
                            <ul className="space-y-2">
                                {[
                                    { label: 'Shop All', href: '/shop/all' },
                                    { label: 'New Arrivals', href: '/new-arrivals' },
                                    { label: 'Men', href: '/shop/men' },
                                    { label: 'Women', href: '/shop/women' },
                                    { label: 'Kids', href: '/shop/kids' }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="group text-[11px] font-medium uppercase tracking-[0.15em] text-white/70 hover:text-[#FFE8A1] flex items-center gap-2 transition-all">
                                            <span className="w-0 group-hover:w-2 h-[1px] bg-[#FFE8A1] transition-all duration-500" />
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support Links */}
                        <div className="space-y-3">
                            <h3 className="text-[#FFE8A1] font-black uppercase tracking-[0.3em] text-[10px] mb-3">Support</h3>
                            <ul className="space-y-2">
                                {[
                                    { label: 'Track Order', href: '/track-order' },
                                    { label: 'About Us', href: '/about' },
                                    { label: 'Returns', href: '/returns' },
                                    { label: 'FAQ', href: '/faq' },
                                    { label: 'Contact', href: '/contact' }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="group text-[11px] font-medium uppercase tracking-[0.15em] text-white/70 hover:text-[#FFE8A1] flex items-center gap-2 transition-all">
                                            <span className="w-0 group-hover:w-2 h-[1px] bg-[#FFE8A1] transition-all duration-500" />
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Large Floating Capsule Logo on the Right */}
                        <div className="sm:col-span-1 flex items-center justify-center lg:justify-end lg:pt-0">
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                whileHover={{ scale: 1.05 }}
                                className="relative group cursor-pointer"
                            >
                                {/* Static Capsule Background */}
                                <div className="bg-white px-8 py-4 md:px-10 md:py-6 rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.3)] group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-700 border border-white/20">
                                    <div className="relative w-42 h-12 md:w-52 md:h-28">
                                        <Image
                                            src="/logo/logo.png"
                                            alt="Unique T Brand"
                                            fill
                                            className="object-contain group-hover:scale-105 transition-transform duration-700"
                                            priority
                                        />
                                    </div>
                                </div>
                                {/* Subtle Glow */}
                                <div className="absolute inset-x-0 -bottom-4 h-6 bg-[#FFE8A1]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Secondary Interaction Band */}
                <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 animate__animated animate__fadeInUp">
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { name: 'Instagram', icon: Instagram },
                            { name: 'X-Archive', icon: Twitter },
                            { name: 'Youtube', icon: Youtube }
                        ].map((social) => (
                            <Link key={social.name} href="#" className="group flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.1em] text-white/80 hover:text-[#FFE8A1] transition-all">
                                <div className="p-1.5 bg-white/[0.03] rounded-full group-hover:bg-[#FFE8A1]/10 transition-colors">
                                    <social.icon size={10} className="group-hover:scale-110 transition-transform" />
                                </div>
                                <span>{social.name}</span>
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 text-[8px] font-medium uppercase tracking-[0.2em] text-white/50">
                        <span className="flex items-center gap-2"><Globe size={10} className="text-[#FFE8A1]/50" /> Worldwide Shipping</span>
                    </div>
                </div>

                {/* Final Legal Disclaimer */}
                <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-3 border-t border-white/5 pt-3">
                    <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/80">
                        © {new Date().getFullYear()} UNIQUE T {t('footer_rights')}
                    </p>
                    <div className="flex gap-4 text-[8px] font-bold uppercase tracking-[0.3em] text-white/80">
                        <Link href="/privacy" className="hover:text-[#FFE8A1] transition-all">{t('footer_privacy')}</Link>
                        <Link href="/terms" className="hover:text-[#FFE8A1] transition-all">{t('footer_terms')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
