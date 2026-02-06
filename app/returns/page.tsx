"use client";
import React from "react";
import { RefreshCcw, ShieldCheck, Truck, Clock } from "lucide-react";

export default function ReturnsPage() {
    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-20">
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Our Promise</span>
                    <h1 className="text-5xl md:text-8xl font-heading font-black text-slate uppercase">Returns & <span className="italic font-medium text-maroon">Exchanges</span></h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    <div className="bg-white p-10 rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-maroon/5 text-maroon rounded-3xl flex items-center justify-center mb-8">
                            <Clock size={40} />
                        </div>
                        <h3 className="font-heading font-black text-2xl text-slate uppercase tracking-widest mb-4 italic">7 Day Window</h3>
                        <p className="text-slate/60 font-body leading-relaxed">Items must be returned within 7 days of delivery for a full refund or exchange.</p>
                    </div>
                    <div className="bg-white p-10 rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-gold/5 text-gold rounded-3xl flex items-center justify-center mb-8">
                            <ShieldCheck size={40} />
                        </div>
                        <h3 className="font-heading font-black text-2xl text-slate uppercase tracking-widest mb-4 italic">Quality Check</h3>
                        <p className="text-slate/60 font-body leading-relaxed">Products must be unworn, unwashed, and in their original packaging with tags intact.</p>
                    </div>
                </div>

                <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl border border-black/5 space-y-12">
                    <section className="space-y-6">
                        <h2 className="text-3xl font-heading font-black text-slate uppercase tracking-tight">The <span className="text-maroon italic">Process</span></h2>
                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <span className="text-4xl font-heading font-black text-maroon opacity-20">01</span>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-2">Initiate</h4>
                                    <p className="text-slate/60 font-body">Email us at returns@uniquet.shop with your Order ID and reason for return.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <span className="text-4xl font-heading font-black text-maroon opacity-20">02</span>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-2">Inspection</h4>
                                    <p className="text-slate/60 font-body">Once received, our team will inspect the item(s) to ensure they meet our criteria.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <span className="text-4xl font-heading font-black text-maroon opacity-20">03</span>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-2">Resolution</h4>
                                    <p className="text-slate/60 font-body">Refunds will be processed within 5-7 business days to your original payment method.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
