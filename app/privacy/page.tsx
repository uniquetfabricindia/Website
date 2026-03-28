"use client";
import React from "react";
import { BackButton } from "@/components/global/BackButton";

export default function PrivacyPage() {
    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-3xl">
                <BackButton className="mb-12" />
                <h1 className="text-4xl md:text-6xl font-heading font-black text-slate uppercase mb-12">Privacy <span className="italic font-medium text-maroon">Policy</span></h1>
                <div className="prose prose-slate prose-lg font-body text-slate/70 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">1. Introduction</h2>
                        <p>Welcome to Unique T. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">2. Data Collection</h2>
                        <p>We collect information you provide directly to us when you create an account, place an order, or communicate with us. This includes your name, email, shipping address, and payment information.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-slate uppercase tracking-widest mt-12 mb-6 italic">3. Usage of Data</h2>
                        <p>We use your data to process orders, provide customer support, and send you updates about our latest drops (only if you've opted in).</p>
                    </section>
                </div>
            </div>
        </div>
    );
}
