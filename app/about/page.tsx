"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pillars, links } from "@/lib/about";
import { fadeUp } from "@/lib/constant";
import Why from "@/Component/About/Why";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {/* HERO */}
      <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              About Africora
            </p>

            <h1 className="font-serif text-4xl leading-tight tracking-[-0.04em] text-white md:text-6xl">
              A better way to experience African fashion online
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              Africora is built to make African fashion feel clear, modern, and
              visually strong — from discovery to styling inspiration.
            </p>
          </motion.div>
        </div>
      </section>
      
      <Why />
    </main>
  );
}
