import Link from "next/link";

export default function ShowroomDetailsHero() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
        <Link
          href="/showroom"
          className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
        >
          ← Back to showroom
        </Link>
      </div>
    </section>
  );
}