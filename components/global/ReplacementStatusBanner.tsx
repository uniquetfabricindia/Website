"use client";
import React from "react";
import { useOrderStore } from "@/store/useOrderStore";
import { Button } from "@/components/ui/button";
import { X, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function ReplacementStatusBanner() {
    const { activeReplacement, cancelReplacement } = useOrderStore();
    const router = useRouter();

    if (!activeReplacement) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-0 left-0 right-0 z-[100] bg-maroon/95 text-white backdrop-blur-md border-t border-white/10 shadow-2xl safe-area-bottom"
            >
                <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 animate-pulse">
                            <RefreshCcw className="text-gold w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1">Exchange Mode Active</p>
                            <p className="text-sm font-medium text-white/90">
                                Replacing <span className="font-bold border-b border-white/30">{activeReplacement.originalItemName}</span> from Order #{activeReplacement.originalOrderId}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <Button
                            onClick={() => router.push('/shop/all')}
                            variant="outline"
                            className="flex-1 md:flex-none border-white/20 text-white hover:bg-white hover:text-maroon text-[10px] uppercase font-bold tracking-widest h-9"
                        >
                            Browse Shop
                        </Button>
                        <Button
                            onClick={cancelReplacement}
                            className="flex-1 md:flex-none bg-black/30 hover:bg-black/50 text-white text-[10px] uppercase font-bold tracking-widest h-9"
                        >
                            <X className="w-3 h-3 mr-2" /> Cancel
                        </Button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
