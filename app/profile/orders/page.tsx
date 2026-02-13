"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { useOrderStore } from "@/store/useOrderStore";
import { Button } from "@/components/ui/button";
import {
    Box, ArrowLeft, Clock, Download,
    Activity, ChevronRight
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArchivalInvoice from "@/components/shop/ArchivalInvoice";
import OrderTrackingTimeline from "@/components/shop/OrderTrackingTimeline";
import { Order } from "@/store/useOrderStore";

export default function OrderHistoryPage() {
    const { user } = useAuthStore();
    const { orders } = useOrderStore();
    const router = useRouter();
    const [selectedOrderForPrint, setSelectedOrderForPrint] = useState<Order | null>(null);

    const handlePrintInvoice = (order: Order) => {
        setSelectedOrderForPrint(order);
    };

    if (!user) {
        router.push('/');
        return null;
    }

    return (
        <div className="relative min-h-screen bg-cream/10 pt-48 pb-32 overflow-hidden">
            {/* Atmospheric Background Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-[15vw] font-heading font-black text-slate/[0.02] leading-none whitespace-nowrap uppercase tracking-tighter translate-y-20 rotate-[-5deg]">
                    CURATION LEDGER
                </span>
            </div>

            <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
                <div className="flex flex-col gap-12">
                    <div className="flex items-center justify-between">
                        <Button
                            onClick={() => router.push('/profile')}
                            variant="ghost"
                            className="group h-16 px-8 rounded-full border border-slate/5 text-slate/40 hover:bg-slate hover:text-white transition-all duration-500 font-black uppercase text-[10px] tracking-widest gap-4"
                        >
                            <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                            Return to Identity
                        </Button>
                        <div className="text-right">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-2 block">Holistic Records</span>
                            <h2 className="text-6xl font-body font-light uppercase text-slate tracking-tight italic">
                                Full <span className="text-maroon not-italic font-bold">Archival History</span>
                            </h2>
                        </div>
                    </div>

                    <div className="bg-white/60 backdrop-blur-3xl rounded-[4.5rem] border border-white/40 shadow-2xl p-10 md:p-20 min-h-[700px] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                            <Activity size={400} className="text-slate" />
                        </div>

                        {orders.length === 0 ? (
                            <div className="py-48 text-center border-4 border-dashed border-slate/5 rounded-[4rem] bg-slate/[0.01]">
                                <Box size={100} strokeWidth={1} className="mx-auto text-slate/10 mb-8 animate-pulse" />
                                <p className="text-slate/30 font-black uppercase tracking-[0.5em] text-[12px]">No archival records found in this session</p>
                                <Button onClick={() => router.push('/')} className="mt-16 bg-slate text-cream rounded-full px-20 h-24 uppercase font-black text-[12px] tracking-[0.4em] shadow-2xl hover:bg-maroon transition-all duration-700">Begin Selection</Button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-16">
                                {orders.map((order) => (
                                    <div key={order.id} className="group relative p-12 md:p-16 rounded-[4.5rem] border border-white bg-white/40 shadow-xl hover:shadow-[0_60px_120px_-30px_rgba(128,0,0,0.15)] transition-all duration-1000 overflow-hidden">
                                        <div className="absolute top-0 right-0 w-48 h-48 bg-maroon/[0.03] rounded-bl-[15rem] -mr-16 -mt-16 group-hover:bg-maroon/5 transition-colors duration-1000" />

                                        <div className="relative z-10 space-y-16">
                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-8">
                                                        <span className="text-5xl font-black text-slate uppercase tracking-tighter italic">#{order.id}</span>
                                                        <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-slate/5 border border-slate/10 shadow-sm">
                                                            <div className={cn("w-2.5 h-2.5 rounded-full animate-pulse",
                                                                order.status === 'Delivered' ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" : "bg-maroon shadow-[0_0_10px_rgba(128,0,0,0.5)]"
                                                            )} />
                                                            <span className="text-maroon font-black text-[10px] uppercase tracking-[0.3em]">{order.status}</span>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm font-bold text-slate/30 uppercase tracking-[0.4em] flex items-center gap-3">
                                                        <Clock size={16} /> {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                    </p>
                                                </div>
                                                <div className="md:text-right bg-slate rounded-[2.5rem] p-8 px-12 border-4 border-white shadow-2xl transform transition-transform duration-700 group-hover:scale-105">
                                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-cream/40 mb-2">Total Valuation</p>
                                                    <p className="text-5xl font-black text-cream tracking-tighter italic">₹{order.total.toLocaleString()}</p>
                                                </div>
                                            </div>

                                            {/* Detailed Item List */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                                {order.items.map((item, i) => (
                                                    <div key={i} className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-white border border-slate/5 shadow-sm hover:border-maroon/20 hover:shadow-lg transition-all duration-500 overflow-hidden relative">
                                                        <div className="absolute top-0 right-0 p-4 opacity-[0.02]">
                                                            <Box size={40} />
                                                        </div>
                                                        <div className="relative w-20 h-24 rounded-2xl overflow-hidden shadow-xl border border-slate/5">
                                                            <Image src={item.image || "/placeholder.jpg"} alt={item.name} fill className="object-cover" />
                                                        </div>
                                                        <div className="flex flex-col gap-1">
                                                            <span className="text-[11px] font-black uppercase text-slate tracking-tight leading-none mb-1">{item.name}</span>
                                                            <span className="text-[9px] font-bold text-slate/40 uppercase tracking-widest">Size: {item.selectedSize}</span>
                                                            <span className="text-[9px] font-bold text-slate/40 uppercase tracking-widest">Qty: {item.quantity}</span>
                                                            <span className="text-[12px] font-black text-maroon/60 mt-2 font-mono italic">₹{item.price.toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Premium Order Tracking Timeline */}
                                            <div className="bg-gradient-to-br from-slate/5 to-transparent p-8 md:p-12 rounded-[4rem] border border-slate/5">
                                                <OrderTrackingTimeline
                                                    currentStatus={order.status}
                                                    statusHistory={order.statusHistory}
                                                    expectedDeliveryDate={order.expectedDeliveryDate}
                                                />
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-8 pt-4">
                                                <Button onClick={() => handlePrintInvoice(order)} variant="outline" className="flex-1 h-24 rounded-[2.5rem] border-slate/10 font-black text-[12px] uppercase tracking-[0.4em] text-slate hover:bg-slate hover:text-white transition-all duration-700 shadow-xl flex items-center justify-center gap-6 group/dl">
                                                    <Download size={20} className="group-hover/dl:translate-y-1 transition-transform" /> Download Archival PDF
                                                </Button>
                                                <Button className="flex-1 h-24 rounded-[2.5rem] bg-slate text-cream font-black text-[12px] uppercase tracking-[0.4em] hover:bg-maroon transition-all duration-1000 shadow-2xl flex items-center justify-center gap-6 group/vp">
                                                    Contact Support <ChevronRight size={20} className="group-hover/vp:translate-x-2 transition-transform" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Print Modal / Invoice component would go here */}
            {selectedOrderForPrint && (
                <ArchivalInvoice
                    order={selectedOrderForPrint}
                    onClose={() => setSelectedOrderForPrint(null)}
                />
            )}
        </div>
    );
}
