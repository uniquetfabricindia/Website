"use client";

import React, { useState, MouseEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";

interface ZoomImageProps {
    src: string;
    alt: string;
    priority?: boolean;
    className?: string;
}

export default function ZoomImage({ src, alt, priority = false, className }: ZoomImageProps) {
    const [zoom, setZoom] = useState(false);
    const [position, setPosition] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setPosition({ x, y });
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <div className={cn("relative w-full h-full overflow-hidden cursor-zoom-in group", className)}>
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105 selection:bg-none"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={priority}
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                    />
                </div>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] h-[90vh] p-0 border-none bg-transparent shadow-none flex items-center justify-center outline-none">
                <DialogTitle className="sr-only">Zoom View</DialogTitle>
                <div className="relative w-full h-full max-w-5xl max-h-[90vh] bg-white rounded-lg overflow-hidden shadow-2xl">
                    {/* Close Button with Premium Effect */}
                    <DialogClose className="absolute top-4 right-4 z-50 p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-maroon hover:text-gold transition-all duration-300 border border-white/20 hover:rotate-90 shadow-lg">
                        <X size={24} />
                        <span className="sr-only">Close</span>
                    </DialogClose>

                    {/* Interactive Zoom Image */}
                    <div
                        className="relative w-full h-full cursor-crosshair overflow-hidden bg-slate-50"
                        onMouseEnter={() => setZoom(true)}
                        onMouseLeave={() => setZoom(false)}
                        onMouseMove={handleMouseMove}
                    >
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            className={cn(
                                "object-contain transition-transform duration-200 ease-out selection:bg-none",
                                zoom ? "scale-[2.5]" : "scale-100"
                            )}
                            style={{
                                transformOrigin: zoom ? `${position.x}% ${position.y}%` : "center center"
                            }}
                            priority
                            quality={100}
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
