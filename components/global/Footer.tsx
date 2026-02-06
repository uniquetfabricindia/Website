import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, Zap, ArrowUpRight, Globe, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
    return (
        <footer className="bg-white text-slate border-t-2 border-slate/5 pt-32 pb-16 overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Primary Architectural Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
                    {/* Brand Signature & Philosophy */}
                    <div className="lg:col-span-5 space-y-12">
                        <div className="space-y-6">
                            <Link href="/" className="text-4xl font-heading font-black tracking-widest text-maroon uppercase flex items-center gap-3">
                                UNIQUE <span className="text-slate">T.</span>
                                <span className="w-2 h-2 rounded-full bg-maroon animate-pulse" />
                            </Link>
                            <p className="text-slate/60 text-lg leading-relaxed font-body italic max-w-lg">
                                "The curation of identity through the architecture of high-precision apparel. We don't drop collections; we archive statements."
                            </p>
                        </div>

                        {/* Certified Craftsmanship Block */}
                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div className="p-6 bg-slate/5 rounded-3xl border border-slate/5 group hover:bg-white hover:shadow-2xl transition-all">
                                <ShieldCheck className="text-maroon mb-4 group-hover:scale-125 transition-transform" size={24} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest mb-2">Certified Craftsmanship</h4>
                                <p className="text-[9px] text-slate/40 uppercase font-black tracking-widest leading-loose">Mumbai | Repository V3.0</p>
                            </div>
                            <div className="p-6 bg-slate/5 rounded-3xl border border-slate/5 group hover:bg-white hover:shadow-2xl transition-all">
                                <Zap className="text-maroon mb-4 group-hover:scale-125 transition-transform" size={24} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest mb-2">Archival Materials</h4>
                                <p className="text-[9px] text-slate/40 uppercase font-black tracking-widest leading-loose">GOTS Certified Organic</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
                        {/* Repository Links */}
                        <div className="space-y-8">
                            <h3 className="text-maroon font-black uppercase tracking-[0.4em] text-[10px] italic">The Repository</h3>
                            <ul className="space-y-5">
                                {['Shop All', 'New Drops', 'The Archive', 'Select Member'].map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="group text-[11px] font-black uppercase tracking-widest text-slate/60 hover:text-slate flex items-center gap-2 transition-all">
                                            {item} <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Logistics Links */}
                        <div className="space-y-8">
                            <h3 className="text-maroon font-black uppercase tracking-[0.4em] text-[10px] italic">Logistics</h3>
                            <ul className="space-y-5">
                                {['Track Curation', 'Vault Info', 'Returns Protocol', 'FAQ Database'].map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="group text-[11px] font-black uppercase tracking-widest text-slate/60 hover:text-slate flex items-center gap-2 transition-all">
                                            {item} <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsroom/Newsletter Curation */}
                        <div className="space-y-8">
                            <h3 className="text-maroon font-black uppercase tracking-[0.4em] text-[10px] italic">Stay Authenticated</h3>
                            <p className="text-[10px] text-slate/40 uppercase font-black tracking-widest leading-loose">
                                Join the archival list for early access to limited selection drops.
                            </p>
                            <div className="relative group">
                                <input
                                    type="email"
                                    placeholder="DESIGNATION@DOMAIN.COM"
                                    className="w-full h-16 bg-slate/5 border-none rounded-2xl px-6 text-[10px] font-black uppercase tracking-widest focus:ring-1 focus:ring-maroon focus:bg-white transition-all outline-none"
                                />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate text-cream rounded-xl flex items-center justify-center hover:bg-maroon transition-all shadow-xl">
                                    <ArrowUpRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Secondary Interaction Band */}
                <div className="pt-16 border-t border-slate/5 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex flex-wrap justify-center gap-10">
                        {/* Social Interactive Curation */}
                        {[
                            { name: 'Instagram', icon: Instagram },
                            { name: 'X-Archive', icon: Twitter },
                            { name: 'Youtube', icon: Youtube }
                        ].map((social) => (
                            <Link key={social.name} href="#" className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate/30 hover:text-maroon transition-all">
                                <social.icon size={16} className="group-hover:scale-125 transition-transform" />
                                <span>{social.name}</span>
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate/20">
                        <span className="flex items-center gap-2 italic"><Globe size={12} /> Global Shipping Active</span>
                        <span className="flex items-center gap-2 uppercase tracking-[0.5em] font-black ml-4">V3.5.0-Archival</span>
                    </div>
                </div>

                {/* Final Legal Disclaimer */}
                <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                    <p className="text-[9px] font-black uppercase tracking-[0.4em]">
                        © {new Date().getFullYear()} UNIQUE T. SECURED REPOSITORY. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-8 text-[9px] font-black uppercase tracking-[0.4em]">
                        <Link href="/privacy" className="hover:text-maroon transition-colors">Digital Privacy</Link>
                        <Link href="/terms" className="hover:text-maroon transition-colors">Service Protocols</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
