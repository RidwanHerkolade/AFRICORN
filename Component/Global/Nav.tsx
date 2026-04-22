"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart, Sparkles, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/type/nav";


export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          {/* <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8750f7] text-white">
            <Sparkles className="h-5 w-5" />
          </div> */}

          <div className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight text-black">
              AFRICORA
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
              Fashion Showroom
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-black text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition hover:bg-neutral-100 hover:text-black"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/favorites"
            aria-label="Favorites"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition hover:bg-neutral-100 hover:text-black"
          >
            <Heart className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition hover:bg-neutral-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-black/10 bg-white md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-black text-white"
                        : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/10 px-4 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>

                <Link
                  href="/favorites"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/10 px-4 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
                >
                  <Heart className="h-4 w-4" />
                  Favorites
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}