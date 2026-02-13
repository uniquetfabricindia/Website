import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BackButton } from "@/components/global/BackButton";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-6 pt-40 pb-32 max-w-5xl text-center">
            <BackButton className="mb-12 mx-auto justify-center" />
            <span className="text-gold font-black tracking-[0.5em] uppercase text-[10px] mb-8 block font-body">The Story</span>
            <h1 className="text-5xl md:text-8xl font-heading font-black uppercase mb-12 tracking-tighter">
                About <span className="text-maroon italic font-heading">Unique t</span>
            </h1>

            <div className="prose prose-lg mx-auto text-gray-600 mb-12">
                <p className="mb-6">
                    Unique T was born from a simple idea: that street fashion should be accessible, high-quality, and unapologetically bold.
                    We started in a small garage in Mumbai with just one goal - to create the perfect oversized tee.
                </p>
                <p>
                    Today, we are a community of thousands of dreamers, creators, and trendsetters who believe in expressing themselves through what they wear.
                    Our fabrics are sourced from the finest mills, and our designs are inspired by the chaotic beauty of urban life.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-bold text-xl mb-2">Quality First</h3>
                    <p className="text-sm text-gray-500">Premium heavy-weight cotton that lasts.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-bold text-xl mb-2">Made in India</h3>
                    <p className="text-sm text-gray-500">Proudly designed and manufactured locally.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-bold text-xl mb-2">Sustainable</h3>
                    <p className="text-sm text-gray-500">Eco-friendly packaging and ethical production.</p>
                </div>
            </div>

            <Link href="/contact">
                <Button size="lg" variant="outline">Contact Us</Button>
            </Link>
        </div>
    );
}
