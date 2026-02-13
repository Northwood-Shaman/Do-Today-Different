"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/coaching", label: "Coaching / Services" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Float / blur effect on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/40" : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-5xl px-4 py-3 md:py-4">
        {/* ───────── Desktop nav (TRULY CENTERED) ───────── */}
        <nav className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-1 shadow-lg shadow-black/40">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "text-teal-200"
                      : "text-slate-300/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-teal-500/30 via-cyan-500/30 to-indigo-500/30 blur-md" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* ───────── Mobile hamburger (RIGHT) ───────── */}
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-950/80 p-2 text-slate-100 shadow-lg shadow-black/40"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* ───────── Mobile menu panel ───────── */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden"
          >
            <div className="mx-4 mb-3 rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl shadow-black/60">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-gradient-to-r from-teal-500/20 to-indigo-500/20 text-teal-100"
                        : "text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
