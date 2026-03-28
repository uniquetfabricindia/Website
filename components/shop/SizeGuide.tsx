"use client";
import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface SizeGuideProps {
    selectedSize?: string;
    category: string; // Men, Women, Kids
    productName: string; // To determine if upper or lower wear
}

// Size chart data
const SIZE_CHARTS = {
    // Men's Upper Wear (T-shirts, Shirts, Hoodies, Jackets, etc.)
    menUpper: [
        { code: "S", name: "Small", chest: "36 - 38", length: "27", shoulder: "16.5", sleeve: "8.5" },
        { code: "M", name: "Medium", chest: "38 - 40", length: "28", shoulder: "17.5", sleeve: "9.0" },
        { code: "L", name: "Large", chest: "40 - 42", length: "29", shoulder: "18.5", sleeve: "9.5" },
        { code: "XL", name: "Extra Large", chest: "42 - 44", length: "30", shoulder: "19.5", sleeve: "10.0" },
        { code: "XXL", name: "XXL", chest: "44 - 46", length: "31", shoulder: "20.5", sleeve: "10.5" }
    ],
    // Men's Lower Wear (Jeans, Trousers, Shorts, Joggers, etc.)
    menLower: [
        { code: "30", name: "30", waist: "30", hip: "38", length: "39", thigh: "22" },
        { code: "32", name: "32", waist: "32", hip: "40", length: "40", thigh: "23" },
        { code: "34", name: "34", waist: "34", hip: "42", length: "41", thigh: "24" },
        { code: "36", name: "36", waist: "36", hip: "44", length: "42", thigh: "25" },
        { code: "38", name: "38", waist: "38", hip: "46", length: "43", thigh: "26" }
    ],
    // Women's Upper Wear (Tops, Crop Tops, Blazers, etc.)
    womenUpper: [
        { code: "XS", name: "Extra Small", bust: "30 - 32", length: "24", shoulder: "14", sleeve: "7.5" },
        { code: "S", name: "Small", bust: "32 - 34", length: "25", shoulder: "15", sleeve: "8.0" },
        { code: "M", name: "Medium", bust: "34 - 36", length: "26", shoulder: "16", sleeve: "8.5" },
        { code: "L", name: "Large", bust: "36 - 38", length: "27", shoulder: "17", sleeve: "9.0" },
        { code: "XL", name: "Extra Large", bust: "38 - 40", length: "28", shoulder: "18", sleeve: "9.5" }
    ],
    // Women's Lower Wear (Jeans, Skirts, Trousers, etc.)
    womenLower: [
        { code: "24", name: "24", waist: "24", hip: "34", length: "37", thigh: "18" },
        { code: "26", name: "26", waist: "26", hip: "36", length: "38", thigh: "19" },
        { code: "28", name: "28", waist: "28", hip: "38", length: "39", thigh: "20" },
        { code: "30", name: "30", waist: "30", hip: "40", length: "40", thigh: "21" },
        { code: "32", name: "32", waist: "32", hip: "42", length: "41", thigh: "22" }
    ],
    // Kids' Upper Wear (T-shirts, Hoodies, etc.)
    kidsUpper: [
        { code: "2Y", name: "2 Years", chest: "22 - 23", length: "16", shoulder: "10", sleeve: "5" },
        { code: "4Y", name: "4 Years", chest: "24 - 25", length: "18", shoulder: "11", sleeve: "6" },
        { code: "6Y", name: "6 Years", chest: "26 - 27", length: "20", shoulder: "12", sleeve: "7" },
        { code: "8Y", name: "8 Years", chest: "28 - 30", length: "22", shoulder: "13", sleeve: "8" },
        { code: "10Y", name: "10 Years", chest: "30 - 32", length: "24", shoulder: "14", sleeve: "9" },
        { code: "12Y", name: "12 Years", chest: "32 - 34", length: "26", shoulder: "15", sleeve: "10" }
    ],
    // Kids' Lower Wear (Pants, Shorts, etc.)
    kidsLower: [
        { code: "2Y", name: "2 Years", waist: "20", hip: "22", length: "18", thigh: "10" },
        { code: "4Y", name: "4 Years", waist: "22", hip: "24", length: "22", thigh: "11" },
        { code: "6Y", name: "6 Years", waist: "24", hip: "26", length: "26", thigh: "12" },
        { code: "8Y", name: "8 Years", waist: "26", hip: "28", length: "30", thigh: "13" },
        { code: "10Y", name: "10 Years", waist: "28", hip: "30", length: "34", thigh: "14" },
        { code: "12Y", name: "12 Years", waist: "30", hip: "32", length: "38", thigh: "15" }
    ]
};

// Keywords to determine if garment is lower wear
const LOWER_WEAR_KEYWORDS = ['jean', 'denim', 'pant', 'trouser', 'short', 'cargo', 'jogger', 'track', 'skirt', 'palazzo', 'chino', 'legging'];

