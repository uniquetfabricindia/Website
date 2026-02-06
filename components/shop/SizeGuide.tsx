"use client";
import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export default function SizeGuide() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <button className="text-xs underline text-slate/50 hover:text-maroon transition-colors">
                    Size Guide
                </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-cream border-black/5">
                <DialogHeader>
                    <DialogTitle className="font-heading text-2xl uppercase tracking-widest text-slate">Size Guide</DialogTitle>
                </DialogHeader>
                <div className="mt-6">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate/10">
                                <th className="py-4 font-bold uppercase tracking-wider">Size</th>
                                <th className="py-4 font-bold uppercase tracking-wider">Chest (in)</th>
                                <th className="py-4 font-bold uppercase tracking-wider">Length (in)</th>
                                <th className="py-4 font-bold uppercase tracking-wider">Sleeve (in)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate/5">
                            <tr>
                                <td className="py-4 font-medium uppercase">Small</td>
                                <td className="py-4">38 - 40</td>
                                <td className="py-4">27.5</td>
                                <td className="py-4">8.5</td>
                            </tr>
                            <tr>
                                <td className="py-4 font-medium uppercase">Medium</td>
                                <td className="py-4">40 - 42</td>
                                <td className="py-4">28.5</td>
                                <td className="py-4">9.0</td>
                            </tr>
                            <tr>
                                <td className="py-4 font-medium uppercase">Large</td>
                                <td className="py-4">42 - 44</td>
                                <td className="py-4">29.5</td>
                                <td className="py-4">9.5</td>
                            </tr>
                            <tr>
                                <td className="py-4 font-medium uppercase">Extra Large</td>
                                <td className="py-4">44 - 46</td>
                                <td className="py-4">30.5</td>
                                <td className="py-4">10.0</td>
                            </tr>
                        </tbody>
                    </table>
                    <p className="mt-8 text-xs text-slate/50 italic leading-relaxed">
                        * All measurements are in inches and are approximate. Premium heavy-weight cotton may have a slight shrinkage (2-3%) after the first wash. We recommend cold wash and line dry for best results.
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
