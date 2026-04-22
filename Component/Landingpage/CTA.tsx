"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-[#050505] via-[#1a1a1a] to-[#7a4ae3] text-white">
      <div className="grid gap-8 px-6 py-10 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-14">
        
        {/* LEFT */}
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
            Crafted for bold expression
          </p>

          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Style that feels rooted, modern, and made to be seen.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 md:text-base">
            Discover statement pieces, refined silhouettes, and a fresh take on
            African fashion curated for everyday confidence and standout moments.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-white/5 backdrop-blur-xl p-6 border border-white/10">
          
          <div>
            <p className="text-sm font-medium text-white">
              Explore the showroom
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Step into curated collections, signature looks, and pieces that
              carry presence.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            
            {/* PRIMARY BUTTON */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/collections"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[#7a4ae3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6a3dd1]"
              >
                Shop Collections
              </Link>
            </motion.div>

            {/* SECONDARY BUTTON */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/showroom"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Enter Showroom
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}