export default function SizeGuide({ selectedSize, category, productName }: SizeGuideProps) {
    const [unit, setUnit] = useState<'in' | 'cm'>('in');

    // Convert inches to cm
    const convertToCm = (value: string): string => {
        // Handle ranges like "36 - 38"
        if (value.includes(' - ')) {
            const [min, max] = value.split(' - ').map(v => parseFloat(v));
            return `${(min * 2.54).toFixed(1)} - ${(max * 2.54).toFixed(1)}`;
        }
        // Handle single values
        const num = parseFloat(value);
        return (num * 2.54).toFixed(1);
    };

    // Convert measurement based on unit
    const formatMeasurement = (value: string): string => {
        if (unit === 'cm') {
            return convertToCm(value);
        }
        return value;
    };

    // Determine if it's lower wear
    const isLowerWear = LOWER_WEAR_KEYWORDS.some(keyword =>
        productName.toLowerCase().includes(keyword)
    );

    // Get the appropriate size chart
    const getSizeChart = () => {
        const cat = category.toLowerCase();

        if (cat === 'men') {
            return isLowerWear ? SIZE_CHARTS.menLower : SIZE_CHARTS.menUpper;
        } else if (cat === 'women') {
            return isLowerWear ? SIZE_CHARTS.womenLower : SIZE_CHARTS.womenUpper;
        } else if (cat === 'kids') {
            return isLowerWear ? SIZE_CHARTS.kidsLower : SIZE_CHARTS.kidsUpper;
        }

        // Default to men's upper
        return SIZE_CHARTS.menUpper;
    };

    const sizeData = getSizeChart();
    const isUpper = !isLowerWear;

    // Get column headers based on garment type
    const getHeaders = () => {
        const unitLabel = unit === 'in' ? '(in)' : '(cm)';
        if (isUpper) {
            return category.toLowerCase() === 'women'
                ? ['Size', `Bust ${unitLabel}`, `Length ${unitLabel}`, `Shoulder ${unitLabel}`, `Sleeve ${unitLabel}`]
                : ['Size', `Chest ${unitLabel}`, `Length ${unitLabel}`, `Shoulder ${unitLabel}`, `Sleeve ${unitLabel}`];
        } else {
            return ['Size', `Waist ${unitLabel}`, `Hip ${unitLabel}`, `Length ${unitLabel}`, `Thigh ${unitLabel}`];
        }
    };

    const headers = getHeaders();

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button className="text-xs font-bold underline text-slate hover:text-slate/70 transition-colors uppercase tracking-wider">
                    Size Guide
                </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-white border-none shadow-2xl z-[200]">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle className="font-heading text-2xl uppercase tracking-widest text-slate">
                            Size Guide - {category} {isLowerWear ? 'Lower Wear' : 'Upper Wear'}
                        </DialogTitle>

                        {/* Enhanced Unit Toggle Switch */}
                        <div className="flex items-center gap-1 bg-slate/5 rounded-full p-1 border border-slate/10">
                            <button
                                onClick={() => setUnit('in')}
                                className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 ${unit === 'in'
                                        ? 'bg-gradient-to-r from-maroon to-maroon/80 text-cream shadow-lg shadow-maroon/30 scale-105'
                                        : 'text-slate/40 hover:text-slate/60'
                                    }`}
                            >
                                Inches
                            </button>
                            <button
                                onClick={() => setUnit('cm')}
                                className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 ${unit === 'cm'
                                        ? 'bg-gradient-to-r from-maroon to-maroon/80 text-cream shadow-lg shadow-maroon/30 scale-105'
                                        : 'text-slate/40 hover:text-slate/60'
                                    }`}
                            >
                                CM
                            </button>
                        </div>
                    </div>
                </DialogHeader>
                <div className="mt-6">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate/10">
                                {headers.map((header, idx) => (
                                    <th key={idx} className="py-4 font-bold uppercase tracking-wider">{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate/5">
                            {sizeData.map((row: any) => (
                                <tr
                                    key={row.code}
                                    className={selectedSize === row.code ? "bg-maroon/10 font-bold text-maroon" : ""}
                                >
                                    <td className="py-4 px-2 uppercase">{row.name}</td>
                                    {isUpper ? (
                                        <>
                                            <td className="py-4 px-2">{formatMeasurement(row.bust || row.chest)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.length)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.shoulder)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.sleeve)}</td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="py-4 px-2">{formatMeasurement(row.waist)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.hip)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.length)}</td>
                                            <td className="py-4 px-2">{formatMeasurement(row.thigh)}</td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="mt-8 text-xs text-slate/50 italic leading-relaxed">
                        * All measurements are approximate. Premium heavy-weight cotton may have a slight shrinkage (2-3%) after the first wash. We recommend cold wash and line dry for best results.
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
