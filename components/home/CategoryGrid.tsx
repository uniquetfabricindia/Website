"use client";
import { CATEGORIES } from "@/lib/data";
import { useTranslation } from "@/store/useLanguageStore";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { cn } from "@/lib/utils";

export default function CategoryGrid() {
    const { t } = useTranslation();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] as const }
        }
    };

    return (
        <section className="py-24 px-4 md:px-8 bg-[#1C1C1C] overflow-hidden">
            <div className="container mx-auto max-w-7xl">
                {/* Minimalist Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block"
                        >
                            {t('cat_grid_subtitle')}
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-heading text-white uppercase tracking-tight leading-none"
                        >
                            Curated <span className="text-white/20">Collections</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/40 text-sm md:text-base max-w-md leading-relaxed"
                    >
                        {t('cat_grid_title')}
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]"
                >
                    {/* Men's Collection - Large Tile */}
                    <motion.div variants={itemVariants} className="md:col-span-2 md:row-span-2 group relative rounded-[2rem] overflow-hidden border border-white/5 bg-[#1C1C1C]">
                        <Link href="/shop/men" className="block w-full h-full">
                            <Image
                                src={CATEGORIES.find(c => c.id === 'men')?.image || ''}
                                alt="Men"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <span className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
                                        01 — Menswear
                                    </span>
                                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all duration-300">
                                        <ArrowUpRight size={20} />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-4xl md:text-6xl font-heading text-white uppercase mb-2">Men</h3>
                                    <p className="text-white/60 text-sm md:text-base max-w-xs">{t('cat_men_tag')}</p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Women's Collection - Tall Tile */}
                    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-2 group relative rounded-[2rem] overflow-hidden border border-white/5 bg-[#1C1C1C]">
                        <Link href="/shop/women" className="block w-full h-full">
                            <Image
                                src={CATEGORIES.find(c => c.id === 'women')?.image || ''}
                                alt="Women"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90 opacity-80" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    <ArrowRight size={18} />
                                </div>
                                <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2 block">{t('cat_women_tag')}</span>
                                <h3 className="text-3xl font-heading text-white uppercase mb-4">Women</h3>
                                <div className="h-[1px] w-full bg-white/20 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                            </div>
                        </Link>
                    </motion.div>

                    {/* Brand/Quote - Small Tile with Isometric Depth */}
                    <div className="md:col-span-1 md:row-span-1 relative h-full">
                        <motion.div
                            variants={itemVariants}
                            className="relative h-full w-full rounded-[2rem] overflow-visible border-2 border-white/5 bg-white/5 p-6 flex flex-col justify-between group hover:border-maroon/30 transition-all duration-700 shadow-2xl backdrop-blur-md"
                            style={{
                                transform: 'perspective(1000px) rotateX(10deg) rotateY(-10deg)',
                                transformStyle: 'preserve-3d'
                            }}
                            whileHover={{
                                rotateX: 15,
                                rotateY: -15,
                                translateZ: 20,
                                scale: 1.05
                            }}
                        >
                            {/* 3D Floating Image */}
                            <div className="absolute -right-12 -top-24 w-80 h-[35rem] z-20 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-12 group-hover:rotate-12" style={{ transform: 'translateZ(100px)' }}>
                                <Image
                                    src="/display_img/couple.png"
                                    alt="Fashion Couple"
                                    fill
                                    className="object-contain drop-shadow-[0_60px_80px_rgba(0,0,0,0.8)]"
                                />
                            </div>

                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity z-0">
                                <Sparkles size={60} />
                            </div>

                            <div className="absolute top-6 left-6 z-30" style={{ transform: 'translateZ(60px)' }}>
                                <span className="bg-black/80 backdrop-blur-xl px-4 py-2 rounded-full text-white font-black tracking-[0.3em] uppercase text-[10px] border border-white/20 shadow-2xl inline-block">
                                    UNIQUE ARCHIVE
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Kids Collection - Small Tile */}
                    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1 group relative rounded-[2rem] overflow-hidden border border-white/5 bg-[#1C1C1C]">
                        <Link href="/shop/kids" className="block w-full h-full">
                            <Image
                                src={CATEGORIES.find(c => c.id === 'kids')?.image || ''}
                                alt="Kids"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

                            <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center">
                                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-4 transform group-hover:scale-110 transition-transform duration-300 group-hover:bg-white group-hover:text-black">
                                    <ArrowRight size={20} />
                                </div>
                                <h3 className="text-2xl font-heading text-white uppercase">Kids</h3>
                            </div>
                        </Link>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
