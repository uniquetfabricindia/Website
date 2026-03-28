"use client";
import React, { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ArrowRight, ShieldCheck, Sparkles, User as UserIcon, Lock, KeyRound } from "lucide-react";
import Image from "next/image";
import OTPInput from "@/components/ui/otp-input";
import Captcha from "@/components/ui/captcha";

const formSchema = z.object({
    identifier: z.string().min(3, {
        message: "Please enter a valid email or phone number.",
    }),
    password: z.string().optional(),
});

export function LoginContent() {
    const { login, sendOtp, verifyOtp } = useAuthStore();
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect") || "/profile";
    const [loading, setLoading] = useState(false);
    const [loginMode, setLoginMode] = useState<"password" | "otp">("otp");
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [captchaVerified, setCaptchaVerified] = useState(false);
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
            identifier: "",
            password: "",
        },
    });

    async function onSendOtp() {
        const identifier = form.getValues("identifier");
        if (!identifier) {
            form.setError("identifier", { message: "Email or Phone is required" });
            return;
        }
        if (!captchaVerified) {
            toast.error("Please verify you are human.");
            return;
        }

        setLoading(true);
        const success = await sendOtp(identifier);
        setLoading(false);

        if (success) {
            setShowOtpInput(true);
        }
    }

    async function onVerifyOtp(code: string) {
        setLoading(true);
        const isValid = await verifyOtp(code);
        if (isValid) {
            login(form.getValues("identifier"));
            toast.success("Identity Verified. Welcome to the Archive.");
            router.push(redirect);
        } else {
            toast.error("Invalid OTP Code.");
        }
        setLoading(false);
    }

    async function onPasswordLogin(values: z.infer<typeof formSchema>) {
        if (!values.password) return;
        if (!captchaVerified) {
            toast.error("Please verify you are human.");
            return;
        }

        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        // Mock password check
        login(values.identifier);
        toast.success("Identity Verified. Welcome to the Archive.");
        router.push(redirect);
        setLoading(false);
    }

    return (
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white/60 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] overflow-hidden">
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
                        Digital <br /> Archive <br /> <span className="text-gold">Access</span>
                    </h2>
                    <p className="text-gold/60 text-xs font-black uppercase tracking-[0.5em]">Exclusive Member Access</p>
                </motion.div>

                <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4 group/item">
                        <div className="w-12 h-12 rounded-full border-2 border-maroon/20 flex items-center justify-center text-gold group-hover/item:bg-maroon group-hover/item:text-gold transition-all duration-500 shadow-xl">
                            <ShieldCheck size={24} />
                        </div>
                        <p className="text-[11px] text-maroon font-black uppercase tracking-widest bg-gold/10 px-4 py-2 rounded-full border border-maroon/10 backdrop-blur-md">Encrypted Identity Flow</p>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-maroon/30 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/10 blur-[120px] rounded-full" />
            </div>

            {/* Form Side */}
            <div className="p-6 md:p-12 flex flex-col justify-center relative">
                {/* Mobile Logo */}
                <div className="mb-4 lg:hidden flex justify-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-500 hover:scale-105 border-2 border-slate/5">
                        <Image src="/logo/logo.png" alt="Unique t" width={60} height={60} className="object-contain w-14 h-14" />
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="mb-6 text-center lg:text-left">
                        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate mb-4 leading-none italic font-body">Initialize <span className="text-maroon not-italic">Access</span></h1>
                        <p className="text-slate/40 text-[10px] font-black uppercase tracking-[0.3em]">Enter user credentials for archival entry</p>
                    </div>

                    <Form {...form}>
                        <form onSubmit={loginMode === "password" ? form.handleSubmit(onPasswordLogin) : (e) => e.preventDefault()} className="space-y-5">
                            {!showOtpInput ? (
                                <>
                                    <div className="space-y-3">
                                        <FormField
                                            control={form.control}
                                            name="identifier"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Email or Phone</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group">
                                                            <Input
                                                                placeholder="user@example.com / +91..."
                                                                {...field}
                                                                className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                            />
                                                            <div className="absolute right-8 top-1/2 -translate-y-1/2 text-slate/10 group-focus-within:text-maroon transition-colors">
                                                                <UserIcon size={20} />
                                                            </div>
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="text-[10px] uppercase font-black text-maroon" />
                                                </FormItem>
                                            )}
                                        />

                                        {loginMode === "password" && (
                                            <FormField
                                                control={form.control}
                                                name="password"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate/40 ml-4">Digital Key</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group">
                                                                <Input
                                                                    type="password"
                                                                    placeholder="••••••••"
                                                                    {...field}
                                                                    className="h-12 md:h-14 px-6 bg-white/50 backdrop-blur-sm border-2 border-slate/5 rounded-[2rem] text-sm font-black focus-visible:ring-maroon focus-visible:border-maroon/20 shadow-xl transition-all"
                                                                />
                                                                <div className="absolute right-8 top-1/2 -translate-y-1/2 text-slate/10 group-focus-within:text-maroon transition-colors">
                                                                    <Lock size={20} />
                                                                </div>
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="text-[10px] uppercase font-black text-maroon" />
                                                    </FormItem>
                                                )}
                                            />
                                        )}
                                    </div>

                                    <div className="flex items-center space-x-3 ml-1">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                id="stayLoggedIn"
                                                className="peer h-4 w-4 appearance-none rounded border border-slate/20 bg-white checked:bg-maroon checked:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:ring-offset-0"
                                                defaultChecked={true}
                                            />
                                            <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <label
                                            htmlFor="stayLoggedIn"
                                            className="text-[10px] uppercase font-bold tracking-widest text-slate/50 cursor-pointer select-none hover:text-maroon transition-colors"
                                        >
                                            Stay Logged In
                                        </label>
                                    </div>

                                    <div className="flex justify-center lg:justify-start">
                                        <Captcha onVerify={setCaptchaVerified} />
                                    </div>

                                    <div className="relative group p-1 bg-gradient-to-r from-maroon/20 via-slate/20 to-maroon/20 rounded-[2rem] overflow-hidden shadow-2xl">
                                        <Button
                                            type={loginMode === "password" ? "submit" : "button"}
                                            onClick={loginMode === "otp" ? onSendOtp : undefined}
                                            className="relative w-full h-14 md:h-16 bg-slate text-cream rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-maroon transition-all duration-700 flex items-center justify-between px-8 group"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <Loader2 className="animate-spin mx-auto h-6 w-6" />
                                            ) : (
                                                <>
                                                    {loginMode === "password" ? "Grant Entry" : "Send OTP Code"}
                                                    <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" />
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                                    <div className="text-center">
                                        <h3 className="text-xl font-black uppercase text-maroon mb-2">Verification Code</h3>
                                        <p className="text-[10px] uppercase tracking-widest text-slate/40">Sent to {form.getValues("identifier")}</p>
                                    </div>

                                    <OTPInput length={6} onComplete={onVerifyOtp} />

                                    <div className="flex flex-col items-center gap-3 mt-6">
                                        <button
                                            type="button"
                                            onClick={async () => {
                                                if (resendTimer === 0) {
                                                    setResendTimer(21);
                                                    await onSendOtp();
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
                                            Change Credentials
                                        </button>
                                    </div>

                                    {loading && <div className="flex justify-center"><Loader2 className="animate-spin text-maroon" /></div>}
                                </div>
                            )}
                        </form>
                    </Form>

                    {!showOtpInput && (
                        <div className="mt-8 text-center">
                            <button
                                type="button"
                                onClick={() => setLoginMode(loginMode === "password" ? "otp" : "password")}
                                className="text-[10px] font-black text-slate/30 uppercase tracking-[0.3em] hover:text-maroon transition-colors flex items-center justify-center gap-2 mx-auto"
                            >
                                {loginMode === "password" ? <><Sparkles size={14} /> Use OTP Login</> : <><KeyRound size={14} /> Use Password Login</>}
                            </button>
                        </div>
                    )}

                    <div className="mt-8 pt-6 border-t border-slate/5 flex flex-col md:flex-row items-center justify-between gap-6">
                        <p className="text-[10px] font-black text-slate/30 uppercase tracking-[0.3em]">
                            New Courier? <Link href="/signup" className="text-maroon hover:text-slate ml-2 transition-colors underline decoration-maroon/40 underline-offset-8">Create Account</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-cream/10 relative flex items-start justify-center p-4 pt-64 pb-20">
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
                    <LoginContent />
                </Suspense>
            </motion.div>
        </div>
    );
}
