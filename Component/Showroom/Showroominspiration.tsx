"use client";

import Link from "next/link";
import { ShowroomItem } from "@/type/showroom";

type Props = {
  items: ShowroomItem[];
  onRemove: (id: number) => void;
};

export default function SavedInspirations({ items, onRemove }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-white/45">
          Saved
        </p>
        <h2 className="mt-2 font-serif text-3xl text-white md:text-4xl">
          Your saved inspirations
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-white/55">
          No saved inspirations yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0b0b0f]"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <div className="mb-3 inline-flex rounded-full border border-[#8750f7]/20 bg-[#8750f7]/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#d6c2ff]">
                  {item.category}
                </div>

                <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {item.description}
                </p>

                <div className="mt-5 flex gap-3">
                  <Link
                    href={`/showroom/${item.id}`}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
                  >
                    Open
                  </Link>

                  <button
                    onClick={() => onRemove(item.id)}
                    className="rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}