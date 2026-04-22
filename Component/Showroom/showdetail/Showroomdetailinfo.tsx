import { ShowroomItem } from "@/type/showroom";

type Props = {
  look: ShowroomItem;
};

export default function ShowroomDetailsInfo({ look }: Props) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
      {/* IMAGE */}
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0b0f]">
        <div className="h-[420px] overflow-hidden md:h-[620px]">
          <img
            src={look.image}
            alt={look.title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* INFO */}
      <div>
        <div className="inline-flex rounded-full border border-[#8750f7]/20 bg-[#8750f7]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d6c2ff]">
          {look.category}
        </div>

        <h1 className="mt-4 font-serif text-4xl text-white md:text-6xl">
          {look.title}
        </h1>

        <p className="mt-4 text-base leading-8 text-white/65">
          {look.description}
        </p>

        {/* GRID */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <InfoCard label="Price" value={look.price} />
          <InfoCard label="Designer" value={look.designer} />
          <InfoCard label="Fabric" value={look.fabric} />
          <InfoCard label="Best For" value={look.bestFor} />
        </div>

        {/* COLORS */}
        <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-[#0b0b0f] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-white/45">
            Available Colors
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {look.colors?.length ? (
              look.colors.map((color) => (
                <span
                  key={color}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                >
                  {color}
                </span>
              ))
            ) : (
              <span className="text-sm text-white/50">No colors available</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* SMALL INTERNAL COMPONENT */
function InfoCard({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-white/45">
        {label}
      </p>
      <p className="mt-2 text-lg font-medium text-white">{value || "N/A"}</p>
    </div>
  );
}
