"use client";
import React from "react";
import { Order } from "@/store/useOrderStore";
import { ShieldCheck, Zap } from "lucide-react";

interface ArchivalInvoiceProps {
    order: Order;
}

export default function ArchivalInvoice({ order }: ArchivalInvoiceProps) {
    if (!order) return null;

    return (
        <div className="print-only w-full p-20 bg-white text-slate font-body text-left">
            <div className="flex justify-between items-start mb-20 border-b-4 border-slate pb-10">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-widest text-maroon mb-2 italic">Unique T. <span className="not-italic text-slate">Archival</span></h1>
                    <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate/40">Secure Curation Repository</p>
                </div>
                <div className="text-right">
                    <p className="text-xl font-black uppercase tracking-tighter">Archival Invoice</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate/40">Transaction ID: #{order.id}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-20 mb-20">
                <div className="space-y-6">
                    <div>
                        <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-2 block">Curation For</span>
                        <p className="text-lg font-black uppercase tracking-tight">{order.address.name}</p>
                        <p className="text-[10px] font-bold uppercase text-slate/60 leading-relaxed max-w-xs italic">
                            {order.address.street}<br />
                            {order.address.city}, {order.address.state}, {order.address.zip}<br />
                            {order.address.country}
                        </p>
                    </div>
                    <div>
                        <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-2 block">Communication</span>
                        <p className="text-[10px] font-bold text-slate/60">{order.address.phone}</p>
                    </div>
                </div>
                <div className="space-y-6 text-right">
                    <div>
                        <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-2 block">Authentication Date</span>
                        <p className="text-[10px] font-black uppercase tracking-widest">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div>
                        <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] mb-2 block">Payment Protocol</span>
                        <p className="text-[10px] font-black uppercase tracking-widest">{order.paymentMethod} - {order.paymentStatus}</p>
                    </div>
                </div>
            </div>

            <table className="w-full mb-20">
                <thead>
                    <tr className="border-b-2 border-slate text-left">
                        <th className="py-4 text-[10px] uppercase tracking-widest font-black">Piece Designation</th>
                        <th className="py-4 text-[10px] uppercase tracking-widest font-black px-4">Scale</th>
                        <th className="py-4 text-[10px] uppercase tracking-widest font-black text-center">Qty</th>
                        <th className="py-4 text-[10px] uppercase tracking-widest font-black text-right">Valuation</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate/10">
                    {order.items.map((item, idx) => (
                        <tr key={idx}>
                            <td className="py-6">
                                <p className="font-black text-xs uppercase tracking-tight">{item.name}</p>
                                <p className="text-[9px] font-bold text-slate/40 uppercase tracking-widest">Article ID: {item.id}</p>
                            </td>
                            <td className="py-6 px-4">
                                <span className="text-[9px] font-black uppercase tracking-widest border border-slate/20 px-3 py-1 rounded-full">{item.selectedSize}</span>
                            </td>
                            <td className="py-6 text-center text-xs font-black">{item.quantity}</td>
                            <td className="py-6 text-right text-xs font-black">₹{(item.price * item.quantity).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-end pt-10 border-t-2 border-slate">
                <div className="w-80 space-y-4">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate/40">
                        <span>Net Curation Value</span>
                        <span>₹{order.items.reduce((acc, i) => acc + (i.price * i.quantity), 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate/40 border-b border-slate/5 pb-4">
                        <span>Logistics / Delivery</span>
                        <span>₹{order.total < 1000 ? '100' : '0'}</span>
                    </div>
                    <div className="flex justify-between items-end pt-4">
                        <div className="text-left">
                            <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] block mb-1">Total Valuation</span>
                            <span className="text-3xl font-black text-slate tracking-tighter leading-none">₹{order.total.toLocaleString()}</span>
                        </div>
                        <ShieldCheck size={24} className="text-maroon" />
                    </div>
                </div>
            </div>

            <div className="mt-40 pt-20 border-t border-slate/5 text-center">
                <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate/20 leading-loose">
                    This document serves as primary authentication for archival selection #{order.id}.<br />
                    Secured via Unique T. Archival Logistics Protocol V3.0<br />
                    Signature of Curator not required for digital authentication.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Zap size={12} className="text-maroon" />
                    <Zap size={12} className="text-maroon" />
                    <Zap size={12} className="text-maroon" />
                </div>
            </div>
        </div>
    );
}
