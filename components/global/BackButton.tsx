"use client";

import { useRouter } from "next/navigation";
import { useNavigationStore } from "@/store/useNavigationStore";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface BackButtonProps {
    className?: string;
}

export function BackButton({ className }: BackButtonProps) {
    const router = useRouter();
    const [previousPage, setPreviousPage] = useState<{ path: string; name: string } | null>(null);
    const getPreviousPage = useNavigationStore(state => state.getPreviousPage);

    useEffect(() => {
        setPreviousPage(getPreviousPage());
    }, [getPreviousPage]);

    if (!previousPage) return null;

    return (
        <Button
            variant="ghost"
            onClick={() => router.push(previousPage.path)}
            className={cn(
                "group flex items-center gap-3 px-0 hover:bg-transparent text-slate/40 hover:text-maroon transition-all duration-500",
                className
            )}
        >
            <div className="w-10 h-10 rounded-full border border-slate/10 flex items-center justify-center group-hover:border-maroon/20 group-hover:bg-maroon/5 transition-all duration-500">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-500" />
            </div>
            <div className="flex flex-col items-start translate-y-[1px]">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1">Go Back To</span>
                <span className="text-[11px] font-bold text-slate group-hover:text-maroon transition-colors uppercase tracking-widest">{previousPage.name}</span>
            </div>
        </Button>
    );
}
