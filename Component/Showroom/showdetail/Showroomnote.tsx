import { ShowroomItem } from "@/type/showroom";

type Props = {
  look: ShowroomItem;
};

export default function ShowroomDetailsNotes({ look }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8 md:px-10">
      <div className="rounded-[1.8rem] border border-white/10 bg-[#0b0b0f] p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-white/45">
          Styling Notes
        </p>
        <div className="mt-4 space-y-3">
          {look.stylingNotes?.length ? (
            look.stylingNotes.map((note, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-7 text-white/75"
              >
                {note}
              </div>
            ))
          ) : (
            <div className="text-sm text-white/50">
              No styling notes available
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
