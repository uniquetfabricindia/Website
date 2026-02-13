"use client";
import Link from "next/link";
import { Menu, X, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useChatStore } from "@/store/useChatStore";
import { CATEGORIES } from "@/lib/data";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import NavbarIcons from "./NavbarIcons";
import Image from "next/image";
import { useTranslation } from "@/store/useLanguageStore";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { setIsOpen } = useChatStore();
  const pathname = usePathname();
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItemVariants = {
    initial: { opacity: 0, y: -10 },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    }),
  };

  const isHomePage = pathname === "/";
  const isDarkHeroMode = isHomePage && !scrolled;

  const mobileMenuVariants = {
    closed: { opacity: 0 },
    open: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const mobileItemVariants = {
    closed: { x: -20, opacity: 0 },
    open: { x: 0, opacity: 1 }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-white/70 backdrop-blur-xl border-b border-black/5 shadow-sm py-2"
          : "bg-transparent py-6 border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "transition-colors duration-500 hover:bg-white/10",
                  isDarkHeroMode ? "text-white" : "text-maroon"
                )}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Menu className="w-8 h-8" />
                </motion.div>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-cream/95 backdrop-blur-xl border-r-white/20 text-slate w-full sm:w-[400px] p-0 overflow-hidden">
              <div className="h-full flex flex-col relative">
                {/* Abstract Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-maroon/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                {/* Header */}
                <div className="p-8 flex items-center justify-between relative z-10">
                  <Link href="/" className="relative w-32 h-12 block">
                    <Image
                      src="/logo/logo.png"
                      alt="UNIQUE T."
                      fill
                      className="object-contain object-left"
                    />
                  </Link>
                  <SheetClose asChild>
                    <button className="w-10 h-10 rounded-full bg-slate/5 hover:bg-maroon hover:text-white transition-all flex items-center justify-center text-slate">
                      <X size={20} />
                    </button>
                  </SheetClose>
                </div>

                {/* Navigation Links */}
                <motion.nav
                  initial="closed"
                  animate="open"
                  variants={mobileMenuVariants}
                  className="flex-1 flex flex-col justify-center px-8 gap-6 relative z-10"
                >
                  {CATEGORIES.map((cat) => {
                    const isActive = pathname === cat.href;
                    return (
                      <motion.div key={cat.id} variants={mobileItemVariants}>
                        <Link
                          href={cat.href}
                          className="group flex items-center justify-between"
                        >
                          <span className={cn(
                            "text-4xl font-body font-light uppercase tracking-tight transition-all duration-300",
                            isActive ? "text-maroon italic font-medium translate-x-4" : "text-slate/60 hover:text-slate group-hover:translate-x-2"
                          )}>
                            {t(`cat_${cat.id}`)}
                          </span>
                          <span className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            isActive ? "bg-maroon scale-100" : "bg-slate/20 scale-0 group-hover:scale-100"
                          )} />
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.nav>

                {/* Footer Actions */}
                <div className="p-8 pb-12 relative z-10 space-y-4">
                  <SheetClose asChild>
                    <button
                      onClick={() => setIsOpen(true)}
                      className="w-full py-4 bg-maroon text-cream rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <MessageSquare size={16} />
                      Talk to Expert
                    </button>
                  </SheetClose>

                  <div className="flex justify-center gap-6">
                    <span className="text-[10px] font-black text-slate/20 uppercase tracking-[0.3em]">Based in India</span>
                    <span className="text-[10px] font-black text-slate/20 uppercase tracking-[0.3em]">Est. 2026</span>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <Link href="/" className="block transition-transform duration-500 hover:scale-[1.05]">
            <span className={cn(
              "text-4xl md:text-5xl font-brand transition-colors duration-700",
              isDarkHeroMode ? "text-white" : "text-slate"
            )}>
              Unique t
            </span>
          </Link>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-[13px] tracking-[0.25em] font-black uppercase items-center">
          {CATEGORIES.map((item, i) => {
            const isActive = pathname === item.href;
            return (
              <motion.div
                key={item.id}
                custom={i}
                initial="initial"
                animate="animate"
                variants={navItemVariants}
              >
                <Link
                  href={item.href}
                  className="relative group px-6 py-3 block rounded-full transition-all duration-500"
                >
                  {/* Background Pill Highlight */}
                  <span className={cn(
                    "absolute inset-0 rounded-full transition-all duration-700 ease-[0.16,1,0.3,1]",
                    isDarkHeroMode ? "bg-white/10" : "bg-maroon/10",
                    isActive ? "scale-100 opacity-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)]" : "scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                  )} />

                  <span className={cn(
                    "relative z-10 transition-all duration-500 block",
                    isActive
                      ? (isDarkHeroMode ? "text-white italic" : "text-maroon italic")
                      : (isDarkHeroMode ? "text-white/70 group-hover:text-white" : "text-black/60 group-hover:text-black")
                  )}>
                    {t(`cat_${item.id}`)}
                  </span>

                  {/* Enhanced Underline Effect */}
                  <span className={cn(
                    "absolute bottom-2 left-6 right-6 h-[2px] rounded-full transition-all duration-500 ease-[0.16,1,0.3,1] origin-center",
                    isDarkHeroMode ? "bg-white" : "bg-maroon",
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                  )} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Icons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <NavbarIcons isDarkHeroMode={isDarkHeroMode} />
        </motion.div>
      </div>
    </nav>
  );
}