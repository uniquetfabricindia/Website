"use client";
import React, { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Toaster } from "@/components/ui/sonner";

export function ClientProviders({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-in-out',
        });
    }, []);

    return (
        <>
            <Toaster position="top-center" richColors />
            {children}
        </>
    );
}
