"use client";
import React, { useState, useEffect, Suspense } from "react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { useOrderStore, Order } from "@/store/useOrderStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
    User, Package, MapPin,
    Home, Briefcase, Plus, Trash2,
    CheckCircle2, ChevronRight, Zap,
    ArrowLeft, LogOut, X, Shield, Fingerprint,
    Box, Loader2, Lock, KeyRound, Sparkles,
    RefreshCcw, ArrowRight
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArchivalInvoice from "@/components/shop/ArchivalInvoice";
import OrderTrackingTimeline from "@/components/shop/OrderTrackingTimeline";
import ProfileSkeleton from "@/components/profile/ProfileSkeleton";
import { motion } from "framer-motion";
import { LoginContent } from "@/app/(auth)/login/page";
import { SignupContent } from "@/app/(auth)/signup/page";
import { useLanguageStore } from "@/store/useLanguageStore";
import OTPInput from "@/components/ui/otp-input";
import { useChatStore } from "@/store/useChatStore";

import LocationPickerWrapper from "@/components/profile/LocationPickerWrapper";
import { BackButton } from "@/components/global/BackButton";

export default function ProfilePage() {
    const { user, updateProfile, addAddress, removeAddress, logout, setDefaultAddress } = useAuthStore();
    const { orders } = useOrderStore();
    const { t } = useLanguageStore();
    const [activeTab, setActiveTab] = useState<"orders" | "settings" | "addresses" | "returns">("orders");
    const [authView, setAuthView] = useState<"login" | "signup">("login");
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [selectedOrderForPrint, setSelectedOrderForPrint] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [newAddress, setNewAddress] = useState({
        label: 'Home' as 'Home' | 'Work' | 'Other',
        name: user?.name || '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'India',
        phone: user?.phone || '',
        landmark: '',
        flatNo: '',
        floorNo: '',
        coordinates: { lat: 20.5937, lng: 78.9629 } // Default India center
    });

    // Password Change State
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordStep, setPasswordStep] = useState<"otp" | "newPassword">("otp");
    const [passwordData, setPasswordData] = useState({ newPassword: "", confirmPassword: "" });
    const [otpLoading, setOtpLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleUpdateProfile = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const phone = formData.get("phone") as string;
        const dob = formData.get("dob") as string;
        const gender = formData.get("gender") as any;

        if (name && email) {
            updateProfile({ name, email, phone, dob, gender });
            toast.success("Identity Updated", {
                description: "Your digital person has been modified."
            });
        }
    };

    const handlePrintInvoice = (order: Order) => {
        setSelectedOrderForPrint(order);
        setTimeout(() => {
            const button = document.getElementById(`invoice-generator-${order.id}`);
            if (button) {
                button.click();
            }
        }, 100);
    };

    const handleViewDetails = (order: Order) => {
        setSelectedOrder(order);
        setShowDetailsModal(true);
    };

    const handleAddAddress = (e: React.FormEvent) => {
        e.preventDefault();
        const id = `ADDR-${Math.floor(Math.random() * 1000)}`;
        addAddress({ ...newAddress, id });
        setShowAddressModal(false);
        setNewAddress({
            ...newAddress,
            name: user?.name || '',
            phone: user?.phone || '',
            street: '',
            city: '',
            state: '',
            zip: '',
            landmark: '',
            flatNo: '',
            floorNo: '',
            coordinates: { lat: 20.5937, lng: 78.9629 }
        });
        toast.success("Address added successfully");
    };

    const handleLocationSelect = (location: any) => {
        setNewAddress(prev => ({
            ...prev,
            street: location.address.street || prev.street,
            city: location.address.city || prev.city,
            state: location.address.state || prev.state,
            zip: location.address.zip || prev.zip,
            country: location.address.country || prev.country,
            landmark: location.address.landmark || prev.landmark,
            flatNo: location.address.apartmentName || prev.flatNo, // Auto-fill Apartment Name if available
            coordinates: { lat: location.lat, lng: location.lng }
        }));
    };

    const handleInitiatePasswordChange = async () => {
        if (!user) return;
        setOtpLoading(true);
        const success = await useAuthStore.getState().sendOtp(user.email);
        if (success) {
            setPasswordStep("otp");
            setShowPasswordModal(true);
        }
        setOtpLoading(false);
    };

    const handleVerifyPasswordOtp = async (code: string) => {
        setOtpLoading(true);
        const isValid = await useAuthStore.getState().verifyOtp(code);
        if (isValid) {
            setPasswordStep("newPassword");
            toast.success("Security verified. Please enter new vault key.");
        } else {
            toast.error("Invalid Code");
        }
        setOtpLoading(false);
    };

    const handleSaveNewPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(passwordData.newPassword)) {
            toast.error("Password must be 8+ chars with 1 Upper, 1 lower, 1 number, 1 symbol");
            return;
        }

        setOtpLoading(true);
        const success = await useAuthStore.getState().changePassword("mock-old-pass", passwordData.newPassword);
        if (success) {
            setShowPasswordModal(false);
            setPasswordData({ newPassword: "", confirmPassword: "" });
            setPasswordStep("otp");
        }
        setOtpLoading(false);
    };

    if (!user) {
        return (
            <div className="h-screen bg-cream/10 relative overflow-hidden flex flex-col items-center justify-center p-6">
                {/* Login/Signup Placeholder - Keeping existing logic but full height centered */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <div className="relative z-10 w-full max-w-lg mb-8 flex justify-center">
                    <div className="inline-flex bg-slate/5 backdrop-blur-xl p-2 rounded-full border border-slate/10 shadow-xl">
                        <button
                            onClick={() => setAuthView("login")}
                            className={cn(
                                "px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500",
                                authView === "login" ? "bg-slate text-cream shadow-md" : "text-slate/40 hover:text-slate"
                            )}
                        >
                            Verify Identity
                        </button>
                        <button
                            onClick={() => setAuthView("signup")}
                            className={cn(
                                "px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500",
                                authView === "signup" ? "bg-slate text-cream shadow-md" : "text-slate/40 hover:text-slate"
                            )}
                        >
                            Create Protocol
                        </button>
                    </div>
                </div>

                <motion.div
                    key={authView}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="w-full flex justify-center max-h-[80vh] overflow-y-auto" // Added scroll for mobile constraint if needed
                >
                    <Suspense fallback={<Loader2 className="w-10 h-10 text-maroon animate-spin" />}>
                        {authView === "login" ? <LoginContent /> : <SignupContent />}
                    </Suspense>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="h-screen bg-cream/10 pt-24 pb-6 overflow-hidden flex flex-col">
            <div className="container mx-auto px-4 lg:px-8 max-w-[1400px] h-full flex-1 min-h-0">
                {isLoading ? (
                    <ProfileSkeleton />
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                        {/* Sidebar */}
                        <div className="lg:col-span-3 flex flex-col gap-4 h-full">
                            {/* Profile Card */}
                            <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-6 border border-white/40 shadow-xl text-center relative overflow-hidden flex-shrink-0">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-maroon/20 to-transparent" />
                                <div className="relative w-24 h-24 mx-auto mb-4">
                                    <div className="absolute inset-0 bg-maroon rounded-full blur-2xl opacity-10" />
                                    <div className="relative w-full h-full bg-slate rounded-full flex items-center justify-center text-cream text-4xl font-black shadow-lg border-4 border-white">
                                        {user.name[0]}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 bg-gold text-maroon p-2 rounded-full shadow-md border-2 border-white">
                                        <Shield size={12} />
                                    </div>
                                </div>
                                <h2 className="text-xl font-black text-slate uppercase tracking-tight truncate">{user.name}</h2>
                                <p className="text-[9px] font-bold text-maroon uppercase tracking-[0.3em] flex items-center justify-center gap-2 mt-1">
                                    <Fingerprint size={10} /> Verified Member
                                </p>
                            </div>

                            {/* Navigation */}
                            <nav className="flex-1 bg-white/30 backdrop-blur-xl rounded-[2.5rem] p-4 border border-white/30 shadow-lg flex flex-col gap-2 overflow-y-auto">
                                {[
                                    { id: 'orders', label: t('profile_orders'), icon: Box },
                                    { id: 'returns', label: t('profile_returns'), icon: RefreshCcw },
                                    { id: 'settings', label: t('profile_settings'), icon: Fingerprint },
                                    { id: 'addresses', label: t('profile_addresses'), icon: MapPin }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={cn(
                                            "group w-full p-4 rounded-[2rem] flex items-center gap-4 transition-all duration-300",
                                            activeTab === tab.id
                                                ? "bg-slate text-cream shadow-md"
                                                : "text-slate/50 hover:bg-white/40 hover:text-slate"
                                        )}
                                    >
                                        <div className={cn(
                                            "p-2 rounded-xl transition-all duration-300",
                                            activeTab === tab.id ? "bg-white/10 text-cream" : "bg-slate/5 text-slate/40 group-hover:bg-maroon/10 group-hover:text-maroon"
                                        )}>
                                            <tab.icon size={18} />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-left flex-1">{tab.label}</span>
                                        {activeTab === tab.id && <ChevronRight size={14} className="text-maroon" />}
                                    </button>
                                ))}

                                {/* Concierge Access Button */}
                                <button
                                    onClick={() => useChatStore.getState().setIsOpen(true)}
                                    className="w-full p-4 rounded-[2rem] flex items-center gap-4 transition-all duration-300 bg-gold/10 hover:bg-gold/20 text-maroon border border-gold/20 mt-2"
                                >
                                    <div className="p-2 rounded-xl bg-gold/20 text-maroon">
                                        <Sparkles size={18} />
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Talk to Expert</span>
                                        <span className="text-[8px] font-bold opacity-60 uppercase tracking-widest">Open Chat</span>
                                    </div>
                                    <ChevronRight size={14} className="ml-auto" />
                                </button>
                            </nav>

                            {/* Vault Status Card Removed as per user request */}

                            <Button onClick={() => { logout(); router.push('/'); }} variant="ghost" className="h-14 rounded-[2rem] border border-maroon/10 text-maroon font-black uppercase text-[9px] tracking-[0.3em] flex items-center gap-3 hover:bg-maroon hover:text-white transition-all bg-white/40">
                                <LogOut size={14} /> {t('profile_logout')}
                            </Button>
                        </div>

                        {/* Main Content Area */}
                        <div className="lg:col-span-9 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white/40 shadow-2xl overflow-hidden relative flex flex-col h-full">
                            {/* Header */}
                            <div className="p-8 pb-4 border-b border-white/20 flex-shrink-0">
                                <BackButton className="mb-6" />
                                <span className="text-maroon font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">
                                    {activeTab === 'orders' ? 'Track Orders' : activeTab === 'settings' ? 'Profile Details' : activeTab === 'returns' ? 'Returns Portal' : 'My Hub'}
                                </span>
                                <h3 className="text-3xl font-body font-light uppercase text-slate tracking-tight italic">
                                    {activeTab === 'orders' ? 'Your' : activeTab === 'settings' ? 'Edit' : activeTab === 'returns' ? 'Initiate' : 'My'} <span className="text-maroon not-italic font-bold">
                                        {activeTab === 'orders' ? 'Orders' : activeTab === 'settings' ? 'Info' : activeTab === 'returns' ? 'Returns' : 'Addresses'}
                                    </span>
                                </h3>
                                <p className="text-xs text-slate/40 font-bold uppercase tracking-widest mt-2">
                                    {activeTab === 'settings' && 'Manage your personal profile'}
                                    {activeTab === 'orders' && 'Track your order history'}
                                    {activeTab === 'addresses' && 'Manage shipping addresses'}
                                    {activeTab === 'returns' && 'Submit a return request within 7 days'}
                                </p>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto p-8 pt-4 custom-scrollbar">
                                {activeTab === 'orders' && (
                                    <div className="space-y-4">
                                        {orders.length === 0 ? (
                                            <div className="h-full flex flex-col items-center justify-center p-10 text-center border-2 border-dashed border-slate/10 rounded-[2rem]">
                                                <Box size={40} className="text-slate/20 mb-4" />
                                                <p className="text-slate/40 text-[10px] font-black uppercase tracking-widest">No active orders</p>
                                                <Button onClick={() => router.push('/')} variant="link" className="text-maroon text-xs mt-2 underline">Start Shopping</Button>
                                            </div>
                                        ) : (
                                            orders.map((order) => (
                                                <div key={order.id} onClick={() => handleViewDetails(order)} className="group cursor-pointer p-4 rounded-[2rem] bg-white/40 border border-white/40 hover:border-maroon/20 hover:bg-white/60 transition-all flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-slate text-cream rounded-2xl flex items-center justify-center font-black text-[9px] shadow-md">
                                                            #{order.id.slice(-3)}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="text-[10px] font-black text-slate uppercase">{order.status}</span>
                                                                <span className="text-[8px] font-bold text-slate/30 uppercase tracking-widest">{new Date(order.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                                                            </div>
                                                            <div className="flex -space-x-2">
                                                                {order.items.slice(0, 3).map((item, i) => (
                                                                    <div key={i} className="w-6 h-6 rounded-full border border-white relative overflow-hidden bg-slate/5">
                                                                        <Image src={item.image || "/placeholder.jpg"} alt={item.name} fill className="object-cover" />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-[11px] font-black text-slate">₹{order.total.toLocaleString()}</p>
                                                        <span className="text-[8px] text-maroon font-bold uppercase tracking-widest group-hover:underline">View Details</span>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}

                                {activeTab === 'settings' && (
                                    <div className="max-w-3xl space-y-8">
                                        <form onSubmit={handleUpdateProfile} className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Full Name <span className="text-maroon">*</span></Label>
                                                    <Input required name="name" defaultValue={user.name} className="h-12 bg-white/60 border-white/40 rounded-2xl px-4 text-xs font-bold uppercase tracking-wide focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Email <span className="text-maroon">*</span></Label>
                                                    <Input required type="email" name="email" defaultValue={user.email} className="h-12 bg-white/60 border-white/40 rounded-2xl px-4 text-xs font-bold lowercase tracking-wide focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Phone <span className="text-maroon">*</span></Label>
                                                    <Input required type="tel" name="phone" defaultValue={user.phone} className="h-12 bg-white/60 border-white/40 rounded-2xl px-4 text-xs font-bold uppercase tracking-wide focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Date of Birth</Label>
                                                    <Input type="date" name="dob" defaultValue={user.dob} className="h-12 bg-white/60 border-white/40 rounded-2xl px-4 text-xs font-bold uppercase tracking-wide focus-visible:ring-maroon" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Gender</Label>
                                                    <select name="gender" defaultValue={user.gender} className="w-full h-12 bg-white/60 border border-white/40 rounded-2xl px-4 text-xs font-bold uppercase tracking-wide focus-visible:ring-maroon focus:outline-none text-slate-800">
                                                        <option value="">Select Gender</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Other">Other</option>
                                                        <option value="Prefer not to say">Prefer not to say</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <Button type="submit" className="w-full h-14 bg-slate text-cream rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-maroon transition-all shadow-lg">
                                                Save Identity
                                            </Button>
                                        </form>

                                        <div className="pt-6 border-t border-white/20">
                                            <div className="p-4 rounded-[2rem] bg-maroon/5 border border-maroon/10 flex items-center justify-between gap-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-maroon text-white flex items-center justify-center shadow-md">
                                                        <Lock size={16} />
                                                    </div>
                                                    <div>
                                                        <h5 className="text-sm font-black uppercase text-slate tracking-tight">Vault Key</h5>
                                                        <p className="text-[9px] uppercase tracking-widest text-slate/40">Secured</p>
                                                    </div>
                                                </div>
                                                <Button onClick={handleInitiatePasswordChange} size="sm" variant="outline" className="h-10 rounded-xl text-[9px] uppercase font-bold tracking-widest border-maroon/20 text-maroon hover:bg-maroon hover:text-white">
                                                    Change
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'addresses' && (
                                    <div className="space-y-6">
                                        <Button
                                            onClick={() => {
                                                setNewAddress({
                                                    label: 'Home',
                                                    name: user?.name || '',
                                                    phone: user?.phone || '',
                                                    street: '',
                                                    city: '',
                                                    state: '',
                                                    zip: '',
                                                    country: 'India',
                                                    landmark: '',
                                                    flatNo: '',
                                                    floorNo: '',
                                                    coordinates: { lat: 20.5937, lng: 78.9629 }
                                                });
                                                setShowAddressModal(true);
                                            }}
                                            variant="ghost"
                                            className="w-full h-12 rounded-[1.5rem] border-2 border-dashed border-slate/10 text-slate/40 bg-transparent font-black uppercase tracking-widest text-[9px] hover:bg-slate/5 hover:text-slate transition-all"
                                        >
                                            <Plus size={14} className="mr-2" /> Add New Address
                                        </Button>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {user.addresses.map((addr) => (
                                                <div key={addr.id} className="p-5 rounded-[2rem] bg-white/40 border border-white/40 relative group hover:shadow-lg transition-all">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="p-2 bg-slate text-cream rounded-lg">
                                                                {addr.label === 'Home' ? <Home size={12} /> : addr.label === 'Work' ? <Briefcase size={12} /> : <MapPin size={12} />}
                                                            </div>
                                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate">{addr.label}</span>
                                                        </div>
                                                        <button onClick={() => removeAddress(addr.id)} className="text-slate/40 hover:text-maroon transition-colors p-1 hover:bg-maroon/5 rounded-full"><Trash2 size={14} /></button>
                                                    </div>
                                                    <div className="mb-4">
                                                        <p className="text-sm font-black text-slate uppercase truncate">{addr.name}</p>
                                                        <p className="text-[10px] text-slate/50 font-bold uppercase truncate">{addr.flatNo ? `${addr.flatNo}, ` : ''}{addr.street}, {addr.city}</p>
                                                        <p className="text-[10px] text-slate/50 font-bold uppercase truncate">{addr.landmark ? `Near ${addr.landmark}, ` : ''}{addr.zip}</p>
                                                    </div>
                                                    <div className="flex items-center justify-between pt-3 border-t border-slate/10">
                                                        {addr.isDefault ?
                                                            <span className="text-[9px] font-black text-maroon uppercase tracking-widest flex items-center gap-1"><CheckCircle2 size={10} /> Default Address</span>
                                                            : <span className="text-[9px] font-bold text-slate/40 uppercase tracking-widest">Set as Default</span>
                                                        }
                                                        <button
                                                            onClick={() => setDefaultAddress(addr.id)}
                                                            className={cn(
                                                                "w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center",
                                                                addr.isDefault ? "bg-maroon border-maroon text-white" : "border-slate/30 text-transparent hover:border-maroon hover:text-maroon/20"
                                                            )}
                                                        >
                                                            <CheckCircle2 size={12} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'returns' && (
                                    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 p-10 animate__animated animate__fadeIn">
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-maroon rounded-full blur-3xl opacity-5 animate-pulse" />
                                            <div className="relative w-32 h-32 bg-slate rounded-[2.5rem] flex items-center justify-center text-cream shadow-2xl">
                                                <RefreshCcw size={48} className="animate__animated animate__rotateIn" />
                                            </div>
                                        </div>
                                        <div className="max-w-md space-y-4">
                                            <h4 className="text-2xl font-black uppercase text-slate tracking-tight">Need to return something?</h4>
                                            <p className="text-sm font-bold text-slate/40 uppercase tracking-widest leading-relaxed">
                                                Our returns portal allows you to easily check your order eligibility and initiate a return request.
                                            </p>
                                        </div>
                                        <Button
                                            onClick={() => router.push('/returns')}
                                            className="h-14 px-10 bg-maroon text-cream rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-slate transition-all shadow-xl flex items-center gap-4 group"
                                        >
                                            Enter Returns Portal <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                        <div className="pt-8 grid grid-cols-2 gap-4 w-full max-w-lg">
                                            <div className="p-4 rounded-2xl bg-slate/5 border border-slate/5 text-left">
                                                <p className="text-[10px] font-black text-slate uppercase mb-1">Window</p>
                                                <p className="text-[9px] text-slate/40 font-bold uppercase tracking-widest leading-normal">7 Days from the date of delivery.</p>
                                            </div>
                                            <div className="p-4 rounded-2xl bg-slate/5 border border-slate/5 text-left">
                                                <p className="text-[10px] font-black text-slate uppercase mb-1">Condition</p>
                                                <p className="text-[9px] text-slate/40 font-bold uppercase tracking-widest leading-normal">Unworn and in original packaging.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Modals - Fixed visibility */}
                {showAddressModal && (
                    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
                        <div className="absolute inset-0 bg-slate/90 backdrop-blur-xl" onClick={() => setShowAddressModal(false)} />
                        <div className="relative w-full max-w-5xl bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 sm:zoom-in duration-500 max-h-[85vh] flex flex-col mt-10 sm:mt-0">
                            <div className="p-6 border-b border-slate/5 flex justify-between items-center bg-white z-10 shrink-0">
                                <div>
                                    <span className="text-maroon font-black tracking-[0.3em] uppercase text-[9px] block mb-1">New Destination</span>
                                    <h4 className="text-2xl font-black uppercase text-slate tracking-tight">Add Address</h4>
                                </div>
                                <button onClick={() => setShowAddressModal(false)} className="p-2 rounded-full hover:bg-slate hover:text-white text-slate/40 transition-all border border-transparent hover:border-slate/10">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="overflow-y-auto p-6 custom-scrollbar bg-slate/5">
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                    {/* Left Column: Map & Location */}
                                    <div className="lg:col-span-5 space-y-6">
                                        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate/5">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-8 h-8 rounded-full bg-maroon/10 text-maroon flex items-center justify-center">
                                                    <MapPin size={16} />
                                                </div>
                                                <h5 className="text-sm font-black uppercase text-slate tracking-tight">Pin Location</h5>
                                            </div>
                                            <LocationPickerWrapper
                                                onLocationSelect={handleLocationSelect}
                                                initialLat={newAddress.coordinates?.lat}
                                                initialLng={newAddress.coordinates?.lng}
                                            />
                                            <p className="text-[10px] text-slate/40 font-bold mt-3 text-center">
                                                Tap map or drag pin to adjust
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right Column: Address Details Form */}
                                    <div className="lg:col-span-7">
                                        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate/5 h-full">
                                            <form onSubmit={handleAddAddress} className="space-y-5">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-8 h-8 rounded-full bg-slate/10 text-slate flex items-center justify-center">
                                                        <User size={16} />
                                                    </div>
                                                    <h5 className="text-sm font-black uppercase text-slate tracking-tight">Delivery Details</h5>
                                                </div>

                                                <div className="grid grid-cols-3 gap-3 mb-2">
                                                    {['Home', 'Work', 'Other'].map((tab: any) => (
                                                        <button
                                                            type="button"
                                                            key={tab}
                                                            onClick={() => setNewAddress({ ...newAddress, label: tab })}
                                                            className={cn(
                                                                "h-12 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] border transition-all duration-300",
                                                                newAddress.label === tab
                                                                    ? "bg-slate text-white border-slate shadow-lg transform scale-[1.02]"
                                                                    : "bg-white border-slate/10 text-slate/40 hover:border-slate/30"
                                                            )}
                                                        >
                                                            {tab}
                                                        </button>
                                                    ))}
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Receiver Name <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="Harsh..." value={newAddress.name} onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Receiver Phone <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="98765..." value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>

                                                    {/* New Fields: Flat/Floor */}
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Flat / Room No <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="101, A-Wing..." value={newAddress.flatNo} onChange={(e) => setNewAddress({ ...newAddress, flatNo: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Floor No <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="1st Floor..." value={newAddress.floorNo} onChange={(e) => setNewAddress({ ...newAddress, floorNo: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>

                                                    <div className="space-y-2 md:col-span-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Street / Area <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="Building, Street..." value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">City <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="Mumbai..." value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>

                                                    {/* Landmark is Optional */}
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Landmark</Label>
                                                        <Input placeholder="Near..." value={newAddress.landmark} onChange={(e) => setNewAddress({ ...newAddress, landmark: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">State <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="Maharashtra..." value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label className="text-[9px] uppercase tracking-widest font-black text-slate/40 ml-3">Zip Code <span className="text-maroon">*</span></Label>
                                                        <Input required placeholder="400001..." value={newAddress.zip} onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })} className="h-12 bg-slate/5 border-transparent rounded-2xl px-4 text-xs font-bold text-slate-800 placeholder:text-slate/30 focus:bg-white focus:border-maroon/20 focus:ring-0 transition-all uppercase" />
                                                    </div>
                                                </div>

                                                <div className="pt-4">
                                                    <Button type="submit" className="w-full h-14 rounded-2xl bg-slate text-cream hover:bg-maroon hover:text-white font-black uppercase text-[11px] tracking-[0.2em] shadow-xl transition-all duration-500">
                                                        Save Destination <ChevronRight className="ml-2 w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Order Modal */}
                {showDetailsModal && selectedOrder && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                        <div className="absolute inset-0 bg-slate/60 backdrop-blur-xl" onClick={() => setShowDetailsModal(false)} />
                        <div className="relative w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl p-8 max-h-[85vh] overflow-hidden flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <span className="text-maroon font-black tracking-widest uppercase text-[10px]">Order Details</span>
                                    <h4 className="text-2xl font-black uppercase text-slate">#{selectedOrder.id}</h4>
                                </div>
                                <button onClick={() => setShowDetailsModal(false)}><X size={20} className="text-slate/40" /></button>
                            </div>

                            <div className="overflow-y-auto flex-1 pr-2 space-y-6">
                                <div className="space-y-4">
                                    {selectedOrder.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 bg-slate/5 rounded-2xl">
                                            <div>
                                                <p className="font-black text-xs uppercase text-slate">{item.name}</p>
                                                <p className="text-[9px] font-bold text-slate/40 uppercase tracking-widest">Size: {item.selectedSize} | Qty: {item.quantity}</p>
                                            </div>
                                            <p className="font-black text-xs">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Tracking Timeline */}
                                <div className="py-8 border-y border-slate/5">
                                    <OrderTrackingTimeline
                                        currentStatus={selectedOrder.status}
                                        statusHistory={selectedOrder.statusHistory}
                                        expectedDeliveryDate={selectedOrder.expectedDeliveryDate}
                                    />
                                </div>

                                <div className="p-6 rounded-[2rem] border-2 border-slate text-slate flex justify-between items-center mt-8">
                                    <div>
                                        <p className="text-[9px] text-slate/60 font-black uppercase tracking-widest mb-1">Status</p>
                                        <p className="text-base font-black uppercase tracking-tight">{selectedOrder.status}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[9px] text-slate/60 font-black uppercase tracking-widest mb-1">Total</p>
                                        <p className="text-2xl font-black tracking-tighter">₹{selectedOrder.total.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-slate/5">
                                <Button onClick={() => handlePrintInvoice(selectedOrder)} variant="outline" className="w-full h-12 rounded-xl text-[10px] uppercase font-black tracking-widest border-slate/10 hover:bg-slate hover:text-white">Download Invoice</Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Password Modal */}
                {showPasswordModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                        <div className="absolute inset-0 bg-slate/90 backdrop-blur-xl" onClick={() => setShowPasswordModal(false)} />
                        <div className="relative w-full max-w-md bg-white rounded-[3rem] shadow-2xl p-8 animate-in zoom-in duration-500">
                            <button onClick={() => setShowPasswordModal(false)} className="absolute top-6 right-6"><X size={20} className="text-slate/40" /></button>
                            <h4 className="text-xl font-black uppercase text-center mb-6">{passwordStep === "otp" ? "Verify Code" : "New Password"}</h4>
                            {passwordStep === "otp" ? (
                                <div className="space-y-6">
                                    <OTPInput length={6} onComplete={handleVerifyPasswordOtp} />
                                    {otpLoading && <div className="flex justify-center"><Loader2 className="animate-spin text-maroon" /></div>}
                                </div>
                            ) : (
                                <form onSubmit={handleSaveNewPassword} className="space-y-4">
                                    <Input type="password" placeholder="New Password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} className="h-12 bg-slate/5 border-none rounded-xl px-4" />
                                    <Input type="password" placeholder="Confirm Password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} className="h-12 bg-slate/5 border-none rounded-xl px-4" />
                                    <Button type="submit" disabled={otpLoading} className="w-full h-12 bg-maroon text-white rounded-xl uppercase font-black text-[10px] hover:bg-slate">Update</Button>
                                </form>
                            )}
                        </div>
                    </div>
                )}

                {/* Global Printable Invoice */}
                {selectedOrderForPrint && (
                    <ArchivalInvoice order={selectedOrderForPrint} />
                )}
            </div>
        </div >
    );
}
