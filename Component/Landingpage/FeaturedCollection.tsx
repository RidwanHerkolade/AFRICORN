"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { collections } from "@/type/collection";


export default function FeaturedCollections() {
  return (
    <section className="bg-[#050505] px-4 py-14 md:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
            Featured Collections
          </p>
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.03em] text-white md:text-4xl lg:text-5xl">
            Modern African fashion in a bolder showroom format
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/65 md:text-base">
            Explore curated edits with a more immersive and visual layout.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0b0d] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition duration-300 hover:border-[#8750f7]/40"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(135,80,247,0.18),transparent_35%)] opacity-80" />

              <div className="relative h-[420px] overflow-hidden rounded-[1.35rem] bg-black md:h-[460px]">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

                <motion.div
                  initial={false}
                  className="absolute inset-x-4 bottom-4 rounded-[1.35rem] bg-[#7c49ea] px-5 py-5 text-white shadow-[0_20px_60px_rgba(135,80,247,0.35)] transition duration-300 group-hover:-translate-y-2"
                >
                  <div className="">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-semibold tracking-tight md:text-[2rem]">
                        {collection.title}
                      </h3>
                       <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#7c49ea]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                     
                    </div>
                     <p className="mt-2 text-sm leading-6 text-white/85 md:text-base">
                        {collection.description}
                      </p>

                   
                  </div>
                </motion.div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}