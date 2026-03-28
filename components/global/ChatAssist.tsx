"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, Box, User, Heart, ShoppingBag, Truck, Info, ChevronRight, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/useAuthStore";
import { useOrderStore } from "@/store/useOrderStore";
import { MOCK_PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { analyzeProductRequest, ChatResponse } from "@/lib/chat-intelligence";

interface Message {
    id: string;
    type: "ai" | "user";
    content: string;
    products?: any[];
    timestamp: Date;
}
const NOTIFICATION_VARIANTS = [
    { title: "Need Styling Help?", desc: "I can find the perfect item for you." },
    { title: "New Collection?", desc: "Discover new oversized silhouettes in our latest drop." },
    { title: "Profile Refinement?", desc: "Let me assist in selecting your next piece." },
    { title: "Shipping Inquiry?", desc: "I can track your order's progress through the grid." }
];

import { useChatStore } from "@/store/useChatStore";

export default function ChatAssist() {
    const { isOpen, setIsOpen } = useChatStore();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [showAskPopup, setShowAskPopup] = useState(false);
    const { user } = useAuthStore();
    const { orders } = useOrderStore();
    const scrollRef = useRef<HTMLDivElement>(null);

    // Ask Anything Popup Cycle
    useEffect(() => {
        if (isOpen) {
            setShowAskPopup(false);
            return;
        }

        // Initial delay before starting the cycle
        const initialTimer = setTimeout(() => {
            setShowAskPopup(true);

            // Hide after 3 seconds
            const hideTimer = setTimeout(() => {
                setShowAskPopup(false);
            }, 3000);

            return () => clearTimeout(hideTimer);
        }, 2000);

        // Loop: every 33 seconds (30s hidden + 3s visible approx, but easier to just trigger "show" every 33s)
        const interval = setInterval(() => {
            setShowAskPopup(true);

            // Hide after 3 seconds
            setTimeout(() => {
                setShowAskPopup(false);
            }, 3000);
        }, 33000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(interval);
        };
    }, [isOpen]);

    // ... existing logic ...


    useEffect(() => {
        if (messages.length <= 1) { // Only if just the system start
            const welcome = user
                ? `Hello ${user.name}, how can I help you today?`
                : "Hello there, how can I help you explore the UNIQUE Archive today?";

            setMessages([{
                id: "initial",
                type: "ai",
                content: welcome,
                timestamp: new Date()
            }]);
        }
    }, [user]);

    // Periodic Notifications (Golden Snackbar style)
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) {
                const variant = NOTIFICATION_VARIANTS[Math.floor(Math.random() * NOTIFICATION_VARIANTS.length)];
                toast.custom((t) => (
                    <div className="bg-[#0a0a0a] backdrop-blur-md p-5 rounded-2xl shadow-xl relative flex flex-col gap-3 min-w-[320px] border border-white/5 group">

                        <div className="flex justify-between items-start relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate/10 flex items-center justify-center text-gold/80">
                                    <Sparkles size={14} />
                                </div>
                                <h4 className="font-bold uppercase tracking-[0.15em] text-[10px] text-slate-200">{variant.title}</h4>
                            </div>
                            <button
                                onClick={() => toast.dismiss(t)}
                                className="text-slate-500 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <p className="text-[11px] font-medium text-slate-400 leading-relaxed pl-1">
                            {variant.desc}
                        </p>

                        <div className="flex justify-end pt-1">
                            <Button
                                onClick={() => {
                                    setIsOpen(true);
                                    toast.dismiss(t);
                                }}
                                variant="ghost"
                                className="h-8 text-[10px] font-black uppercase tracking-[0.2em] text-gold hover:text-gold/80 hover:bg-gold/5 rounded-lg transition-all px-4"
                            >
                                Open Chat
                            </Button>
                        </div>
                    </div>
                ), { duration: 8000 });

            }
        }, 8000);
        return () => clearTimeout(timer);
    }, [isOpen]);

    // Scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const QUICK_ACTIONS = [
        { label: "Style Help", icon: <Sparkles size={12} />, query: "I can find the perfect item for you." },
        { label: "New Arrivals", icon: <Box size={12} />, query: "Show me new arrivals" },
        { label: "Track Order", icon: <Truck size={12} />, query: "Where is my delivery?" },
        { label: "Classic Hoodies", icon: <Box size={12} />, query: "Suggest some hoodies" },
    ];

    const analyzeIntent = (query: string, context?: any): ChatResponse => {
        const q = query.toLowerCase();

        // Check if query contains an order ID (format: ARC-XXXXX)
        const orderIdMatch = query.match(/ARC-[A-Z0-9]+/i);
        if (orderIdMatch) {
            const orderId = orderIdMatch[0].toUpperCase();
            const order = orders.find(o => o.id === orderId);

            if (order) {
                // Format expected delivery date
                const formatDate = (dateStr: string) => {
                    try {
                        const date = new Date(dateStr);
                        if (isNaN(date.getTime())) return 'being calculated';
                        return date.toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        });
                    } catch {
                        return 'being calculated';
                    }
                };

                // Get current location from latest status
                const latestStatus = order.statusHistory[order.statusHistory.length - 1];
                const location = latestStatus?.location || 'In transit';

                return {
                    type: "status",
                    content: `Order ${orderId} Tracking:\n\n📦 Status: ${order.status}\n📍 Location: ${location}\n📅 Expected Delivery: ${formatDate(order.expectedDeliveryDate)}\n\nYour order is progressing smoothly. Visit Profile > Orders for complete tracking timeline.`
                };
            } else {
                return {
                    type: "info",
                    content: `Order ${orderId} not found in your account. Please verify the order ID or check your orders page.`
                };
            }
        }

        // 1. Check for specific utility commands first
        if (q.includes("order") || q.includes("delivery") || q.includes("track") || q.includes("shipping")) {
            if (!user) return { type: "info", content: "Access Denied. Please authenticate to view delivery details." };
            if (orders.length === 0) return { type: "info", content: "No active orders found in your account. Ready to begin shopping?" };

            const latest = orders[0];
            const formatDate = (dateStr: string) => {
                try {
                    const date = new Date(dateStr);
                    if (isNaN(date.getTime())) return 'being calculated';
                    return date.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long'
                    });
                } catch {
                    return 'being calculated';
                }
            };

            return {
                type: "status",
                content: `Your most recent order ${latest.id} is ${latest.status}.\n\nExpected delivery: ${formatDate(latest.expectedDeliveryDate)}\n\nSend me your order ID (e.g., ${latest.id}) for detailed tracking.`
            };
        }

        if (q.includes("return") || q.includes("refund") || q.includes("exchange")) {
            return { type: "info", content: "Policy: Returns & Exchanges. Returns accepted within 7 days of purchase. Items must remain in original condition." };
        }

        if (q.includes("about") || q.includes("philosophy") || q.includes("brand")) {
            return { type: "info", content: "UNIQUE T. is not just a brand; it is a movement. We bridge the gap between street rebellion and luxury silence." };
        }

        // 2. Use Intelligent Product Analysis
        const productResult = analyzeProductRequest(query, MOCK_PRODUCTS, context);

        // If product analysis found something specific (content is not empty), return it
        // This handles both successful recommendations AND "no matches found" scenarios correctly
        if (productResult.content) {
            return productResult;
        }

        // 3. Fallback / conversational
        if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
            return { type: "info", content: user ? `User ${user.name} identified. How can I help you today? (e.g., "Red hoodies under 2000", "Mens oversized tees")` : "Hello. I can assist your style journey. Try asking for 'Mens Hoodies' or 'New Arrivals'." };
        }

        return { type: "info", content: "Input unclear. Specify category, price range, or item type (e.g., 'Green joggers for men')." };
    };

    const [chatContext, setChatContext] = useState<any>(undefined); // Using 'any' briefly to match dynamic import if needed, but better to import interface
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [quizOptions, setQuizOptions] = useState<string[]>([]); // Quiz Options
    const [isListening, setIsListening] = useState(false); // Voice State

    const handleVoiceInput = () => {
        // @ts-ignore
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            toast.error("Voice protocol not supported on this terminal.");
            return;
        }

        if (isListening) {
            setIsListening(false);
            return;
        }

        try {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                setIsListening(true);
                toast.success("Listening...");
            };

            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                handleSend(transcript);
                setIsListening(false);
            };

            recognition.onerror = (event: any) => {
                console.error("Voice Error:", event.error);
                setIsListening(false);
                if (event.error === 'not-allowed') {
                    toast.error("Microphone access denied. Please allow permissions.");
                } else if (event.error === 'no-speech') {
                    toast.error("No speech detected. Try again.");
                } else {
                    toast.error("Voice capture failed. Signal lost.");
                }
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognition.start();
        } catch (err) {
            console.error(err);
            toast.error("Failed to initialize voice protocol.");
            setIsListening(false);
        }
    };

    const handleQuickAction = (query: string) => {
        handleSend(query);
    };

    const handleSuggestionClick = (suggestion: string) => {
        // If suggestion is a filter (starts with "Under", "Size", "For"), append to context naturally
        // Or just send as text, the enhanced analyzer will handle it
        handleSend(suggestion);
    };

    const handleSend = async (queryOverride?: string) => {
        const text = queryOverride || input;
        if (!text.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            type: "user",
            content: text,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        if (!queryOverride) setInput("");
        setIsTyping(true);
        setSuggestions([]); // Clear suggestions while thinking

        // Smart Typing Delay: 800ms + (text length * 10ms) for realism, capped at 2s
        const thinkingTime = Math.min(800 + (text.length * 20), 2000);

        setTimeout(() => {
            // Pass the current context to the analyzer
            const result = analyzeIntent(userMsg.content, chatContext);

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                type: "ai",
                content: result.content,
                products: result.products,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);

            // Update Context & Suggestions
            // @ts-ignore - result has newContext property now
            if (result.newContext) setChatContext(result.newContext);
            // @ts-ignore - result has suggestions property now
            if (result.suggestions) setSuggestions(result.suggestions);
            // @ts-ignore - result has quizOptions property now
            if (result.quizOptions) setQuizOptions(result.quizOptions); else setQuizOptions([]);

            setIsTyping(false);
        }, thinkingTime);
    };

    return (
        <>
            {/* Floating Action Button */}
            <AnimatePresence>
                {!isOpen && showAskPopup && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.9, transition: { duration: 1.5, ease: "easeInOut" } }} // Slow fade out
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="fixed bottom-28 right-8 z-[90] flex flex-col items-center pointer-events-none"
                    >
                        <div className="bg-white/40 backdrop-blur-xl border border-white/40 shadow-xl px-3 py-1.5 rounded-lg flex items-center gap-2 mb-2 relative after:content-[''] after:absolute after:bottom-[-5px] after:left-1/2 after:-translate-x-1/2 after:border-l-[5px] after:border-l-transparent after:border-r-[5px] after:border-r-transparent after:border-t-[5px] after:border-t-white/40">
                            <MessageCircle size={10} className="text-maroon fill-maroon/10" />
                            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-800">Ask Anything</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-maroon backdrop-blur-2xl text-gold rounded-full flex items-center justify-center shadow-[0_0_0_0_rgba(128,0,0,0.4)] hover:scale-110 active:scale-95 transition-all group overflow-hidden border-2 border-white/20"
                initial={{ scale: 0, rotate: -45 }}
                animate={{
                    scale: 1,
                    rotate: 0,
                    boxShadow: [
                        "0 0 0 0px rgba(128, 0, 0, 0.4)",
                        "0 0 0 20px rgba(128, 0, 0, 0)",
                        "0 0 0 0px rgba(128, 0, 0, 0)"
                    ],
                    y: [0, -10, 0]
                }}
                transition={{
                    boxShadow: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    y: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    scale: { type: "spring", stiffness: 300, damping: 30 },
                    rotate: { type: "spring", stiffness: 300, damping: 30 }
                }}
            >
                <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" />
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} className="relative z-10 group-hover:text-maroon transition-colors duration-500">
                            <X size={24} />
                        </motion.div>
                    ) : (
                        <motion.div key="chat" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} className="relative z-10 group-hover:text-maroon transition-colors duration-500">
                            <MessageCircle size={24} fill="currentColor" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8, filter: "blur(20px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 100, scale: 0.8, filter: "blur(20px)" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed bottom-24 right-4 md:bottom-28 md:right-8 z-[100] w-[calc(100vw-2rem)] max-w-[360px] md:max-w-[420px] h-[min(600px,calc(100vh-8rem))] bg-white/60 backdrop-blur-[40px] rounded-[2rem] border border-white/60 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-5 md:p-6 bg-gradient-to-br from-slate to-slate/90 rounded-t-[2rem] flex items-center justify-between relative overflow-hidden group">
                            <div className="absolute inset-0 bg-maroon/10 translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                            <div className="flex items-center gap-3 md:gap-4 relative z-10">
                                <div className="w-9 h-9 md:w-11 md:h-11 bg-gold rounded-xl md:rounded-2xl flex items-center justify-center text-maroon shadow-2xl border border-white/10 rotate-3 group-hover:rotate-6 transition-transform">
                                    <Sparkles size={16} className="md:size-20 animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="text-white text-[13px] md:text-[15px] font-black uppercase tracking-[0.12em] leading-none mb-1 md:mb-1.5">Expert Assist</h3>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
                                        <p className="text-gold/80 text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em]">Expert Online</p>
                                    </div>
                                </div>
                            </div>
                            <Button onClick={() => setIsOpen(false)} variant="ghost" className="text-white/40 hover:text-white hover:bg-white/10 rounded-full p-1.5 h-auto">
                                <ChevronRight size={16} className="rotate-90" />
                            </Button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4 md:space-y-6 scroll-smooth no-scrollbar">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, x: msg.type === "user" ? 20 : -20, y: 10 }}
                                    animate={{ opacity: 1, x: 0, y: 0 }}
                                    transition={{ delay: 0.1, duration: 0.5 }}
                                    className={cn("flex flex-col gap-4", msg.type === "user" ? "items-end" : "items-start")}
                                >
                                    <div className={cn(
                                        "max-w-[85%] p-3 md:p-4 rounded-[1.2rem] md:rounded-[1.5rem] text-[10.5px] md:text-[11px] font-medium leading-relaxed uppercase tracking-[0.05em] shadow-lg border whitespace-pre-wrap",
                                        msg.type === "user"
                                            ? "bg-maroon text-cream border-maroon/20 rounded-tr-sm"
                                            : "bg-white/80 backdrop-blur-sm border-white text-slate rounded-tl-sm"
                                    )}>
                                        {msg.content}
                                    </div>

                                    {/* Recommendation Grid */}
                                    {msg.products && (
                                        <div className="grid grid-cols-1 gap-4 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                                            {msg.products.map(product => (
                                                <Link
                                                    key={product.id}
                                                    href={`/product/${product.id}`}
                                                    onClick={() => setIsOpen(false)}
                                                    className="flex items-center gap-5 p-4 bg-white/40 backdrop-blur-xl rounded-3xl border border-white hover:border-maroon/20 hover:bg-white/90 transition-all group shadow-sm hover:shadow-xl"
                                                >
                                                    <div className="relative h-20 w-16 rounded-2xl overflow-hidden shrink-0 border border-slate/5 shadow-inner">
                                                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-1 overflow-hidden">
                                                        <p className="text-[10px] font-black text-slate uppercase truncate tracking-[0.1em] mb-1">{product.name}</p>
                                                        <div className="flex items-center gap-2">
                                                            <p className="text-[12px] text-maroon font-black">₹{product.price}</p>
                                                            <p className="text-[9px] text-slate/30 line-through">₹{product.originalPrice}</p>
                                                        </div>
                                                    </div>
                                                    <div className="w-10 h-10 rounded-full bg-slate/5 flex items-center justify-center text-slate/20 group-hover:bg-maroon group-hover:text-white transition-all">
                                                        <ChevronRight size={16} />
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    <span className="text-[9px] font-black text-slate/20 uppercase tracking-[0.3em] px-4">
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex items-center gap-2 p-4 bg-white/40 rounded-3xl w-fit border border-white">
                                    <span className="w-1.5 h-1.5 bg-maroon/20 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1.5 h-1.5 bg-maroon/40 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                                    <span className="w-1.5 h-1.5 bg-maroon/60 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                                </div>
                            )}
                        </div>

                        {/* Input & Quick Actions */}
                        <div className="p-5 md:p-6 pt-0 mt-auto bg-gradient-to-t from-white/40 to-transparent">

                            {/* Quiz Options (Distinct Style) */}
                            <AnimatePresence>
                                {quizOptions.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="flex flex-col gap-1.5 md:gap-2 mb-3 md:mb-4 items-end"
                                    >
                                        <p className="text-[7.5px] md:text-[8px] font-black text-slate/40 uppercase tracking-widest mr-1">Select Option</p>
                                        <div className="flex flex-wrap justify-end gap-1.5 md:gap-2">
                                            {quizOptions.map((opt, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => handleSuggestionClick(opt)}
                                                    className="px-2.5 py-1.5 md:px-3.5 md:py-2.5 bg-slate text-cream border border-slate/20 rounded-lg md:rounded-xl text-[8.5px] md:text-[9.5px] font-bold uppercase tracking-wider hover:bg-maroon hover:text-white transition-all shadow-md"
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Smart Suggestions Chips */}
                            <AnimatePresence>
                                {suggestions.length > 0 && quizOptions.length === 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4 justify-end"
                                    >
                                        {suggestions.map((sug, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSuggestionClick(sug)}
                                                className="px-2 py-0.5 md:px-2.5 md:py-1 bg-maroon/5 border border-maroon/10 rounded-full text-[8.5px] md:text-[9.5px] font-bold uppercase tracking-wider text-maroon hover:bg-maroon hover:text-white transition-all shadow-sm"
                                            >
                                                {sug}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Quick Actions Bar - Vertical Stack */}
                            <AnimatePresence>
                                {messages.length <= 1 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="flex flex-col gap-1.5 md:gap-2 pb-5 md:pb-6"
                                    >
                                        {QUICK_ACTIONS.map((action, i) => (
                                            <motion.button
                                                key={i}
                                                whileHover={{ scale: 1.02, backgroundColor: "rgba(128, 0, 0, 0.05)" }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => handleQuickAction(action.query)}
                                                className="flex items-center gap-2.5 md:gap-3 px-3.5 py-2 md:px-5 md:py-2.5 bg-white/50 border border-white/60 rounded-xl md:rounded-2xl text-[8.5px] md:text-[9.5px] font-bold uppercase tracking-[0.18em] text-slate/80 hover:text-maroon hover:border-maroon/20 transition-all shadow-sm"
                                            >
                                                <span className="text-maroon/60 group-hover:scale-110 transition-transform shrink-0">{action.icon}</span>
                                                <span className="truncate">{action.label}</span>
                                                <ChevronRight size={10} className="ml-auto opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all shrink-0" />
                                            </motion.button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="relative group flex items-center gap-1.5">
                                <div className="relative flex-1">
                                    <Input
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                        placeholder={isListening ? "Listening..." : "Inquire Archive Protocols..."}
                                        className={cn(
                                            "h-12 md:h-14 pl-4 pr-12 md:pl-5 md:pr-14 bg-white border-2 rounded-[1.5rem] md:rounded-[1.8rem] text-[10.5px] md:text-[11.5px] font-black uppercase tracking-[0.12em] md:tracking-[0.15em] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all placeholder:text-slate/40 text-slate",
                                            isListening ? "border-maroon animate-pulse" : "border-slate/5 focus-visible:ring-maroon focus-visible:border-maroon/20"
                                        )}
                                    />
                                    <button
                                        onClick={() => handleSend()}
                                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 bg-maroon text-cream rounded-full flex items-center justify-center hover:bg-slate transition-all shadow-lg hover:shadow-maroon/20"
                                    >
                                        <Send size={14} />
                                    </button>
                                </div>

                                <button
                                    onClick={handleVoiceInput}
                                    className={cn(
                                        "w-11 h-11 md:w-13 md:h-13 rounded-full flex items-center justify-center border-2 transition-all shadow-lg shrink-0",
                                        isListening ? "bg-maroon text-white border-maroon scale-110" : "bg-white text-slate border-slate/5 hover:border-maroon/20"
                                    )}
                                >
                                    <Mic size={14} className={cn(isListening && "animate-pulse")} />
                                </button>
                            </div>
                            <p className="text-center text-[7.5px] font-black text-slate/30 uppercase tracking-[0.4em] mt-5">
                                ARCHIVAL SYSTEM 2.0 · UNIQUE INTEL
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
