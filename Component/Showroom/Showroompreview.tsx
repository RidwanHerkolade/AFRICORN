"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Props = {
  generatedImage: string | null;
  meta: any;
};

export function ShowroomPreview({ generatedImage, meta }: Props) {
  return (
    <div className="rounded-[2.5rem] border border-white/10 bg-black/30 p-4 md:p-5">
      <div className="relative h-[540px] overflow-hidden rounded-[2rem] bg-black/40">
        {generatedImage ? (
          <Image src={generatedImage} alt="" fill className="object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-white/40 text-sm">
            <ImageIcon className="mb-3" />
            Nothing here yet
          </div>
        )}
      </div>

      {meta && (
        <div className="mt-5 space-y-4">
          <h3 className="font-serif text-xl">{meta.title}</h3>
          <p className="text-sm text-white/70">{meta.stylingNote}</p>
        </div>
      )}
    </div>
  );
}