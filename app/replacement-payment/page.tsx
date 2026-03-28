"use client";
import { useEffect, useState } from "react";
import { useOrderStore } from "@/store/useOrderStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { CheckCircle2, Loader2, ShieldCheck, ArrowRight, ArrowLeft, CreditCard, Banknote, Smartphone, QrCode, Scan } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function ReplacementPaymentPage() {
    const router = useRouter();
    const { activeReplacement, processReplacement } = useOrderStore();
    const [loading, setLoading] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [success, setSuccess] = useState(false);
    const [refundUpi, setRefundUpi] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');

    // Card State
    const [cardDetails, setCardDetails] = useState({
        number: '',
        expiry: '',
        cvv: '',
        name: ''
    });

    useEffect(() => {
        if (!activeReplacement || !activeReplacement.pendingItem) {
            router.push('/profile?tab=orders');
            return;
        }
    }, [activeReplacement, router]);

    if (!activeReplacement || !activeReplacement.pendingItem) return null;

    const { pendingItem, originalItemPrice } = activeReplacement;
    const priceDiff = pendingItem.price - originalItemPrice;

    // Status Flags
    const isPayable = priceDiff > 0;
    const isRefundable = priceDiff < 0;
    const isEqual = priceDiff === 0;

    const handleConfirm = async () => {
        // Validation for Refund
        if (isRefundable && (!refundUpi || !refundUpi.includes('@'))) {
            toast.error("Please enter a valid UPI ID for refund");
            return;
        }

        // Validation for Card Payment
        if (isPayable && paymentMethod === 'card') {
            if (cardDetails.number.length < 16 || cardDetails.cvv.length < 3 || !cardDetails.expiry || !cardDetails.name) {
                toast.error("Please enter valid card details");
                return;
            }
        }

        setLoading(true);

        // Verification Simulation for UPI/Card
        if (isPayable && (paymentMethod === 'upi' || paymentMethod === 'card')) {
            setVerifying(true);
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulating bank check
            setVerifying(false);
        }

        // Processing Simulation
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success
        setLoading(false);
        setSuccess(true);

        // Process the replacement
        const refundDetails = isRefundable ? { method: 'upi' as const, upiId: refundUpi } : undefined;
        const paymentDetails = isPayable ? { method: paymentMethod, ...((paymentMethod === 'card') ? { last4: cardDetails.number.slice(-4) } : {}) } : undefined;

        processReplacement(pendingItem, paymentDetails, refundDetails);

        const message = isPayable
            ? "Payment Verified & Order Placed!"
            : isRefundable
                ? "Refund Initiated & Order Placed."
                : "Exchange Confirmed Successfully.";

        toast.success(message);

        setTimeout(() => {
            router.push('/profile?tab=orders');
        }, 2500);
    };

    if (success) {
        return (
            <div className="min-h-screen bg-cream/20 flex items-center justify-center p-6">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white rounded-[2rem] shadow-2xl p-10 max-w-md w-full text-center relative overflow-hidden"
                >
                    <div className="mx-auto w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-500/30 ring-4 ring-green-100">
                        <CheckCircle2 size={40} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-black uppercase tracking-tight text-slate mb-2">
                        {isPayable ? "Payment Successful" : "Order Confirmed"}
                    </h2>
                    <p className="text-sm font-medium text-slate/50 mb-8">
                        Your replacement order has been placed successfully. Redirecting you to your orders...
                    </p>
                    <div className="w-full bg-slate/5 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2 }}
                            className="bg-green-500 h-full"
                        />
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream/20 flex items-center justify-center p-6 pt-32 pb-20">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white rounded-[2.5rem] shadow-xl p-8 max-w-lg w-full relative overflow-hidden border border-slate/5"
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-maroon to-orange-400" />

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-black uppercase tracking-tight text-slate mb-2">
                        {isPayable ? "Complete Payment" : isRefundable ? "Confirm Refund" : "Confirm Exchange"}
                    </h1>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate/40">
                        Step 2 of 2: Finalize your exchange
                    </p>
                </div>

                {/* Product Summary */}
                <div className="bg-slate/5 rounded-2xl p-6 mb-6 space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-20 bg-white rounded-lg relative overflow-hidden border border-slate/10 shrink-0">
                            <Image src={pendingItem.image} alt={pendingItem.name} fill className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-bold text-slate truncate">{pendingItem.name}</p>
                                    <p className="text-[10px] text-slate/40 font-bold uppercase mt-0.5">Size: {pendingItem.selectedSize} • {pendingItem.selectedColor}</p>
                                </div>
                                <span className="text-sm font-black text-slate">₹{pendingItem.price.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-px bg-slate/10 w-full" />
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate/60">
                            {isPayable ? "Amount to Pay" : isRefundable ? "Refund Amount" : "Payable Amount"}
                        </span>
                        <span className={`text-2xl font-black ${isRefundable ? "text-green-600" : isPayable ? "text-maroon" : "text-slate"}`}>
                            {isEqual ? "₹0" : `₹${Math.abs(priceDiff).toLocaleString()}`}
                        </span>
                    </div>
                </div>

                {/* Interaction Section */}
                <div className="space-y-6">

                    {/* Payment Method Selection (Only if Payable) */}
                    {isPayable && (
                        <div className="space-y-6">
                            <Label className="text-xs font-bold text-slate uppercase tracking-wider block">Select Payment Method</Label>
                            <RadioGroup defaultValue="upi" onValueChange={(val: any) => setPaymentMethod(val)} className="flex flex-col gap-3">

                                {/* UPI Option */}
                                <div className={`border rounded-xl p-4 transition-all cursor-pointer overflow-hidden ${paymentMethod === 'upi' ? 'border-maroon bg-maroon/5 ring-1 ring-maroon' : 'border-slate/10 hover:border-maroon/50'}`}>
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="upi" id="upi" className="text-maroon border-slate/40" />
                                        <Label htmlFor="upi" className="flex-1 cursor-pointer flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate/5 flex items-center justify-center text-slate">
                                                <Smartphone size={16} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate">UPI / QR Code</span>
                                            </div>
                                        </Label>
                                    </div>

                                    {/* UPI Content Expansion */}
                                    <AnimatePresence>
                                        {paymentMethod === 'upi' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mt-4 pt-4 border-t border-maroon/10"
                                            >
                                                <div className="flex flex-col items-center gap-4">
                                                    <div className="p-2 bg-white rounded-xl shadow-sm border border-slate/10">
                                                        {/* Generate a QR code for the specific amount */}
                                                        <Image
                                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=unique-t@bank&pn=UniqueT&am=${priceDiff}&cu=INR`}
                                                            alt="UPI QR Code"
                                                            width={150}
                                                            height={150}
                                                            className="rounded-lg"
                                                        />
                                                    </div>
                                                    <p className="text-[10px] text-slate/60 text-center max-w-[200px] leading-relaxed">
                                                        Scan this QR using any UPI App (GPay, PhonePe, Paytm) to pay <span className="font-bold text-maroon">₹{priceDiff}</span>
                                                    </p>
                                                    <div className="w-full flex items-center justify-center gap-2 text-[10px] font-bold text-slate/40 uppercase tracking-widest mt-2">
                                                        <Scan size={12} /> Waiting for scan...
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Card Option */}
                                <div className={`border rounded-xl p-4 transition-all cursor-pointer overflow-hidden ${paymentMethod === 'card' ? 'border-maroon bg-maroon/5 ring-1 ring-maroon' : 'border-slate/10 hover:border-maroon/50'}`}>
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="card" id="card" className="text-maroon border-slate/40" />
                                        <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate/5 flex items-center justify-center text-slate">
                                                <CreditCard size={16} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate">Card Payment</span>
                                            </div>
                                        </Label>
                                    </div>

                                    {/* Card Content Expansion */}
                                    <AnimatePresence>
                                        {paymentMethod === 'card' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mt-4 space-y-3"
                                            >
                                                <Input
                                                    placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                                                    maxLength={19}
                                                    value={cardDetails.number}
                                                    onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, '') })}
                                                    className="bg-white border-maroon/20 focus:border-maroon"
                                                />
                                                <div className="flex gap-3">
                                                    <Input
                                                        placeholder="MM/YY"
                                                        maxLength={5}
                                                        value={cardDetails.expiry}
                                                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                                        className="bg-white border-maroon/20 focus:border-maroon"
                                                    />
                                                    <Input
                                                        placeholder="CVV"
                                                        maxLength={3}
                                                        type="password"
                                                        value={cardDetails.cvv}
                                                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })}
                                                        className="bg-white border-maroon/20 focus:border-maroon"
                                                    />
                                                </div>
                                                <Input
                                                    placeholder="Name on Card"
                                                    value={cardDetails.name}
                                                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                                                    className="bg-white border-maroon/20 focus:border-maroon"
                                                />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* COD Option */}
                                <div className={`flex items-center space-x-3 border rounded-xl p-4 transition-all cursor-pointer ${paymentMethod === 'cod' ? 'border-maroon bg-maroon/5 ring-1 ring-maroon' : 'border-slate/10 hover:border-maroon/50'}`}>
                                    <RadioGroupItem value="cod" id="cod" className="text-maroon border-slate/40" />
                                    <Label htmlFor="cod" className="flex-1 cursor-pointer flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate/5 flex items-center justify-center text-slate">
                                            <Banknote size={16} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate">Cash on Delivery</span>
                                        </div>
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>
                    )}

                    {/* Refund Input */}
                    {isRefundable && (
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-slate uppercase tracking-wider block">
                                Enter UPI ID for Refund
                            </label>
                            <Input
                                placeholder="username@bank"
                                value={refundUpi}
                                onChange={(e) => setRefundUpi(e.target.value)}
                                className="h-12 border-slate/20 focus:border-maroon transition-colors"
                            />
                            <p className="text-[10px] text-slate/40 font-medium">
                                The amount of <span className="text-green-600 font-bold">₹{Math.abs(priceDiff)}</span> will be refunded to this UPI ID within 24 hours of pickup.
                            </p>
                        </div>
                    )}

                    {/* Pay/Confirm Button */}
                    <div className="space-y-3">
                        <Button
                            onClick={handleConfirm}
                            disabled={loading}
                            className={`w-full h-14 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all shadow-lg ${isPayable
                                ? "bg-maroon hover:bg-maroon/90 shadow-maroon/20 text-cream"
                                : "bg-slate text-white hover:bg-slate/90 shadow-slate/20"
                                }`}
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="animate-spin" />
                                    <span>{verifying ? "Verifying Payment..." : "Processing..."}</span>
                                </div>
                            ) : (
                                <span className="flex items-center gap-2">
                                    {isPayable
                                        ? (paymentMethod === 'upi' ? "I have Paid" : `Pay ₹${priceDiff.toLocaleString()}`)
                                        : isRefundable
                                            ? "Confirm & Initiate Refund"
                                            : "Confirm Exchange"
                                    } <ArrowRight size={14} />
                                </span>
                            )}
                        </Button>

                        <Button
                            variant="ghost"
                            disabled={loading}
                            onClick={() => router.back()}
                            className="w-full h-12 text-slate/40 font-black uppercase tracking-widest text-[9px] hover:text-slate hover:bg-transparent"
                        >
                            Cancel Transaction
                        </Button>
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-slate/20 text-[8px] font-black uppercase tracking-widest">
                    <ShieldCheck size={12} />
                    <span>100% Secure Transaction</span>
                </div>
            </motion.div>
        </div>
    );
}
