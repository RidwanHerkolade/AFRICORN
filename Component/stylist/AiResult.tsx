type AIResultProps = {
  result: string[];
};

export default function AIResult({ result }: AIResultProps) {
  if (!result.length) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-[#0b0b0f] p-6 text-white">
        <div className="mb-3 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
          Style Suggestions
        </div>

        <h3 className="font-serif text-2xl text-white md:text-3xl">
          Your styled looks will appear here
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
          Pick a vibe and let the AI stylist suggest polished modern-African outfit directions for you.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-[#0b0b0f] p-6 text-white">
      <div className="mb-3 inline-flex rounded-full border border-[#8750f7]/20 bg-[#8750f7]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d6c2ff]">
        Style Suggestions
      </div>

      <h3 className="font-serif text-2xl text-white md:text-3xl">
        Curated African fashion ideas
      </h3>

      <div className="mt-6 space-y-4">
        {result.map((item, index) => (
          <div
            key={index}
            className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/80"
          >
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#b998ff]">
              Look {index + 1}
            </span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}