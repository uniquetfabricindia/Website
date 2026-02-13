"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// --- Types ---
interface ThreadProps {
    color?: string;
    width?: string;
    delay?: number;
    duration?: number;
    top?: string;
    left?: string;
    orientation?: "horizontal" | "vertical";
    direction?: 1 | -1;
}

// --- Components ---

const FastThread = ({
    color = "bg-maroon",
    width = "1px",
    delay = 0,
    duration = 2,
    top = "0%",
    left = "0%",
    orientation = "horizontal",
    direction = 1
}: ThreadProps) => {
    const isHorizontal = orientation === "horizontal";

    return (
        <motion.div
            initial={{
                x: isHorizontal ? (direction === 1 ? "-100%" : "100%") : "0%",
                y: isHorizontal ? "0%" : (direction === 1 ? "-100%" : "100%"),
                opacity: 0
            }}
            animate={{
                x: isHorizontal ? (direction === 1 ? "100%" : "-100%") : "0%",
                y: isHorizontal ? "0%" : (direction === 1 ? "100%" : "-100%"),
                opacity: [0, 0.8, 0.8, 0], // Flashy opacity
            }}
            transition={{
                duration,
                repeat: Infinity,
                delay,
                ease: "easeInOut", // Snappy movement
                repeatDelay: Math.random() * 2 // Random pause between dashes
            }}
            style={{
                position: "fixed",
                top: isHorizontal ? top : 0,
                left: isHorizontal ? 0 : left,
                width: isHorizontal ? "100%" : width,
                height: isHorizontal ? width : "100%",
                zIndex: 0,
                pointerEvents: "none",
                willChange: "transform" // Performance optimization
            }}
            className={color}
        >
            {/* Glowing Head of the Thread */}
            <div
                className={`absolute ${isHorizontal ? 'top-0 h-full w-20' : 'left-0 w-full h-20'} bg-gradient-to-${isHorizontal ? (direction === 1 ? 'r' : 'l') : (direction === 1 ? 'b' : 't')} from-transparent to-white/60 blur-[1px]`}
                style={{
                    [isHorizontal ? (direction === 1 ? 'right' : 'left') : (direction === 1 ? 'bottom' : 'top')]: 0
                }}
            />
        </motion.div>
    );
};

const StitchFocus = ({ top, left, delay }: { top: string, left: string, delay: number }) => (
    <motion.div
        className="fixed z-0 pointer-events-none"
        style={{ top, left }}
        initial={{ scale: 0, opacity: 0, rotate: 0 }}
        animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            rotate: [0, 90, 180]
        }}
        transition={{
            duration: 1.5,
            delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 5 + 2
        }}
    >
        {/* Cross Stitch + */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-[1px] bg-gold/60" />
            <div className="h-4 w-[1px] bg-gold/60" />
        </div>
        {/* Glow Ring */}
        <div className="absolute inset-0 w-full h-full rounded-full bg-maroon/20 blur-md scale-150" />
    </motion.div>
);

export default function ThreadLines() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>

            {/* --- Horizontal Fast Weavers (Sewing Machine Effect) --- */}
            {/* Top Region */}
            <FastThread top="12%" delay={0} duration={4} color="bg-maroon/20" />
            <FastThread top="18%" delay={2} duration={3} color="bg-gold/20" direction={-1} />

            {/* Mid Region */}
            <FastThread top="45%" delay={5} duration={5} color="bg-maroon/10" width="2px" />
            <FastThread top="52%" delay={1} duration={2.5} color="bg-soft-red/30" direction={-1} />

            {/* Bottom Region */}
            <FastThread top="85%" delay={3} duration={6} color="bg-gold/10" />
            <FastThread top="92%" delay={0.5} duration={3} color="bg-maroon/20" direction={-1} />

            {/* --- Vertical Structural Threads (Loom Effect) --- */}
            <FastThread orientation="vertical" left="10%" delay={4} duration={8} color="bg-grey/10" />
            <FastThread orientation="vertical" left="25%" delay={1} duration={5} color="bg-maroon/15" />
            <FastThread orientation="vertical" left="50%" delay={6} duration={10} color="bg-gold/10" width="1px" />
            <FastThread orientation="vertical" left="75%" delay={2} duration={6} color="bg-maroon/15" />
            <FastThread orientation="vertical" left="90%" delay={5} duration={7} color="bg-grey/10" />

            {/* --- Dynamic "Stitch" Focus Points (Simulating Knots) --- */}
            <StitchFocus top="18%" left="25%" delay={2} />
            <StitchFocus top="52%" left="75%" delay={4} />
            <StitchFocus top="85%" left="10%" delay={6} />
            <StitchFocus top="45%" left="50%" delay={1} />

            {/* --- Ambient Weave Texture (Subtle Background Grid) --- */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(#f4b400 1px, transparent 1px), linear-gradient(90deg, #f4b400 1px, transparent 1px)`,
                    backgroundSize: '100px 100px'
                }}
            />
        </div>
    );
}
