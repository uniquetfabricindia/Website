"use client";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailSkeleton() {
    return (
        <div className="min-h-screen bg-white text-slate pt-32 pb-20">
            <div className="container mx-auto px-4 lg:px-6">
                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Left: Image Grid Skeleton */}
                    <div className="w-full lg:w-[60%] flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="w-full aspect-[3/4] bg-slate/10 bg-cream/20" />
                            ))}
                        </div>
                    </div>

                    {/* Right: Details Skeleton */}
                    <div className="w-full lg:w-[40%] space-y-8">
                        {/* Header */}
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-3/4 bg-slate/10" />
                            <Skeleton className="h-6 w-1/2 bg-slate/10" />
                            <div className="flex gap-4 pt-2">
                                <Skeleton className="h-8 w-24 bg-slate/10" />
                                <Skeleton className="h-8 w-20 bg-slate/10" />
                            </div>
                        </div>

                        {/* Color Selection */}
                        <div className="space-y-3 pt-6">
                            <Skeleton className="h-4 w-32 bg-slate/10" />
                            <div className="flex gap-4">
                                {[1, 2, 3].map((i) => (
                                    <Skeleton key={i} className="w-10 h-10 rounded-full bg-slate/10" />
                                ))}
                            </div>
                        </div>

                        {/* Size Selection */}
                        <div className="space-y-3 pt-4">
                            <div className="flex justify-between">
                                <Skeleton className="h-4 w-32 bg-slate/10" />
                                <Skeleton className="h-4 w-20 bg-slate/10" />
                            </div>
                            <div className="flex gap-4">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Skeleton key={i} className="w-12 h-12 rounded-full bg-slate/10" />
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-6">
                            <Skeleton className="flex-1 h-14 rounded-md bg-slate/10" />
                            <Skeleton className="flex-1 h-14 rounded-md bg-slate/10" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
