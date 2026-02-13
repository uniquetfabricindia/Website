"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const Line = ({ horizontal = true, index = 0, color = "bg-maroon" }) => {
    const variants = {
        initial: horizontal ? { x: "-100%" } : { y: "-100%" },
        animate: horizontal ? { x: "100%" } : { y: "100%" },
    };

    return (
        <motion.div
            variants={variants}
            initial="initial"
            animate="animate"
            transition={{
                duration: 1.2,
                ease: [0.76, 0, 0.24, 1], // Custom cubic-bezier for smooth ease-in-out
                delay: index * 0.12, // Increased stagger for one-by-one effect
            }}
            className={`fixed z-[9999] pointer-events-none ${color} ${horizontal ? "h-[2px] w-full" : "w-[2px] h-full"
                }`}
            style={{
                top: horizontal ? `${(index + 1) * 11}%` : 0,
                left: horizontal ? 0 : `${(index + 1) * 11}%`,
            }}
        />
    );
};

export default function WeaveTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="relative">
            <AnimatePresence mode="wait">
                <div key={pathname} className="contents">
                    <motion.div
                        className="fixed inset-0 z-[9998] bg-cream pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.4, 0] }}
                        transition={{ duration: 1.5, times: [0, 0.5, 1], ease: "easeInOut" }}
                    />

                    <div className="fixed inset-0 z-[9999] pointer-events-none">
                        {/* Horizontal Weaving Lines - One by One */}
                        {[...Array(8)].map((_, i) => (
                            <Line key={`h-${i}`} horizontal={true} index={i} color={i % 2 === 0 ? "bg-maroon/50" : "bg-gold/50"} />
                        ))}
                        {/* Vertical Weaving Lines - One by One */}
                        {[...Array(8)].map((_, i) => (
                            <Line key={`v-${i}`} horizontal={false} index={i} color={i % 2 === 0 ? "bg-slate/50" : "bg-maroon/30"} />
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    >
                        {children}
                    </motion.div>
                </div>
            </AnimatePresence>
        </div>
    );
}
