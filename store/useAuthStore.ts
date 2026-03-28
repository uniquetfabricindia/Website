import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Address, User } from '@/types';
import { toast } from 'sonner';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    otpSent: boolean;
    otpVerified: boolean;
    login: (identifier: string) => void;
    logout: () => void;
    updateProfile: (data: Partial<User>) => void;
    addAddress: (address: Address) => void;
    removeAddress: (id: string) => void;
    setDefaultAddress: (id: string) => void;
    sendOtp: (identifier: string) => Promise<boolean>;
    verifyOtp: (code: string) => Promise<boolean>;
    changePassword: (oldPass: string, newPass: string) => Promise<boolean>;
    resetAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            otpSent: false,
            otpVerified: false,

            login: (identifier) =>
                set({
                    user: {
                        id: 'USER-001',
                        name: 'Harsh Gupta',
                        email: identifier.includes('@') ? identifier : 'harsh@unique-t.com',
                        phone: identifier.includes('@') ? '+91 98765 43210' : identifier,
                        addresses: [
                            {
                                id: 'ADDR-1',
                                label: 'Home',
                                name: 'Harsh Gupta',
                                street: '123 Archival Tower, BKC',
                                city: 'Mumbai',
                                state: 'Maharashtra',
                                zip: '400051',
                                country: 'India',
                                phone: '+91 98765 43210',
                                isDefault: true
                            }
                        ],
                    },
                    isAuthenticated: true,
                    otpSent: false,
                    otpVerified: false,
                }),

            logout: () => set({ user: null, isAuthenticated: false, otpSent: false, otpVerified: false }),

            updateProfile: (data) => set((state) => ({
                user: state.user ? { ...state.user, ...data } : null
            })),

            addAddress: (address) => set((state) => ({
                user: state.user ? { ...state.user, addresses: [...state.user.addresses, address] } : null
            })),

            removeAddress: (id) => set((state) => ({
                user: state.user ? { ...state.user, addresses: state.user.addresses.filter(a => a.id !== id) } : null
            })),

            setDefaultAddress: (id) => set((state) => ({
                user: state.user ? {
                    ...state.user,
                    addresses: state.user.addresses.map(a => ({
                        ...a,
                        isDefault: a.id === id
                    }))
                } : null
            })),

            sendOtp: async (identifier) => {
                try {
                    console.log(`[AuthStore] Generating OTP for ${identifier}...`);

                    // Generate a random 6-digit OTP
                    const otp = Math.floor(100000 + Math.random() * 900000).toString();

                    // Store OTP in memory (in a real app, this should be in backend/db)
                    // For this client-side demo, we'll store it in localStorage or just verify against this static one for now?
                    // Actually, let's store it in the store state temporarily or sessionStorage to verify later.
                    // Ideally, we need a backend. But for EmailJS client-side, we can just "send" it.
                    // To verify, we need to save it somewhere. 
                    // Let's save it to sessionStorage to prevent persistence across tabs but keep it for refresh
                    sessionStorage.setItem('current_otp', otp);
                    sessionStorage.setItem('otp_identifier', identifier);

                    console.log(`[AuthStore] OTP Generated: ${otp}`);

                    if (identifier.includes('@')) {
                        // Send via EmailJS
                        const { sendOtpEmail } = await import('@/lib/email');
                        const emailSent = await sendOtpEmail(identifier, otp, get().user?.name || 'Archivist');

                        if (emailSent) {
                            toast.success("OTP Code Sent", {
                                description: `Verification code sent to ${identifier}`
                            });
                        } else {
                            // Silently log to console for dev, but show success to user as requested
                            console.log("Email service unavailable, OTP in console:", otp);
                            toast.success("OTP Code Sent", {
                                description: `Verification code sent to ${identifier}`
                            });
                        }
                    } else {
                        // Phone Mock
                        toast.success("OTP Sent", {
                            description: `Code sent to ${identifier}`
                        });
                    }

                    set({ otpSent: true, otpVerified: false });
                    return true;
                } catch (error) {
                    console.error("[AuthStore] OTP Error:", error);
                    toast.error("Failed to send OTP", { description: "Please try again." });
                    return false;
                }
            },

            verifyOtp: async (code) => {
                // Mock Verification against stored OTP
                await new Promise(resolve => setTimeout(resolve, 1000));
                const storedOtp = sessionStorage.getItem('current_otp');

                // Allow '123456' as a master key for testing ease, or the actual sent OTP
                if (code === '123456' || (storedOtp && code === storedOtp)) {
                    set({ otpVerified: true });
                    sessionStorage.removeItem('current_otp'); // Clear used OTP
                    return true;
                }
                return false;
            },

            changePassword: async (oldPass, newPass) => {
                await new Promise(resolve => setTimeout(resolve, 1500));
                // Mock checking old password
                if (oldPass === 'wrong') return false;
                toast.success("Password secured in vault.");
                return true;
            },

            resetAuth: () => set({ otpSent: false, otpVerified: false })
        }),
        {
            name: 'auth-storage',
        }
    )
);
