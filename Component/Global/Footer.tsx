"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  socialLinks,
  exploreLinks,
  collectionLinks,
  companyLinks,
} from "@/lib/footer";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-semibold tracking-wide">AFRICORA</h2>

            <p className="mt-4 text-sm leading-6 text-white/60">
              A modern African fashion showroom blending curated collections
              with a new digital styling experience.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:border-[#7a4ae3]/40 hover:bg-[#7a4ae3] hover:text-white"
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a4ae3]">
              Explore
            </h3>

            <ul className="mt-6 space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-white/60 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLLECTIONS */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a4ae3]">
              Collections
            </h3>

            <ul className="mt-6 space-y-4">
              {collectionLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-white/60 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a4ae3]">
              Company
            </h3>

            <ul className="mt-6 space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-white/60 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-10 h-px bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} Africora. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link href="/saved" className="transition hover:text-white">
              Saved Looks
            </Link>
            <Link href="/showroom" className="transition hover:text-white">
              Showroom
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}