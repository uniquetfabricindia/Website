"use client";
import React, { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface CaptchaProps {
    onVerify: (isValid: boolean) => void;
    className?: string;
}

export default function Captcha({ onVerify, className }: CaptchaProps) {
    const [isChecked, setIsChecked] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);

    const handleVerify = () => {
        if (isChecked) return;
        setIsVerifying(true);
        // Simulate network delay
        setTimeout(() => {
            setIsVerifying(false);
            setIsChecked(true);
            onVerify(true);
        }, 1000);
    };

    return (
        <div className={cn("p-4 bg-white/40 border border-slate/10 rounded-2xl flex items-center justify-between shadow-sm max-w-[280px]", className)}>
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={handleVerify}
                    className={cn(
                        "w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all duration-300",
                        isChecked
                            ? "bg-green-500 border-green-500 text-white"
                            : "bg-white border-slate/20 hover:border-slate/40"
                    )}
                    disabled={isChecked}
                >
                    {isVerifying ? (
                        <div className="w-4 h-4 border-2 border-slate/20 border-t-maroon rounded-full animate-spin" />
                    ) : isChecked ? (
                        <Check size={18} strokeWidth={4} />
                    ) : null}
                </button>
                <span className="text-xs font-bold text-slate/60 uppercase tracking-widest">I am human</span>
            </div>
            <div className="flex flex-col items-center opacity-50">
                <ShieldCheck size={24} className="text-slate/40 mb-1" />
                <span className="text-[6px] font-black uppercase text-slate/30 leading-none">reCAPTCHA</span>
                <span className="text-[6px] font-bold uppercase text-slate/20 leading-none mt-0.5">Privacy - Terms</span>
            </div>
        </div>
    );
}
