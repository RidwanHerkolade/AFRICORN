"use client";


import { ShowroomItem } from "@/type/showroom";
import { useShowroom } from "@/Component/Showroom/ShowroomContext";
type Props = {
  look: ShowroomItem;
};

export default function ShowroomDetailsActions({ look }: Props) {
  const { saveLook, removeLook, isSaved } = useShowroom();

  const saved = isSaved(look.id);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => (saved ? removeLook(look.id) : saveLook(look))}
          className={`rounded-full px-6 py-3 text-sm font-medium transition ${
            saved
              ? "border border-red-500/20 bg-red-500/10 text-red-200 hover:bg-red-500/20"
              : "bg-[#8750f7] text-white hover:bg-[#7644dc]"
          }`}
        >
          {saved ? "Remove inspiration" : "Save inspiration"}
        </button>

        <button className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/25 hover:bg-white/5 hover:text-white">
          Ask AI about {look.title}
        </button>
      </div>
    </section>
  );
}