"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { products } from "@/type/product";

const filters = [
  "All",
  "Ankara",
  "Modern Minimal",
  "Street Luxe",
  "Occasion Wear",
  "Modern African",
  "Casual",
] as const;

export type FilterType = (typeof filters)[number];
export default function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return products;
    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="bg-[#050505] px-4 py-14 md:px-6 md:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              Featured Products
            </p>
            <h2 className="font-serif text-3xl leading-tight tracking-[-0.03em] text-white md:text-4xl lg:text-5xl">
              Signature pieces with a stronger visual identity
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/65 md:text-base">
              Cleaner cards, stronger mood, and less noise.
            </p>
          </div>

          <Link
            href="/collections"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-black"
          >
            <Sparkles className="h-4 w-4" />
            Explore All
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-3 md:mb-10">
          {filters.map((filter) => {
            const active = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`group relative overflow-hidden rounded-[1.15rem] px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  active
                    ? "bg-gradient-to-r from-[#9b6bff] to-[#7b47ea] text-white shadow-[0_12px_30px_rgba(135,80,247,0.35)]"
                    : "border border-white/10 bg-[#0b0b0f] text-white/70 hover:-translate-y-0.5 hover:border-[#8750f7]/40 hover:bg-[#111117] hover:text-white"
                }`}
              >
                <span
                  className={`absolute left-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${
                    active ? "bg-white" : "bg-white/20 group-hover:bg-[#8750f7]"
                  }`}
                />
                <span className="relative pl-3">{filter}</span>
                {active && (
                  <span className="absolute inset-0 rounded-[1.15rem] border border-white/15" />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              className="group relative block overflow-hidden rounded-[2rem] border border-[#8750f7]/20 bg-[#08080b] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#8750f7]/45"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(135,80,247,0.14),transparent_35%)] opacity-100" />

              <div className="relative h-[430px] overflow-hidden rounded-[1.6rem] bg-black md:h-[470px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute right-4 top-4 rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
                  ${product.price}
                </div>

                <div className="absolute inset-x-4 bottom-4 rounded-[1.6rem] border border-white/10 bg-[linear-gradient(135deg,rgba(149,100,255,0.95),rgba(110,62,232,0.95))] px-5 py-5 text-white shadow-[0_24px_60px_rgba(135,80,247,0.35)] transition duration-500 group-hover:-translate-y-2">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/85">
                      {product.category}
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition duration-300 group-hover:bg-white/10">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="text-[1.85rem] font-semibold leading-none tracking-tight md:text-[2rem]">
                    {product.name}
                  </h3>

                  <p className="mt-3 max-w-[260px] text-sm leading-6 text-white/85">
                    {product.descr}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}