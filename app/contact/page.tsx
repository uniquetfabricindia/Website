"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Facebook } from "lucide-react";
import { BackButton } from "@/components/global/BackButton";

export default function ContactPage() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 1500));
        setLoading(false);
        toast.success("Message sent! We'll get back to you shortly.", {
            style: { background: '#fcfbf9', color: '#800000', border: '1px solid #800000' }
        });
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="bg-cream min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <BackButton className="mb-12" />
                <div className="text-center mb-20">
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Get In Touch</span>
                    <h1 className="text-5xl md:text-8xl font-heading font-black text-slate uppercase">Contact <span className="font-brand text-maroon text-6xl md:text-9xl normal-case">Unique t</span></h1>
                    <p className="text-slate/60 mt-8 font-body text-xl max-w-2xl mx-auto italic">
                        Questions about your order or just want to tell us how much you love your new drop? We're here for it.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-black/5 animate-slide-up">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="uppercase tracking-widest text-[10px] font-bold text-slate/40">Full Name</Label>
                                    <Input required placeholder="Alexander McQueen" className="h-14 rounded-2xl border-slate/10 bg-cream/20 focus:ring-maroon" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="uppercase tracking-widest text-[10px] font-bold text-slate/40">Email Address</Label>
                                    <Input required type="email" placeholder="alex@uniquet.shop" className="h-14 rounded-2xl border-slate/10 bg-cream/20 focus:ring-maroon" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <Label className="uppercase tracking-widest text-[10px] font-bold text-slate/40">Subject</Label>
                                <Input required placeholder="Regarding Order #12345" className="h-14 rounded-2xl border-slate/10 bg-cream/20 focus:ring-maroon" />
                            </div>
                            <div className="space-y-3">
                                <Label className="uppercase tracking-widest text-[10px] font-bold text-slate/40">Message</Label>
                                <Textarea required placeholder="How can we help you today?" className="min-h-[150px] rounded-2xl border-slate/10 bg-cream/20 focus:ring-maroon resize-none" />
                            </div>
                            <Button disabled={loading} size="lg" className="w-full h-16 bg-maroon text-cream hover:bg-slate rounded-full font-bold uppercase tracking-[0.2em] shadow-xl transition-all">
                                {loading ? "Sending..." : <><Send className="mr-3 w-5 h-5" /> Send Message</>}
                            </Button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-12 py-6">
                        <div className="space-y-10">
                            <div className="flex gap-6 items-start">
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-maroon flex-shrink-0">
                                    <Mail />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-slate uppercase tracking-widest mb-2 italic">Write to us</h3>
                                    <p className="text-slate/60 text-lg">support@uniquet.shop</p>
                                    <p className="text-slate/60 text-lg">concierge@uniquet.shop</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-maroon flex-shrink-0">
                                    <Phone />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-slate uppercase tracking-widest mb-2 italic">Speak to us</h3>
                                    <p className="text-slate/60 text-lg">+91 98765 43210</p>
                                    <p className="text-slate/30 text-sm font-bold uppercase tracking-tighter mt-1">Mon - Fri, 10am - 6pm IST</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-maroon flex-shrink-0">
                                    <MapPin />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-slate uppercase tracking-widest mb-2 italic">Visit our atelier</h3>
                                    <p className="text-slate/60 text-lg">404 Fashion Boulevard, <br />Mumbai, Maharashtra 400013</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-12 border-t border-slate/10">
                            <h3 className="font-heading font-bold text-sm text-gold uppercase tracking-[0.3em] mb-6">Follow the movement</h3>
                            <div className="flex gap-4">
                                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                    <a key={i} href="#" className="w-12 h-12 bg-slate text-cream rounded-full flex items-center justify-center hover:bg-maroon transition-all shadow-md">
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
