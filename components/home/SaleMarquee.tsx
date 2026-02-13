"use client";

import { motion } from "framer-motion";

const MARQUEE_TEXT = [
    "SALE LIVE",
    "•",
    "LIMITED EDITION",
    "•",
    "UP TO 50% OFF",
    "•",
    "THE ARCHIVE IS OPEN",
    "•",
    "COMPLIMENTARY SHIPPING",
    "•",
    "UNIQUE T SIGNATURE",
    "•"
];

export default function SaleMarquee() {
    return (
        <div className="relative py-6 bg-[#1C1C1C] border-y border-white/5 overflow-hidden flex whitespace-nowrap">
            <motion.div
                initial={{ x: 0 }}
                animate={{ x: "-50%" }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex items-center gap-12 shrink-0"
            >
                {/* Double the array to ensure seamless loop */}
                {[...Array(4)].map((_, groupIdx) => (
                    <div key={groupIdx} className="flex items-center gap-12 px-6">
                        {MARQUEE_TEXT.map((text, idx) => (
                            <span
                                key={`${groupIdx}-${idx}`}
                                className={`text-2xl md:text-4xl font-black uppercase tracking-[0.2em] ${text === "•" ? "text-white/20" : "text-[#B22222]"
                                    }`}
                            >
                                {text}
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
