import React from 'react'
import { motion } from "framer-motion";
import {  ArrowUpRight } from "lucide-react";
import { fadeUp } from '@/lib/constant';
import { links } from '@/lib/about';
import Link from 'next/link';

const Why = () => {
  return (
    <section className="px-4 pb-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-gradient-to-br from-[#050505] via-[#1a1a1a] to-[#7a4ae3] p-8 md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c7adff]">
              Why it exists
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">
              To give African fashion a stronger digital space
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
              We wanted something that feels less crowded and more considered —
              a space where people can browse, connect with looks, and enjoy the
              visual side of fashion.
            </p>
          </motion.div>

          <div className="flex flex-col justify-end gap-4">
            {links.map((item, index) => (
              <motion.div
                key={item.label}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
              >
                <Link
                  href={item.href}
                  className="group inline-flex w-full items-center justify-between rounded-[1.4rem] border border-white/10 bg-[#0b0b10] px-5 py-4 text-white/85 transition duration-300 hover:border-[#8750f7]/40 hover:text-white"
                >
                  <span className="text-base font-medium">{item.label}</span>

                  <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Why