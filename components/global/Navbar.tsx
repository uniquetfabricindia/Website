"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CATEGORIES } from "@/lib/data";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import NavbarIcons from "./NavbarIcons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass-navbar py-3 shadow-sm"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-slate hover:text-maroon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-cream border-r-black/5 text-slate">
              <div className="flex flex-col gap-8 mt-12">
                <Link href="/" className="text-3xl font-heading font-black tracking-widest text-maroon">
                  UNIQUE <span className="text-slate">T.</span>
                </Link>
                <nav className="flex flex-col gap-6">
                  {CATEGORIES.map((cat) => (
                    <Link key={cat.id} href={cat.href} className="text-xl font-body hover:text-maroon transition-colors tracking-wide">
                      {cat.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="text-2xl md:text-3xl font-heading font-black tracking-[0.2em] uppercase hover:scale-105 transition-transform">
          <span className="text-slate">UNIQUE</span>
          <span className="text-maroon">T.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 text-[11px] tracking-[0.25em] font-bold uppercase items-center">
          {CATEGORIES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="relative group py-1"
            >
              <span className="relative z-10 text-slate transition-colors duration-300 group-hover:text-maroon">
                {item.name}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-maroon transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Icons */}
        <NavbarIcons />
      </div>
    </nav>
  );
}