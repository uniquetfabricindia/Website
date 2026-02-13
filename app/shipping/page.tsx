"use client";
import React from "react";
import { Truck, Globe, Clock, ShieldCheck } from "lucide-react";
import { BackButton } from "@/components/global/BackButton";

export default function ShippingPage() {
    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-4xl">
                <BackButton className="mb-12" />
                <div className="text-center mb-20">
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Logistics</span>
                    <h1 className="text-5xl md:text-8xl font-heading font-black text-slate uppercase">Shipping <span className="italic font-medium text-maroon">Information</span></h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-maroon/5 text-maroon rounded-2xl flex items-center justify-center mb-6">
                            <Clock size={32} />
                        </div>
                        <h3 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-3">Processing</h3>
                        <p className="text-slate/60 text-sm font-body">Orders are processed within 24-48 hours of placement.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-gold/5 text-gold rounded-2xl flex items-center justify-center mb-6">
                            <Truck size={32} />
                        </div>
                        <h3 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-3">Domestic</h3>
                        <p className="text-slate/60 text-sm font-body">Express delivery within India: 3-5 business days.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-slate/5 text-slate rounded-2xl flex items-center justify-center mb-6">
                            <Globe size={32} />
                        </div>
                        <h3 className="font-heading font-bold text-lg text-slate uppercase tracking-widest mb-3">Global</h3>
                        <p className="text-slate/60 text-sm font-body">International shipping: 7-12 business days worldwide.</p>
                    </div>
                </div>

                <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl border border-black/5 space-y-12">
                    <section className="space-y-6">
                        <h2 className="text-3xl font-heading font-black text-slate uppercase tracking-tight">Delivery <span className="text-maroon italic">Rates</span></h2>
                        <div className="space-y-6 font-body text-slate/70">
                            <div className="flex justify-between items-center py-4 border-b border-slate/5">
                                <span className="font-bold text-slate uppercase tracking-widest text-sm">Domestic (India)</span>
                                <span className="font-bold text-maroon">FREE ON ALL ORDERS</span>
                            </div>
                            <div className="flex justify-between items-center py-4 border-b border-slate/5">
                                <span className="font-bold text-slate uppercase tracking-widest text-sm">Express Domestic</span>
                                <span className="font-bold text-slate">₹150</span>
                            </div>
                            <div className="flex justify-between items-center py-4 border-b border-slate/5">
                                <span className="font-bold text-slate uppercase tracking-widest text-sm">International (Standard)</span>
                                <span className="font-bold text-slate">₹1,999 (~$25)</span>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-6 pt-10 border-t border-slate/5">
                        <h2 className="text-3xl font-heading font-black text-slate uppercase tracking-tight">Customs <span className="text-maroon italic">& Duties</span></h2>
                        <p className="text-slate/60 font-body leading-relaxed">
                            For international orders, please note that any customs duties or taxes levied by the destination country are the responsibility of the customer. Unique T. does not have control over these charges.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
