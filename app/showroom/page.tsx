"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ShowroomHero } from "@/Component/Showroom/ShowroomHero";
import { ShowroomForm } from "@/Component/Showroom/Showroomform";
import { ShowroomPreview } from "@/Component/Showroom/Showroompreview";
import { ShowroomGrid } from "@/Component/Showroom/Showroomgrid";
export default function ShowroomPage() {
  const [clothPreview, setClothPreview] = useState<string | null>(null);
  const [modelPreview, setModelPreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [meta, setMeta] = useState<any>(null);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const handlePreview = (file: File | undefined, type: "cloth" | "model") => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    type === "cloth" ? setClothPreview(url) : setModelPreview(url);
  };

  const onSubmit = async () => {
    setGeneratedImage(clothPreview || modelPreview || null);
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-12 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <ShowroomHero />

        <div className="mb-24 grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <ShowroomForm
            register={register}
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
            clothPreview={clothPreview}
            modelPreview={modelPreview}
            handlePreview={handlePreview}
            generationError={error}
          />

          <ShowroomPreview
            generatedImage={generatedImage}
            meta={meta}
          />
        </div>

        <ShowroomGrid />

      </div>
    </main>
  );
}