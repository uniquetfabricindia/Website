"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileSkeleton() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Sidebar Skeleton */}
            <div className="lg:col-span-4 lg:sticky lg:top-40 h-fit space-y-12">
                <Skeleton className="h-96 w-full rounded-[3rem]" />
                <Skeleton className="h-64 w-full rounded-[2rem]" />
            </div>

            {/* Content Skeleton */}
            <div className="lg:col-span-8 space-y-12">
                {/* Tab Navigation Skeleton */}
                <div className="flex gap-4 p-2 bg-slate/5 rounded-full w-fit">
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-12 w-32 rounded-full" />
                    ))}
                </div>

                {/* Card Grid Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton key={i} className="h-64 w-full rounded-3xl" />
                    ))}
                </div>
            </div>
        </div>
    );
}
