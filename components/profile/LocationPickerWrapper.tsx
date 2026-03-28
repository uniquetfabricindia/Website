"use client";

import dynamic from 'next/dynamic';
import { Loader2 } from "lucide-react";

const LocationPicker = dynamic(() => import('./LocationPicker'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[300px] rounded-2xl flex items-center justify-center bg-slate/5 border border-slate/10">
            <div className="flex flex-col items-center gap-2">
                <Loader2 className="animate-spin text-maroon" size={32} />
                <p className="text-[10px] uppercase font-bold text-slate/40 tracking-widest">Loading Map...</p>
            </div>
        </div>
    )
});

export default LocationPicker;
