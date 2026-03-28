"use client";
import React from "react";
import { BackButton } from "@/components/global/BackButton";

export default function TermsPage() {
    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-3xl">
                <BackButton className="mb-12" />
                <h1 className="text-4xl md:text-6xl font-heading font-black text-slate uppercase mb-12">Terms of <span className="italic font-medium text-maroon">Service</span></h1>
                <div className="prose prose-slate prose-lg font-body text-slate/70 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">1. Agreement to Terms</h2>
                        <p>By accessing or using Unique T., you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">2. Purchases</h2>
                        <p>You agree to provide current, complete, and accurate purchase and account information for all purchases made through our store.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">3. Intellectual Property</h2>
                        <p>All designs, graphics, and logos are the intellectual property of Unique T. and may not be used without explicit permission.</p>
                    </section>
                </div>
            </div>
        </div>
    );
}
