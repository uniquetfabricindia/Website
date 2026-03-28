"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductCardSkeleton() {
    return (
        <div className="flex flex-col h-full gap-4 group">
            {/* Image Area with 3/4 aspect ratio - Premium Glass Container */}
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate/5 border border-white/20">
                <Skeleton className="absolute inset-0 w-full h-full bg-slate/10 animate-shimmer" />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 skew-x-12 translate-x-[-150%] group-hover:animate-shimmer-fast" />
            </div>

            {/* Info Area */}
            <div className="space-y-4 pt-4 text-center flex flex-col items-center">
                <Skeleton className="h-2 w-16 bg-slate/10 rounded-full" /> {/* Category Tag */}
                <Skeleton className="h-5 w-3/4 bg-slate/10 rounded-md" /> {/* Title */}

                <div className="flex items-center gap-4 pt-1">
                    <Skeleton className="h-4 w-12 bg-slate/10 rounded-sm" /> {/* Price */}
                    <Skeleton className="h-3 w-8 bg-slate/5 rounded-sm" /> {/* Old Price */}
                </div>
            </div>
        </div>
    );
}
