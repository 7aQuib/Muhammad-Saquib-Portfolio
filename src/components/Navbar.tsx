"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { EnquiryModal } from "@/components/EnquiryModal";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/#projects", label: "Work" },
    { href: "/#process", label: "Process" },
    { href: "/#services", label: "Services" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav aria-label="Main navigation" className="fixed top-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-auto z-50 transition-all duration-500">
      <div className="bg-background/80 backdrop-blur-xl border border-border shadow-2xl rounded-full pl-5 pr-2 py-2 relative z-50 flex items-center justify-between">
        
        {/* Left Side: Brand & Separator */}
        <div className="flex items-center gap-4 lg:gap-6">
          <Link href="/" className="font-display font-bold text-xl md:text-2xl tracking-tight flex items-center group py-1">
            <span className="text-accent mr-1.5 opacity-90 group-hover:scale-110 transition-transform" aria-hidden="true">✦</span> 
            <span className="text-foreground">vismora</span><span className="text-accent">.studio</span>
          </Link>
          <div className="hidden lg:block w-px h-5 bg-border"></div>
        </div>

        {/* Right Side: Desktop Links & Actions */}
        <div className="hidden lg:flex items-center space-x-6 pl-2">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-mono text-[11px] font-medium text-muted-foreground hover:text-foreground uppercase tracking-widest transition-colors duration-200 whitespace-nowrap py-2"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pl-4">
            <button
              type="button"
              onClick={() => setIsEnquiryModalOpen(true)}
              className="bg-accent-solid hover:bg-[#a9280a] text-white px-6 py-2.5 min-h-[40px] rounded-full shadow-lg transition-all text-[11px] font-bold uppercase tracking-[0.15em] whitespace-nowrap inline-flex items-center group"
            >
              Let's Talk
            </button>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-1 pl-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-foreground hover:bg-muted transition-colors"
          >
            <span className="sr-only">{isOpen ? "Close main menu" : "Open main menu"}</span>
            {isOpen ? (
              <X className="block h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="block h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-menu"
        className={`lg:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-xl border border-border shadow-lg rounded-3xl overflow-hidden transition-all duration-300 origin-top z-40 ${
          isOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="hover:bg-foreground/10 block px-4 py-3 min-h-[44px] rounded-xl text-lg font-mono font-bold uppercase tracking-wider transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setIsEnquiryModalOpen(true);
            }}
            className="bg-accent-solid hover:bg-[#a9280a] text-white block w-full px-4 py-3.5 min-h-[48px] rounded-xl border border-border shadow-lg text-lg font-bold uppercase text-center mt-2"
          >
            Hire Me →
          </button>
        </div>
      </div>

      <EnquiryModal 
        isOpen={isEnquiryModalOpen} 
        onClose={() => setIsEnquiryModalOpen(false)} 
      />
    </nav>
  );
}
