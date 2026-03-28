"use client";
import React from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { BackButton } from "@/components/global/BackButton";

const FAQS = [
    {
        q: "What makes Unique T. fabrics special?",
        a: "We use 100% premium heavy-weight cotton (240-300 GSM) that is pre-shrunk and bio-washed for ultimate comfort and durability. Our fabrics are designed to maintain their shape and feel even after multiple washes."
    },
    {
        q: "How should I care for my oversized tee?",
        a: "We recommend washing inside out in cold water with similar colors. Avoid bleaching and tumble drying. Iron on low heat if necessary, but never iron directly over the prints."
    },
    {
        q: "Do you ship internationally?",
        a: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location and will be calculated at checkout."
    },
    {
        q: "What is your return policy?",
        a: "We offer a 7-day hassle-free return policy for all unworn and unwashed items with original tags. Please visit our Returns page for more details."
    },
    {
        q: "How do I know my size?",
        a: "Our fits are intentionally oversized. We provide a detailed size guide on every product page. If you prefer a more standard fit, we recommend sizing down."
    }
];

export default function FAQPage() {
    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-4xl">
                <BackButton className="mb-12" />
                <div className="text-center mb-20">
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Knowledge Base</span>
                    <h1 className="text-5xl md:text-8xl font-heading font-black text-slate uppercase">Common <span className="italic font-medium text-maroon">Inquiries</span></h1>
                </div>

                <div className="bg-white p-6 md:p-12 rounded-[40px] shadow-2xl border border-black/5">
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {FAQS.map((faq, idx) => (
                            <AccordionItem key={idx} value={`item-${idx}`} className="border-b-slate/5 border-b last:border-0 py-4">
                                <AccordionTrigger className="text-left font-heading font-bold text-lg md:text-xl text-slate uppercase tracking-widest hover:text-maroon transition-colors py-4">
                                    {faq.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-slate/60 text-lg font-body leading-relaxed md:pr-20 py-4">
                                    {faq.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>

                <div className="mt-20 text-center">
                    <p className="text-slate/40 font-bold uppercase tracking-widest text-sm mb-6">Still have questions?</p>
                    <a href="/contact" className="inline-block bg-maroon text-cream px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-slate transition-all">
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
}
