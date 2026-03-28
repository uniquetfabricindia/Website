"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useOrderStore, Order, BankDetails, ReplacementDetails } from "@/store/useOrderStore";
import { toast } from "sonner";
import { AlertTriangle, CreditCard, RefreshCcw, Box, Wallet, CheckCircle2, Search, Banknote, Smartphone, ShoppingBag, ShieldCheck } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface OrderActionModalsProps {
    order: Order;
    action: 'cancel' | 'return' | 'replace' | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function OrderActionModals({ order, action, isOpen, onClose }: OrderActionModalsProps) {
    const { cancelOrder, returnOrder, replaceOrder, startReplacement } = useOrderStore();
    const router = useRouter();
    const [step, setStep] = useState(1);

    // Form States
    const [cancelReason, setCancelReason] = useState("");

    const [returnReason, setReturnReason] = useState("");
    const [bankDetails, setBankDetails] = useState<BankDetails>({
        accountNumber: "",
        ifsc: "",
        holderName: order.address.name,
        bankName: ""
    });

    const [replaceType, setReplaceType] = useState<"variant" | "product">("variant");
    const [replaceReason, setReplaceReason] = useState("");
    const [selectedVariant, setSelectedVariant] = useState({ size: order.items[0].selectedSize, color: order.items[0].selectedColor });
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

    const [searchTerm, setSearchTerm] = useState("");

    // Refund States
    const [refundMethod, setRefundMethod] = useState<'upi' | 'bank'>('upi');
    const [upiId, setUpiId] = useState(order.address.phone ? `${order.address.phone}@upi` : "");

    // Filter relevant replacement products (all products with search)
    const replacementOptions = MOCK_PRODUCTS.filter(p =>
        p.id !== order.items[0].id &&
        (searchTerm === "" || p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleCancelSubmit = () => {
        if (!cancelReason) {
            toast.error("Please provide a reason for cancellation");
            return;
        }
        cancelOrder(order.id, cancelReason);
        toast.success("Order Cancelled Successfully");
        onClose();
        setCancelReason("");
    };

    const isPrepaid = order.paymentMethod !== 'cod';
    const handleReturnSubmit = () => {
        if (!returnReason) {
            toast.error("Please provide a reason for return");
            return;
        }

        // Only validate bank/UPI details for COD orders
        if (!isPrepaid) {
            if (refundMethod === 'upi') {
                if (!upiId || !upiId.includes('@')) {
                    toast.error("Please provide a valid UPI ID");
                    return;
                }
            } else {
                if (!bankDetails.accountNumber || !bankDetails.ifsc || !bankDetails.holderName || !bankDetails.bankName) {
                    toast.error("Please fill all bank details");
                    return;
                }
            }
        }

        const refundDetails: any = {
            method: isPrepaid ? order.paymentMethod : refundMethod,
            upiId: !isPrepaid && refundMethod === 'upi' ? upiId : undefined,
            bankDetails: !isPrepaid && refundMethod === 'bank' ? bankDetails : undefined
        };

        returnOrder(order.id, returnReason, refundDetails);

        const description = isPrepaid
            ? `Refund of ₹${order.total.toLocaleString()} will be credited to your original source (${order.paymentMethod.toUpperCase()}).`
            : `Refund will be processed to your ${refundMethod === 'upi' ? 'UPI ID' : 'Bank Account'} within 5-7 days.`;

        const pickupDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' });

        toast.success("Return Requested Successfully", {
            description: (
                <div className="space-y-1">
                    <p>{description}</p>
                    <p className="font-bold text-slate/60">Pickup Scheduled: {pickupDate}</p>
                </div>
            )
        });
        onClose();
        setStep(1);
        setReturnReason("");
        setRefundMethod('upi');
        setUpiId("");
        setBankDetails({ accountNumber: "", ifsc: "", holderName: order.address.name, bankName: "" });
    };

    const handleReplaceSubmit = () => {
        if (!replaceReason) {
            toast.error("Please provide a reason for replacement");
            return;
        }

        if (replaceType === 'variant') {
            let details: ReplacementDetails = {
                reason: replaceReason,
                newSize: selectedVariant.size,
                newColor: selectedVariant.color,
                priceDifference: 0
            };
            replaceOrder(order.id, details);
            const deliveryDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' });
            const pickupDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' });

            toast.success("Replacement Requested", {
                description: (
                    <div className="space-y-1">
                        <p>Exchange Order Created.</p>
                        <p className="font-bold text-slate/60">Pickup: {pickupDate}</p>
                        <p className="font-bold text-slate/60">New Delivery: {deliveryDate}</p>
                    </div>
                )
            });
            onClose();
        } else {
            // Product Replacement - Redirect Flow
            startReplacement(order.id, order.items[0].price, order.items[0].name);
            onClose();
            router.push('/shop/all');
            toast.info("Select a New Item", {
                description: "You have been redirected to the shop. Please select a replacement item."
            });
        }

        setReplaceReason("");
        setReplaceType("variant");
        setSelectedProduct(null);
    };

    if (!action) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md sm:max-w-lg rounded-[2.5rem] p-0 overflow-hidden bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl">

                {/* Header */}
                <div className="bg-slate p-8 text-cream relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        {action === 'cancel' && <AlertTriangle size={100} />}
                        {action === 'return' && <Wallet size={100} />}
                        {action === 'replace' && <RefreshCcw size={100} />}
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight relative z-10">
                        {action === 'cancel' ? 'Cancel Order' : action === 'return' ? 'Request Refund' : 'Replace Item'}
                    </h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 relative z-10">ID: #{order.id}</p>
                </div>

                <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">

                    {/* CANCEL FLOW */}
                    {action === 'cancel' && (
                        <div className="space-y-6">
                            <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-start gap-3">
                                <AlertTriangle className="text-red-500 shrink-0" size={20} />
                                <p className="text-[11px] text-red-600 leading-relaxed font-medium">
                                    Are you sure you want to cancel? This action cannot be undone.
                                    <br />
                                    {order.paymentMethod === 'cod'
                                        ? "No payment was made, so no refund is required."
                                        : "Refund will be processed to original source."}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-slate/60">Reason for Cancellation <span className="text-red-500">*</span></Label>
                                <Select onValueChange={setCancelReason}>
                                    <SelectTrigger className="h-12 rounded-xl border-slate/10 bg-slate/5"><SelectValue placeholder="Select Reason" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Changed Mind">Changed Mind</SelectItem>
                                        <SelectItem value="Found Better Price">Found Better Price</SelectItem>
                                        <SelectItem value="Ordered by Mistake">Ordered by Mistake</SelectItem>
                                        <SelectItem value="Delivery Delayed">Delivery Delayed</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button onClick={handleCancelSubmit} className="w-full h-14 bg-red-500 hover:bg-red-600 text-white rounded-xl uppercase font-black tracking-widest text-[11px] shadow-lg">
                                Confirm Cancellation
                            </Button>
                        </div>
                    )}

                    {/* RETURN FLOW */}
                    {action === 'return' && (
                        <div className="space-y-6">
                            {step === 1 && (
                                <>
                                    <div className="space-y-3">
                                        <Label className="text-[10px] uppercase font-black tracking-widest text-slate/60">Why are you returning? <span className="text-red-500">*</span></Label>
                                        <Select onValueChange={setReturnReason}>
                                            <SelectTrigger className="h-12 rounded-xl border-slate/10 bg-slate/5"><SelectValue placeholder="Select Reason" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Defective Product">Defective Product</SelectItem>
                                                <SelectItem value="Wrong Item Received">Wrong Item Received</SelectItem>
                                                <SelectItem value="Size/Fit Issue">Size/Fit Issue</SelectItem>
                                                <SelectItem value="Quality Not as Expected">Quality Not as Expected</SelectItem>
                                            </SelectContent>
                                        </Select>

                                        <div className="mt-4 p-4 rounded-2xl bg-slate/5 border border-slate/10">
                                            <h4 className="text-[10px] font-black uppercase text-slate mb-2">Item to Return</h4>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-white relative overflow-hidden">
                                                    <Image src={order.items[0].image || "/placeholder.jpg"} alt="Item" fill className="object-cover" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate">{order.items[0].name}</p>
                                                    <p className="text-[9px] text-slate/40">Size: {order.items[0].selectedSize}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <Button onClick={() => setStep(2)} className="w-full h-14 bg-slate text-white rounded-xl uppercase font-black tracking-widest text-[11px] shadow-lg hover:bg-maroon transition-all">
                                        Proceed to Refund Details
                                    </Button>
                                </>
                            )}

                            {step === 2 && (
                                <div className="space-y-6 animate-in slide-in-from-right-10 duration-300">

                                    {isPrepaid ? (
                                        <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm shrink-0">
                                                <CheckCircle2 size={20} />
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-black uppercase text-green-700 mb-1">Automatic Refund</h4>
                                                <p className="text-[10px] text-green-600 leading-relaxed">
                                                    Refund of <span className="font-bold">₹{order.total.toLocaleString()}</span> will be automatically credited back to your original payment method ({order.paymentMethod.toUpperCase()}) within 5-7 business days.
                                                </p>
                                                <div className="mt-3 flex items-center gap-2 text-[9px] font-bold text-green-600/60 uppercase tracking-wider">
                                                    <ShieldCheck className="w-3 h-3" /> Secure Processing
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Wallet size={16} className="text-maroon" />
                                                <h4 className="text-sm font-black uppercase text-slate">Refund Method</h4>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 mb-4">
                                                <button
                                                    onClick={() => setRefundMethod('upi')}
                                                    className={cn(
                                                        "h-12 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all flex items-center justify-center gap-2",
                                                        refundMethod === 'upi' ? "bg-maroon text-cream border-maroon shadow-md" : "bg-white text-slate/40 border-slate/10 hover:border-slate/30"
                                                    )}
                                                >
                                                    <Smartphone size={14} /> UPI Transfer
                                                </button>
                                                <button
                                                    onClick={() => setRefundMethod('bank')}
                                                    className={cn(
                                                        "h-12 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all flex items-center justify-center gap-2",
                                                        refundMethod === 'bank' ? "bg-maroon text-cream border-maroon shadow-md" : "bg-white text-slate/40 border-slate/10 hover:border-slate/30"
                                                    )}
                                                >
                                                    <Banknote size={14} /> Bank Transfer
                                                </button>
                                            </div>

                                            {refundMethod === 'upi' ? (
                                                <div className="space-y-3">
                                                    <p className="text-[10px] text-slate/40 leading-tight mb-2">Instant refund to your UPI ID (GPay, PhonePe, Paytm, etc.)</p>
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">UPI ID <span className="text-maroon">*</span></Label>
                                                        <Input
                                                            placeholder="username@upi"
                                                            value={upiId}
                                                            onChange={e => setUpiId(e.target.value)}
                                                            className="h-12 rounded-xl bg-slate/5 border-transparent focus:bg-white text-slate font-bold"
                                                        />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                    <p className="text-[10px] text-slate/40 leading-tight mb-4">Provide valid bank details. Name must match account holder.</p>
                                                    <div className="space-y-3">
                                                        <Input placeholder="Bank Name" value={bankDetails.bankName} onChange={e => setBankDetails({ ...bankDetails, bankName: e.target.value })} className="h-12 rounded-xl bg-slate/5 border-transparent focus:bg-white" />
                                                        <Input placeholder="Account Number" value={bankDetails.accountNumber} onChange={e => setBankDetails({ ...bankDetails, accountNumber: e.target.value })} className="h-12 rounded-xl bg-slate/5 border-transparent focus:bg-white" />
                                                        <Input placeholder="IFSC Code" value={bankDetails.ifsc} onChange={e => setBankDetails({ ...bankDetails, ifsc: e.target.value })} className="h-12 rounded-xl bg-slate/5 border-transparent focus:bg-white" />
                                                        <Input placeholder="Holder Name" value={bankDetails.holderName} onChange={e => setBankDetails({ ...bankDetails, holderName: e.target.value })} className="h-12 rounded-xl bg-slate/5 border-transparent focus:bg-white" />
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <Button onClick={handleReturnSubmit} className="w-full h-14 bg-maroon text-white rounded-xl uppercase font-black tracking-widest text-[11px] shadow-lg hover:bg-slate transition-all mt-4">
                                        {isPrepaid ? "Confirm Auto-Refund" : "Confirm Refund Request"}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* REPLACE FLOW */}
                    {action === 'replace' && (
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <Label className="text-[10px] uppercase font-black tracking-widest text-slate/60">Reason <span className="text-red-500">*</span></Label>
                                <Select onValueChange={setReplaceReason}>
                                    <SelectTrigger className="h-12 rounded-xl border-slate/10 bg-slate/5"><SelectValue placeholder="Select Reason" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Size Issue">Size Issue</SelectItem>
                                        <SelectItem value="Color Mismatch">Changed Mind (Specifics)</SelectItem>
                                        <SelectItem value="Defective">Defective (Exchange)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <RadioGroup defaultValue="variant" onValueChange={(v: any) => setReplaceType(v)} className="grid grid-cols-2 gap-4">
                                <div>
                                    <RadioGroupItem value="variant" id="variant" className="peer sr-only" />
                                    <Label htmlFor="variant" className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-slate/10 bg-white peer-data-[state=checked]:border-maroon peer-data-[state=checked]:bg-maroon/5 cursor-pointer transition-all hover:border-maroon/40 h-24 text-center">
                                        <RefreshCcw size={20} className="mb-2 text-slate/60 peer-data-[state=checked]:text-maroon" />
                                        <span className="text-[10px] font-black uppercase tracking-wider text-slate">Exchange Size/Color</span>
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="product" id="product" className="peer sr-only" />
                                    <Label htmlFor="product" className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-slate/10 bg-white peer-data-[state=checked]:border-maroon peer-data-[state=checked]:bg-maroon/5 cursor-pointer transition-all hover:border-maroon/40 h-24 text-center">
                                        <Box size={20} className="mb-2 text-slate/60 peer-data-[state=checked]:text-maroon" />
                                        <span className="text-[10px] font-black uppercase tracking-wider text-slate">Replace with New Item</span>
                                    </Label>
                                </div>
                            </RadioGroup>

                            {replaceType === 'variant' ? (
                                <div className="p-4 bg-slate/5 rounded-2xl border border-slate/10 space-y-4">
                                    <h4 className="text-[10px] font-black uppercase text-slate">Select Preference</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <Label className="text-[9px] uppercase font-bold text-slate/40">Size</Label>
                                            <Select defaultValue={selectedVariant.size} onValueChange={v => setSelectedVariant({ ...selectedVariant, size: v })}>
                                                <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    {['S', 'M', 'L', 'XL', 'XXL'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-[9px] uppercase font-bold text-slate/40">Color</Label>
                                            <Select defaultValue={selectedVariant.color} onValueChange={v => setSelectedVariant({ ...selectedVariant, color: v })}>
                                                <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    {['Black', 'White', 'Beige', 'Red'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-6 bg-slate/5 rounded-2xl border border-slate/10 text-center space-y-4">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                                        <ShoppingBag className="text-maroon" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-black uppercase text-slate mb-1">Select from Shop</h4>
                                        <p className="text-[10px] text-slate/60 leading-relaxed max-w-[200px] mx-auto">
                                            Browse the full collection and choose any item as a replacement. We'll adjust the price difference.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <Button onClick={handleReplaceSubmit} className="w-full h-14 bg-slate text-white rounded-xl uppercase font-black tracking-widest text-[11px] shadow-lg hover:bg-maroon transition-all">
                                {replaceType === 'variant' ? 'Confirm Exchange' : 'Browse Shop'}
                            </Button>
                        </div>
                    )}

                </div>
            </DialogContent>
        </Dialog >
    );
}
