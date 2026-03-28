"use client";
import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface OTPInputProps {
    length?: number;
    onComplete: (code: string) => void;
    className?: string;
}

export default function OTPInput({ length = 6, onComplete, className }: OTPInputProps) {
    const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Allow only last character
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Trigger complete
        const combinedOtp = newOtp.join("");
        if (combinedOtp.length === length) {
            onComplete(combinedOtp);
        }

        // Move to next input if value is entered
        if (value && index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            // Move to previous if backspace pressed and current is empty
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const data = e.clipboardData.getData("text").slice(0, length).split("");
        if (data.length === length) {
            setOtp(data);
            onComplete(data.join(""));
            inputRefs.current[length - 1]?.focus();
        }
    };

    return (
        <div className={cn("flex gap-2 justify-center", className)}>
            {otp.map((value, index) => (
                <input
                    key={index}
                    ref={(ref) => { inputRefs.current[index] = ref; }}
                    type="text"
                    value={value}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-10 h-12 md:w-12 md:h-14 border-2 border-slate/10 bg-white/50 rounded-xl text-center text-xl font-black text-maroon focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all shadow-sm"
                    maxLength={1}
                />
            ))}
        </div>
    );
}
