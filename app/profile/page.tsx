"use client";
import React, { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useOrderStore } from "@/store/useOrderStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
    User, Settings, Package, MapPin,
    Home, Briefcase, Plus, Trash2,
    CheckCircle2, Truck, Clock,
    Download, ChevronRight, Zap,
    ArrowLeft, LogOut, X
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArchivalInvoice from "@/components/shop/ArchivalInvoice";
import { Order } from "@/store/useOrderStore";

export default function ProfilePage() {
    const { user, updateProfile, addAddress, removeAddress, logout, setDefaultAddress } = useAuthStore();
    const { orders } = useOrderStore();
    const [activeTab, setActiveTab] = useState("orders");
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [showProtocolModal, setShowProtocolModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [selectedOrderForPrint, setSelectedOrderForPrint] = useState<Order | null>(null);
    const [newAddress, setNewAddress] = useState({
        label: 'Home' as 'Home' | 'Work' | 'Other',
        name: user?.name || '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'India',
        phone: user?.phone || ''
    });
    const router = useRouter();

    const handleUpdateProfile = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Identity updated successfully");
    };

    if (!user) return null;

    const handlePrintInvoice = (order: Order) => {
        setSelectedOrderForPrint(order);
        setTimeout(() => {
            window.print();
        }, 300);
    };

    const handleViewProtocol = (order: Order) => {
        setSelectedOrder(order);
        setShowProtocolModal(true);
    };

    const handleAddAddress = (e: React.FormEvent) => {
        e.preventDefault();
        const id = `ADDR-${Math.floor(Math.random() * 1000)}`;
        addAddress({ ...newAddress, id });
        setShowAddressModal(false);
        setNewAddress({ ...newAddress, street: '', city: '', state: '', zip: '' });
        toast.success("New destination Curated");
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-cream/20 flex items-center justify-center pt-24">
                <div className="text-center space-y-8 p-12 bg-white rounded-[3rem] shadow-2xl border border-slate/5">
                    <div className="w-20 h-20 bg-maroon/10 rounded-full flex items-center justify-center mx-auto">
                        <User className="text-maroon" size={32} />
                    </div>
                    <h1 className="text-4xl font-black uppercase tracking-widest text-slate">Authentication Required</h1>
                    <Button onClick={() => router.push('/login')} className="h-16 px-12 rounded-full bg-slate text-cream font-black uppercase tracking-widest">Login to Access Archival</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream/20 pt-48 pb-32">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Sidebar navigation */}
                    <div className="w-full lg:w-80 space-y-12">
                        <div className="bg-white rounded-[3rem] p-10 border border-slate/5 shadow-xl text-center">
                            <div className="relative w-32 h-32 mx-auto mb-8 group">
                                <div className="absolute inset-0 bg-maroon rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                                <div className="relative w-full h-full bg-slate rounded-full flex items-center justify-center text-cream text-5xl font-black shadow-inner border-4 border-white">
                                    {user.name[0]}
                                </div>
                            </div>
                            <h2 className="text-2xl font-black text-slate uppercase tracking-tight mb-2">{user.name}</h2>
                            <p className="text-[10px] font-bold text-slate/30 uppercase tracking-[0.3em]">{user.email}</p>
                            <Button onClick={() => { logout(); router.push('/'); }} variant="ghost" className="mt-8 text-maroon font-black uppercase text-[9px] tracking-widest flex items-center gap-3 mx-auto">
                                <LogOut size={12} /> Terminate Session
                            </Button>
                        </div>

                        <nav className="space-y-4">
                            {[
                                { id: 'orders', label: 'Curation History', icon: Package },
                                { id: 'settings', label: 'Archival Identity', icon: Settings },
                                { id: 'addresses', label: 'Delivery Vault', icon: MapPin }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full p-8 rounded-[2rem] flex items-center gap-6 transition-all border-2 ${activeTab === tab.id
                                        ? 'bg-slate border-slate text-cream shadow-2xl'
                                        : 'bg-white border-slate/5 text-slate/40 hover:border-slate/10 hover:text-slate'
                                        }`}
                                >
                                    <tab.icon size={20} className={activeTab === tab.id ? 'text-maroon' : 'text-inherit'} />
                                    <span className="text-xs font-black uppercase tracking-[0.2em]">{tab.label}</span>
                                    {activeTab === tab.id && <ChevronRight size={16} className="ml-auto text-maroon" />}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 bg-white rounded-[4rem] border border-slate/5 shadow-2xl p-10 md:p-20 min-h-[700px]">
                        {activeTab === 'orders' && (
                            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div>
                                    <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-6 block">Holistic Tracking</span>
                                    <h3 className="text-5xl font-body font-light uppercase text-slate tracking-tight italic">
                                        Your <span className="text-maroon not-italic font-bold">Curations</span>
                                    </h3>
                                </div>

                                <div className="space-y-8">
                                    {orders.length === 0 ? (
                                        <div className="py-32 text-center border-4 border-dashed border-slate/5 rounded-[3rem]">
                                            <Package size={64} className="mx-auto text-slate/10 mb-8" />
                                            <p className="text-slate/30 font-black uppercase tracking-widest">No archival records found</p>
                                            <Button onClick={() => router.push('/')} className="mt-8 bg-slate text-cream rounded-full px-12 h-16 uppercase font-black text-[10px] tracking-widest">Begin Selection</Button>
                                        </div>
                                    ) : (
                                        orders.map((order) => (
                                            <div key={order.id} className="group p-10 rounded-[3rem] border border-slate/5 hover:border-maroon/20 hover:shadow-2xl transition-all space-y-10">
                                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-2xl font-black text-slate uppercase tracking-tight">#{order.id}</span>
                                                            <span className="px-5 py-2 rounded-full bg-slate/5 text-maroon font-black text-[9px] uppercase tracking-widest border border-slate/10">{order.status}</span>
                                                        </div>
                                                        <p className="text-[10px] font-bold text-slate/30 uppercase tracking-widest italic">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-maroon mb-2">Final Valuation</p>
                                                        <p className="text-3xl font-black text-slate tracking-tighter">₹{order.total.toLocaleString()}</p>
                                                    </div>
                                                </div>

                                                {/* Tracking Stepper */}
                                                <div className="bg-slate/5 p-10 rounded-[2.5rem]">
                                                    <div className="flex justify-between relative">
                                                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate/10 -translate-y-1/2" />
                                                        <div
                                                            className="absolute top-1/2 left-0 h-1 bg-maroon -translate-y-1/2 transition-all duration-1000"
                                                            style={{
                                                                width: order.status === 'Confirmed' ? '0%' :
                                                                    order.status === 'Processing' ? '33.3%' :
                                                                        order.status === 'Shipped' ? '66.6%' : '100%'
                                                            }}
                                                        />
                                                        {['Confirmed', 'Processing', 'Shipped', 'Delivered'].map((step, idx) => (
                                                            <div key={idx} className="relative z-10 flex flex-col items-center">
                                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white transition-all ${['Confirmed', 'Processing', 'Shipped', 'Delivered'].indexOf(order.status) >= idx ? 'bg-maroon' : 'bg-slate/20'
                                                                    }`}>
                                                                    {['Confirmed', 'Processing', 'Shipped', 'Delivered'].indexOf(order.status) >= idx ? <CheckCircle2 size={12} className="text-cream" /> : <div className="w-1 h-1 bg-white rounded-full" />}
                                                                </div>
                                                                <span className={`text-[8px] font-black uppercase tracking-widest mt-4 ${['Confirmed', 'Processing', 'Shipped', 'Delivered'].indexOf(order.status) >= idx ? 'text-slate' : 'text-slate/30'
                                                                    }`}>{step}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                                    <Button onClick={() => handlePrintInvoice(order)} variant="outline" className="flex-1 h-16 rounded-2xl border-slate/10 font-black text-[10px] uppercase tracking-widest text-slate hover:bg-slate/5 flex items-center gap-3">
                                                        <Download size={14} /> Get Archival Invoice
                                                    </Button>
                                                    <Button onClick={() => handleViewProtocol(order)} className="flex-1 h-16 rounded-2xl bg-slate text-cream font-black text-[10px] uppercase tracking-widest hover:bg-maroon transition-all flex items-center gap-3">
                                                        View Protocol Details <ArrowLeft size={14} className="rotate-180" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div>
                                    <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-6 block">Identity Vault</span>
                                    <h3 className="text-5xl font-body font-light uppercase text-slate tracking-tight italic">
                                        Edit <span className="text-maroon not-italic font-bold">Archival Info</span>
                                    </h3>
                                </div>

                                <form onSubmit={handleUpdateProfile} className="space-y-12 max-w-2xl">
                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-slate/30 ml-4">Curator Designation</Label>
                                            <Input defaultValue={user.name} className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                        </div>
                                        <div className="space-y-4">
                                            <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-slate/30 ml-4">Secured email</Label>
                                            <Input defaultValue={user.email} className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black lowercase tracking-widest focus-visible:ring-maroon" />
                                        </div>
                                        <div className="space-y-4">
                                            <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-slate/30 ml-4">Communication line</Label>
                                            <Input defaultValue={user.phone} className="h-20 bg-slate/5 border-none rounded-3xl px-8 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full h-20 bg-maroon text-cream font-black uppercase tracking-[0.4em] rounded-[2rem] hover:bg-slate transition-all shadow-xl group">
                                        Update Protocol <Zap size={14} className="ml-4 group-hover:scale-125 transition-transform" />
                                    </Button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'addresses' && (
                            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-6 block">Logistics Grid</span>
                                        <h3 className="text-5xl font-body font-light uppercase text-slate tracking-tight italic">
                                            Delivery <span className="text-maroon not-italic font-bold">Vault</span>
                                        </h3>
                                    </div>
                                    <Button onClick={() => setShowAddressModal(true)} className="h-16 px-8 rounded-full bg-slate text-cream font-black text-[9px] uppercase tracking-widest flex items-center gap-3">
                                        <Plus size={14} /> Add Destination
                                    </Button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {user.addresses.map((addr) => (
                                        <div key={addr.id} className="p-10 rounded-[3rem] border border-slate/5 bg-slate/5 hover:bg-white hover:border-maroon/20 hover:shadow-2xl transition-all group relative">
                                            <div className="flex justify-between mb-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-4 bg-slate text-cream rounded-2xl group-hover:bg-maroon transition-colors">
                                                        {addr.label === 'Home' ? <Home size={18} /> : addr.label === 'Work' ? <Briefcase size={18} /> : <MapPin size={18} />}
                                                    </div>
                                                    <span className="text-[11px] font-black uppercase tracking-widest text-slate">{addr.label}</span>
                                                </div>
                                                <button onClick={() => { removeAddress(addr.id); toast.success("Destination purged"); }} className="p-4 rounded-xl hover:bg-red-50 text-slate/20 hover:text-red-500 transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <h4 className="text-xl font-black text-slate uppercase tracking-tight mb-4">{addr.name}</h4>
                                            <p className="text-[11px] font-bold text-slate/40 uppercase leading-relaxed tracking-widest italic">{addr.street}, {addr.city}</p>
                                            <p className="text-[11px] font-bold text-slate/40 uppercase tracking-widest mt-2">{addr.state}, {addr.zip}</p>
                                            <div className="mt-8 pt-8 border-t border-slate/5 flex items-center justify-between">
                                                <span className="text-[9px] font-black text-slate/20 uppercase tracking-[0.4em]">Primary Destination</span>
                                                <button
                                                    onClick={() => setDefaultAddress(addr.id)}
                                                    className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${addr.isDefault ? 'bg-maroon border-maroon scale-110 shadow-lg' : 'border-slate/10 hover:border-maroon/40'}`}
                                                >
                                                    {addr.isDefault && <CheckCircle2 size={12} className="text-cream" />}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Address Modal */}
            {showAddressModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-slate/40 backdrop-blur-xl" onClick={() => setShowAddressModal(false)} />
                    <div className="relative w-full max-w-2xl bg-white rounded-[3.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] p-12 overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
                        <button onClick={() => setShowAddressModal(false)} className="absolute top-8 right-8 p-4 rounded-full border border-slate/5 hover:bg-slate/5 transition-all text-slate/40 hover:text-maroon">
                            <X size={20} />
                        </button>
                        <div className="mb-12">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-4 block">Logistics Curation</span>
                            <h4 className="text-4xl font-body font-light uppercase text-slate tracking-tight italic">
                                Add <span className="text-maroon not-italic font-bold">Destination</span>
                            </h4>
                        </div>

                        <form onSubmit={handleAddAddress} className="space-y-10">
                            <div className="grid grid-cols-3 gap-4 mb-10">
                                {['Home', 'Work', 'Other'].map((label) => (
                                    <button
                                        key={label}
                                        type="button"
                                        onClick={() => setNewAddress({ ...newAddress, label: label as any })}
                                        className={`h-16 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${newAddress.label === label ? 'bg-slate border-slate text-cream shadow-xl' : 'border-slate/5 text-slate/40 hover:border-slate/10'
                                            }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Curator Name</Label>
                                    <Input required value={newAddress.name} onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} className="h-16 bg-slate/5 border-none rounded-2xl px-6 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Archival Street</Label>
                                    <Input required value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="h-16 bg-slate/5 border-none rounded-2xl px-6 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">City</Label>
                                    <Input required value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="h-16 bg-slate/5 border-none rounded-2xl px-6 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-[9px] uppercase tracking-[0.3em] font-black text-slate/30 ml-4">Postal Code</Label>
                                    <Input required value={newAddress.zip} onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })} className="h-16 bg-slate/5 border-none rounded-2xl px-6 text-xs font-black uppercase tracking-widest focus-visible:ring-maroon" />
                                </div>
                            </div>
                            <Button type="submit" className="w-full h-20 bg-maroon text-cream font-black uppercase tracking-[0.4em] rounded-[2rem] hover:bg-slate transition-all shadow-xl">
                                Finalize Destination
                            </Button>
                        </form>
                    </div>
                </div>
            )}

            {/* Protocol Detail Modal */}
            {showProtocolModal && selectedOrder && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-slate/40 backdrop-blur-xl" onClick={() => setShowProtocolModal(false)} />
                    <div className="relative w-full max-w-4xl bg-white rounded-[3.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] p-12 overflow-hidden animate-in slide-in-from-bottom-8 duration-500 overflow-y-auto max-h-[90vh]">
                        <button onClick={() => setShowProtocolModal(false)} className="absolute top-8 right-8 p-4 rounded-full border border-slate/5 hover:bg-slate/5 transition-all text-slate/40 hover:text-maroon">
                            <X size={20} />
                        </button>
                        <div className="mb-12">
                            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[11px] mb-4 block">Curation Protocol</span>
                            <h4 className="text-4xl font-body font-light uppercase text-slate tracking-tight italic">
                                Selection <span className="text-maroon not-italic font-bold">Details</span>
                            </h4>
                        </div>

                        <div className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-slate/5 pb-12">
                                <div className="space-y-4">
                                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate/30">Authentication ID</h5>
                                    <p className="text-2xl font-black text-slate uppercase">#{selectedOrder.id}</p>
                                </div>
                                <div className="space-y-4">
                                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate/30">Curation Date</h5>
                                    <p className="text-2xl font-black text-slate uppercase italic">{new Date(selectedOrder.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <h5 className="text-[10px] font-black uppercase tracking-widest text-slate/30">Selection Items</h5>
                                <div className="space-y-4">
                                    {selectedOrder.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-6 bg-slate/5 rounded-2xl border border-slate/5">
                                            <div>
                                                <p className="font-black text-xs uppercase tracking-tight">{item.name}</p>
                                                <p className="text-[9px] font-bold text-slate/30 uppercase tracking-widest">Scale: {item.selectedSize} | Qty: {item.quantity}</p>
                                            </div>
                                            <p className="font-black text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="p-6 bg-maroon/5 rounded-2xl border border-maroon/10">
                                    <h5 className="text-[9px] font-black uppercase tracking-widest text-maroon mb-2">Protocol Status</h5>
                                    <p className="text-xs font-black uppercase tracking-tight">{selectedOrder.status}</p>
                                </div>
                                <div className="p-6 bg-slate/5 rounded-2xl border border-slate/10">
                                    <h5 className="text-[9px] font-black uppercase tracking-widest text-slate/30 mb-2">Payment Protocol</h5>
                                    <p className="text-xs font-black uppercase tracking-tight text-slate">{selectedOrder.paymentMethod} - {selectedOrder.paymentStatus}</p>
                                </div>
                                <div className="p-6 bg-slate/5 rounded-2xl border border-slate/10">
                                    <h5 className="text-[9px] font-black uppercase tracking-widest text-slate/30 mb-2">Total Valuation</h5>
                                    <p className="text-lg font-black tracking-tighter text-slate">₹{selectedOrder.total.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-slate/5 flex gap-4">
                            <Button onClick={() => handlePrintInvoice(selectedOrder)} variant="outline" className="flex-1 h-16 rounded-2xl border-slate/10 font-black text-[10px] uppercase tracking-widest text-slate hover:bg-slate/5">
                                Download Protocol Documentation
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Global Printable Invoice */}
            {selectedOrderForPrint && (
                <ArchivalInvoice order={selectedOrderForPrint} />
            )}
        </div>
    );
}
