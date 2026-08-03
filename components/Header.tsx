"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

type NavLink = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
  // Grounded Awakening temporarily offline (Aug 2026). To restore: uncomment
  // this entry and rename app/_courses back to app/courses.
  // {
  //   href: "/courses/grounded-awakening",
  //   label: "Courses",
  //   children: [
  //     { href: "/courses/grounded-awakening", label: "Grounded Awakening" },
  //   ],
  // },
  { href: "/coaching", label: "Coaching / Services" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, link: NavLink) {
  if (link.href === "/") return pathname === "/";
  if (link.label === "Courses") return pathname.startsWith("/courses");
  return pathname === link.href;
}

/* ───────── Desktop nav item (with optional dropdown) ───────── */
function DesktopNavItem({ link, active }: { link: NavLink; active: boolean }) {
  const [open, setOpen] = useState(false);

  if (!link.children) {
    return (
      <Link
        href={link.href}
        className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
          active ? "text-[#c8b560]" : "text-stone-400 hover:text-stone-100"
        }`}
      >
        {link.label}
        {active && (
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#c8b560]/20 blur-md" />
        )}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
          active ? "text-[#c8b560]" : "text-stone-400 hover:text-stone-100"
        }`}
      >
        {link.label}
        <ChevronDown
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
        {active && (
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#c8b560]/20 blur-md" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
          >
            <div className="min-w-[12rem] rounded-xl border border-[#2a2824] bg-[#161410]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-md">
              {link.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-stone-300 transition-colors hover:bg-[#c8b560]/10 hover:text-[#c8b560]"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Float / blur effect on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/40" : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-5xl px-4 py-3 md:py-4">
        {/* ───────── Desktop nav (TRULY CENTERED) ───────── */}
        <nav className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#2a2824] bg-[#161410]/85 px-4 py-1 shadow-lg shadow-black/40 backdrop-blur-md">
            {navLinks.map((link) => (
              <DesktopNavItem
                key={link.label}
                link={link}
                active={isActive(pathname, link)}
              />
            ))}
          </div>
        </nav>

        {/* ───────── Mobile hamburger (RIGHT) ───────── */}
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-[#2a2824] bg-[#161410]/85 p-2 text-[#c8b560] shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-[#c8b560]/40"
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
            <div className="mx-4 mb-3 rounded-xl border border-[#2a2824] bg-[#161410]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-md">
              {navLinks.map((link) => {
                const active = isActive(pathname, link);

                if (link.children) {
                  const isExpanded = expanded === link.label;
                  return (
                    <div key={link.label}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((e) =>
                            e === link.label ? null : link.label
                          )
                        }
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#c8b560]/15 text-[#c8b560]"
                            : "text-stone-200 hover:bg-[#c8b560]/10 hover:text-stone-100"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 border-l border-[#2a2824] pl-2">
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => {
                                    setOpen(false);
                                    setExpanded(null);
                                  }}
                                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                    pathname === child.href
                                      ? "text-[#c8b560]"
                                      : "text-stone-300 hover:bg-[#c8b560]/10 hover:text-stone-100"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#c8b560]/15 text-[#c8b560]"
                        : "text-stone-200 hover:bg-[#c8b560]/10 hover:text-stone-100"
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
