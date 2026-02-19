"use client";
import React, { useEffect } from "react";
import 'aos/dist/aos.css';
import { Toaster } from "@/components/ui/sonner";
import { HistoryTracker } from "./HistoryTracker";
import ContentProtection from "./ContentProtection";

export function ClientProviders({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const initAOS = async () => {
            const AOS = (await import('aos')).default;
            AOS.init({
                duration: 300,
                once: true,
                easing: 'ease-in-out',
            });
        };
        initAOS();
    }, []);

    return (
        <>
            <Toaster
                position="top-center"
                richColors
                expand={true}
                toastOptions={{
                    duration: 4000,
                    className: "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-6 pr-8 shadow-2xl transition-all backdrop-blur-xl",
                    style: {
                        background: 'linear-gradient(135deg, rgba(128,0,0,0.95) 0%, rgba(100,0,0,0.98) 100%)',
                        color: '#fcfbf9',
                        border: '1.5px solid rgba(212, 175, 55, 0.4)',
                        boxShadow: '0 20px 40px rgba(128,0,0,0.3), 0 0 0 1px rgba(212,175,55,0.1), inset 0 1px 0 rgba(255,255,255,0.1)',
                    },
                    classNames: {
                        toast: "group toast group-[.toaster]:bg-gradient-to-br group-[.toaster]:from-maroon group-[.toaster]:to-maroon/90 group-[.toaster]:border-gold/40 group-[.toaster]:shadow-2xl group-[.toaster]:backdrop-blur-xl",
                        title: "text-gold font-black uppercase tracking-[0.15em] text-sm drop-shadow-md",
                        description: "text-cream/90 text-sm font-medium mt-1.5 leading-relaxed",
                        actionButton: "!bg-gold !text-maroon !font-black !px-4 !py-2 !rounded-lg !shadow-lg hover:!bg-gold/90 !transition-all !uppercase !tracking-wider !text-xs",
                        cancelButton: "!bg-white/10 !text-cream hover:!bg-white/20 !font-semibold !px-4 !py-2 !rounded-lg !backdrop-blur-sm !transition-all",
                        closeButton: "!bg-white/10 !text-cream hover:!bg-white/20 !border-white/20 !transition-all !backdrop-blur-sm",
                        success: "!bg-gradient-to-br !from-green-600 !to-green-700 !border-green-400/40",
                        error: "!bg-gradient-to-br !from-red-600 !to-red-700 !border-red-400/40",
                        warning: "!bg-gradient-to-br !from-amber-600 !to-amber-700 !border-amber-400/40",
                        info: "!bg-gradient-to-br !from-blue-600 !to-blue-700 !border-blue-400/40",
                    }
                }}
            />
            <HistoryTracker />
            <ContentProtection />
            {children}
        </>
    );
}
