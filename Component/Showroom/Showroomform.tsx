"use client";

import Image from "next/image";
import { WandSparkles } from "lucide-react";
import { UseFormRegister, UseFormHandleSubmit, UseFormWatch } from "react-hook-form";

type Props = {
  register: UseFormRegister<any>;
  handleSubmit: UseFormHandleSubmit<any>;
  onSubmit: any;
  isSubmitting: boolean;
  clothPreview: string | null;
  modelPreview: string | null;
  handlePreview: (file: File | undefined, type: "cloth" | "model") => void;
  generationError: string;
};

export function ShowroomForm({
  register,
  handleSubmit,
  onSubmit,
  isSubmitting,
  clothPreview,
  modelPreview,
  handlePreview,
  generationError,
}: Props) {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[1.8rem] border border-white/10 bg-[#0b0b0f]/70 p-5 md:p-6 space-y-4"
    >
      <h2 className="font-serif text-2xl">Build the look</h2>

      <input
        type="file"
        accept="image/*"
        {...register("clothImage", {
          onChange: (e) => handlePreview(e.target.files?.[0], "cloth"),
        })}
        className="w-full text-sm"
      />

      {clothPreview && (
        <div className="relative h-44 overflow-hidden rounded-xl">
          <Image src={clothPreview} alt="" fill className="object-cover" />
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        {...register("modelImage", {
          onChange: (e) => handlePreview(e.target.files?.[0], "model"),
        })}
        className="w-full text-sm"
      />

      {modelPreview && (
        <div className="relative h-44 overflow-hidden rounded-xl">
          <Image src={modelPreview} alt="" fill className="object-cover" />
        </div>
      )}

      <textarea
        rows={4}
        placeholder="e.g. clean, editorial, studio"
        {...register("prompt")}
        className="w-full rounded-xl bg-black/40 p-3 text-sm outline-none border border-white/10"
      />

      {generationError && (
        <p className="text-sm text-red-300">{generationError}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-[#8750f7] py-3 text-sm flex items-center justify-center gap-2"
      >
        <WandSparkles size={16} />
        {isSubmitting ? "Generating..." : "Generate look"}
      </button>
    </form>
  );
}