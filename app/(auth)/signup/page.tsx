"use client";
import React, { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ArrowRight, UserPlus, Sparkles, Fingerprint, Lock, Phone } from "lucide-react";
import Image from "next/image";
import Captcha from "@/components/ui/captcha";
import OTPInput from "@/components/ui/otp-input";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Name must be at least 2 characters.",
    }),
    email: z.string().email({
        message: "Please enter a valid email address.",
    }),
    phone: z.string().min(10, {
        message: "Please enter a valid phone number.",
    }),
    password: z.string().min(8, {
        message: "Password must be at least 8 characters.",
    }).regex(passwordRegex, {
        message: "Password must contain 1 uppercase, 1 lowercase, 1 number, and 1 symbol.",
    }),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export function SignupContent() {
    const { login, sendOtp, verifyOtp } = useAuthStore();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showOtpInput, setShowOtpInput] = useState(false); // Step 1: Form -> Step 2: OTP
    const [captchaVerified, setCaptchaVerified] = useState(false);
    const [formData, setFormData] = useState<z.infer<typeof formSchema> | null>(null);
    const [resendTimer, setResendTimer] = useState(21);

    React.useEffect(() => {
        let interval: NodeJS.Timeout;
        if (showOtpInput && resendTimer > 0) {
            interval = setInterval(() => {
                setResendTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [showOtpInput, resendTimer]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onInvalid() {
        toast.error("Please check your inputs.", {
            description: "Some fields are invalid or missing."
        });
    }

    async function onSignupSubmit(values: z.infer<typeof formSchema>) {
        try {
            if (!captchaVerified) {
                toast.error("Human verification required.", {
                    description: "Please complete the Captcha check."
                });
                return;
            }
            setLoading(true);
            // Simulate checking if user exists
            await new Promise((resolve) => setTimeout(resolve, 1000));

            console.log("Submitting Signup for:", values.email);
            const success = await sendOtp(values.email);
            if (success) {
                setFormData(values);
                setShowOtpInput(true);
            }
        } catch (error) {
            console.error("Signup Error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    async function onVerifyOtp(code: string) {
        setLoading(true);
        const isValid = await verifyOtp(code);
        if (isValid && formData) {
            // Register user logic here
            login(formData.email);
            toast.success("Identity Sequence Complete. Welcome to UNIQUE T.");
            router.push("/");
        } else {
            toast.error("Invalid OTP Code.");
        }
        setLoading(false);
    }

    return (
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white/60 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] overflow-hidden">

            {/* Form Side */}
            <div className="p-6 md:p-12 flex flex-col justify-center relative">
                {/* Mobile Logo */}
                <div className="mb-4 lg:hidden flex justify-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-500 hover:scale-105 border-2 border-slate/5">
                        <Image src="/logo/logo.png" alt="Unique t" width={60} height={60} className="object-contain w-14 h-14" />
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }} /* Changed y to x for sliding feel */
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {!showOtpInput ? (
                        <>
                            <div className="mb-6 text-center lg:text-left">
                                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate mb-4 leading-none italic font-body">Create <span className="text-maroon not-italic">Account</span></h1>
                                <p className="text-slate/40 text-[10px] font-black uppercase tracking-[0.3em]">Create digital identity for archival access</p>
                            </div>

                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSignupSubmit, onInvalid)} className="space-y-5">
                                    <div className="space-y-3">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Call Name</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Archivist Name"
                                                            {...field}
                                                            className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                        />
                                                    </FormControl>
                                                    <FormMessage className="text-[10px] uppercase font-black text-red-500" />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Digital Address</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group">
                                                                <Input
                                                                    placeholder="name@archival.com"
                                                                    {...field}
                                                                    className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                                />
                                                                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gold/20 group-focus-within:text-maroon transition-colors">
                                                                    <Sparkles size={16} />
                                                                </div>
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="text-[10px] uppercase font-black text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="phone"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Phone Contact</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group">
                                                                <Input
                                                                    placeholder="+91..."
                                                                    {...field}
                                                                    className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                                />
                                                                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate/10 group-focus-within:text-maroon transition-colors">
                                                                    <Phone size={16} />
                                                                </div>
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="text-[10px] uppercase font-black text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="password"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Vault Key</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group">
                                                                <Input
                                                                    type="password"
                                                                    placeholder="••••••••"
                                                                    {...field}
                                                                    className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                                />
                                                                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate/10 group-focus-within:text-maroon transition-colors">
                                                                    <Lock size={16} />
                                                                </div>
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="text-[10px] uppercase font-black text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="confirmPassword"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Confirm Key</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="password"
                                                                placeholder="••••••••"
                                                                {...field}
                                                                className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                            />
                                                        </FormControl>
                                                        <FormMessage className="text-[10px] uppercase font-black text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="pt-2">
                                            <p className="text-[9px] text-slate/40 font-bold uppercase tracking-widest mb-4 ml-4">
                                                Password must contain: 1 UPPER, 1 lower, 1 Number, 1 Symbol
                                            </p>
                                        </div>

                                        <div className="flex justify-center lg:justify-start">
                                            <Captcha onVerify={setCaptchaVerified} />
                                        </div>
                                    </div>

                                    <div className="relative group p-1 bg-gradient-to-r from-maroon/20 via-slate/20 to-maroon/20 rounded-[2rem] overflow-hidden shadow-2xl mt-4">
                                        <Button
                                            type="submit"
                                            className="relative w-full h-14 md:h-16 bg-slate text-cream rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-maroon transition-all duration-700 flex items-center justify-between px-8 group"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <Loader2 className="animate-spin mx-auto h-6 w-6" />
                                            ) : (
                                                <>
                                                    Initialize Identity
                                                    <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" />
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </form>
                            </Form>

                            <div className="mt-8 pt-6 border-t border-slate/5 text-center">
                                <p className="text-[10px] font-black text-slate/30 uppercase tracking-[0.3em]">
                                    Already Indexed? <Link href="/login" className="text-maroon hover:text-slate ml-2 transition-colors underline decoration-maroon/40 underline-offset-8 font-black">Verify Identity</Link>
                                </p>
                            </div>
                        </>
                    ) : (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="text-center">
                                <h1 className="text-3xl font-black uppercase tracking-tight text-slate mb-4 italic">Verify <span className="text-maroon not-italic">Account</span></h1>
                                <p className="text-[10px] uppercase tracking-widest text-slate/40 mb-8">Enter the courier code sent to {form.getValues("email")}</p>
                            </div>

                            <OTPInput length={6} onComplete={onVerifyOtp} />

                            <div className="flex flex-col items-center gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={async () => {
                                        if (resendTimer === 0 && formData) {
                                            setResendTimer(21);
                                            await sendOtp(formData.email);
                                            toast.success("Code Resent");
                                        }
                                    }}
                                    disabled={resendTimer > 0}
                                    className={cn(
                                        "text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2",
                                        resendTimer > 0
                                            ? "text-slate/30 cursor-not-allowed"
                                            : "text-maroon hover:text-maroon/80 hover:scale-105"
                                    )}
                                >
                                    {resendTimer > 0 ? (
                                        <>
                                            <Loader2 size={12} className="animate-spin" />
                                            Resend Code in {resendTimer}s
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles size={12} />
                                            Resend Verification Code
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setShowOtpInput(false)}
                                    className="text-[9px] font-bold uppercase tracking-widest text-slate/30 hover:text-slate transition-colors"
                                >
                                    Modify Registration Data
                                </button>
                            </div>

                            {loading && <div className="flex justify-center"><Loader2 className="animate-spin text-maroon" /></div>}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Visual Branding Side */}
            <div className="hidden lg:block relative bg-slate p-12 overflow-hidden flex flex-col justify-between group">
                <div className="absolute inset-0 bg-maroon/10 mix-blend-overlay opacity-50" />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="relative z-10"
                >
                    {/* Logo Section */}
                    <div className="mb-12 relative group/logo cursor-pointer inline-block">
                        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl transform transition-transform duration-500 group-hover/logo:scale-110 border-4 border-slate/5">
                            <Image src="/logo/logo.png" alt="Unique t" width={80} height={80} className="object-contain w-20 h-20 opacity-90" />
                        </div>
                    </div>

                    <h2 className="text-7xl font-black text-maroon leading-none uppercase mb-6 tracking-tighter drop-shadow-sm">
                        Start Your <br /> Archival <br /> <span className="text-gold">Journey</span>
                    </h2>
                    <p className="text-gold/60 text-xs font-black uppercase tracking-[0.5em]">Join the Archival Elite</p>
                </motion.div>

                <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4 group/item">
                        <div className="w-12 h-12 rounded-full border-2 border-maroon/20 flex items-center justify-center text-gold group-hover/item:bg-maroon group-hover/item:text-gold transition-all duration-500 shadow-xl">
                            <Fingerprint size={24} />
                        </div>
                        <p className="text-[11px] text-maroon font-black uppercase tracking-widest bg-gold/10 px-4 py-2 rounded-full border border-maroon/10 backdrop-blur-md">Biometric Vault Initialization</p>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-maroon/30 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/10 blur-[120px] rounded-full" />
            </div>
        </div>
    );
}

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-cream/10 relative flex items-start justify-center p-4 pt-[380px] pb-20">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-maroon/[0.02] to-transparent pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "circOut" }}
                className="w-full flex justify-center relative z-10"
            >
                <Suspense fallback={<div className="flex flex-col items-center gap-6">
                    <Loader2 className="w-16 h-16 text-maroon animate-spin" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-maroon/40">Initializing Vault...</span>
                </div>}>
                    <SignupContent />
                </Suspense>
            </motion.div>
        </div>
    );
}
