"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { CONTACTS, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const serviceLinks = NAV_LINKS.find((l) => l.label === "Услуги")?.children ?? [];

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#1f1f1f] shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-syne)" }}>
              Menu<span className="text-[#AAFF00]">Master</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                pathname === "/"
                  ? "text-[#AAFF00]"
                  : "text-[#888888] hover:text-[#F5F5F5]"
              }`}
            >
              Главная
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-[#888888] hover:text-[#F5F5F5] transition-colors duration-300"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Услуги
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div className={`absolute top-full left-0 pt-2 w-56 z-50 transition-colors duration-300 ${
                servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
              }`}>
                <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl shadow-2xl shadow-black/40 py-1.5">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setServicesOpen(false)}
                      className={`block px-4 py-2.5 text-sm transition-colors duration-150 ${
                        pathname === link.href
                          ? "text-[#AAFF00] bg-[#0F1A00]"
                          : "text-[#888888] hover:text-[#F5F5F5] hover:bg-[#161616]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {[
              { label: "Портфолио", href: "/portfolio" },
              { label: "Блог", href: "/blog" },
              { label: "Контакты", href: "/contacts" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-[#AAFF00]"
                    : "text-[#888888] hover:text-[#F5F5F5]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={CONTACTS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] text-black text-sm font-bold px-5 py-2.5 rounded-xl transition-colors duration-300 shadow-lg shadow-[#AAFF00]/20 hover:shadow-[#CCFF00]/25 hover:scale-[1.02]"
          >
            Обсудить проект
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[#888888] hover:text-[#F5F5F5] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Открыть меню"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden border-t border-[#1f1f1f] bg-[#0A0A0A] px-4 py-4 space-y-0.5 transition-colors duration-300 ${
          mobileOpen ? "block" : "hidden"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="block px-3 py-2.5 text-sm font-medium text-[#888888] hover:text-[#F5F5F5] hover:bg-[#111111] rounded-lg transition-colors"
        >
          Главная
        </Link>
        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-[#444444] uppercase tracking-wider">
          Услуги
        </p>
        {serviceLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-[#888888] hover:text-[#F5F5F5] hover:bg-[#111111] rounded-lg transition-colors"
          >
            {link.label}
          </Link>
        ))}
        {[
          { label: "Портфолио", href: "/portfolio" },
          { label: "Блог", href: "/blog" },
          { label: "Контакты", href: "/contacts" },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-[#888888] hover:text-[#F5F5F5] hover:bg-[#111111] rounded-lg transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <div className="pt-4 border-t border-[#1f1f1f] mt-3">
          <a
            href={CONTACTS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-4 py-3 rounded-xl transition-colors w-full text-sm"
          >
            Обсудить проект
          </a>
        </div>
      </div>
    </header>
  );
}
