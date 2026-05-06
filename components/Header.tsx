"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Catering", href: "#catering" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1a0a00]/95 shadow-lg backdrop-blur-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-playfair text-2xl font-bold tracking-wide text-[#FFF8F0]"
        >
          <span className="text-[#C8102E]">PRIMA</span>{" "}
          <span className="text-[#D4A017] text-lg font-normal italic">Pizza</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#e8ddd3] hover:text-[#FFF8F0] text-sm font-medium tracking-wide transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:7329435315"
            className="flex items-center gap-2 text-[#D4A017] text-sm font-semibold hover:text-[#FFF8F0] transition-colors"
          >
            <Phone size={15} />
            (732) 943-5315
          </a>
          <a
            href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8102E] hover:bg-[#a50d25] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Order Online
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-[#FFF8F0] p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1a0a00] border-t border-[#3d1a00] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-[#e8ddd3] text-base font-medium py-2 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#3d1a00] flex flex-col gap-3">
            <a
              href="tel:7329435315"
              className="flex items-center gap-2 text-[#D4A017] font-semibold"
            >
              <Phone size={16} />
              (732) 943-5315
            </a>
            <a
              href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C8102E] text-white text-center font-semibold py-3 rounded-full"
            >
              Order Online
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
