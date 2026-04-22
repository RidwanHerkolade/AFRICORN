"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type HeroSlide = {
  id: number;
  title: string;
  description: string;
  image: string;
  objectPosition: string;
  ctaHref: string;
};

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Modern African fashion\nredefined for today",
    description:
      "Discover contemporary African pieces blending Ankara textures, clean tailoring, and modern silhouettes.",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1400&q=80", // African fashion
    objectPosition: "center 20%",
    ctaHref: "/showroom",
  },
  {
    id: 2,
    title: "Bold heritage meets\nmodern styling",
    description:
      "Explore curated looks inspired by African culture, reimagined with minimal design and refined aesthetics.",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0f06ba2fe65?auto=format&fit=crop&w=1400&q=80", // African model
    objectPosition: "center 15%",
    ctaHref: "/stylist",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeSlide = heroSlides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-white px-4 py-4 md:px-4 lg:px-4">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#dcd7d1]">
        <div className="relative h-[520px] w-full md:h-[640px] lg:h-[720px]">
    
          {/* IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.image}
                alt="Modern African fashion"
                fill
                priority
                quality={70}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: activeSlide.objectPosition }}
              />
            </motion.div>
          </AnimatePresence>

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/10" />

          {/* CONTENT */}
          <div className="absolute inset-0 z-10 flex items-center">
            <div className="w-full px-6 md:px-10 lg:px-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 18 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="max-w-[640px]"
                >
                  {/* LABEL */}
                  {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-white/90 backdrop-blur-sm">
                    <Sparkles className="h-4 w-4 text-[#8750f7]" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
                      African Fashion Showroom
                    </span>
                  </div> */}

                  {/* HEADING */}
                  <h1 className="  text-[2.8rem] leading-[0.95] tracking-[-0.045em] text-white sm:text-[3.5rem] md:text-[4.7rem] lg:text-[5.3rem]">
                    {activeSlide.title}
                  </h1>

                  {/* TEXT */}
                  <p className="mt-5 text-sm leading-6 text-white/80 md:mt-6 md:text-base">
                    {activeSlide.description}
                  </p>

                  <div className="mt-8 md:mt-10">
                    <Link
                      href={activeSlide.ctaHref}
                      className="group inline-flex items-center overflow-hidden rounded-full bg-white text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1f1f1f] shadow-sm transition hover:shadow-md md:text-xs"
                    >
                      <span className="px-5 py-3 md:px-6">
                        Explore Showroom
                      </span>
                      <span className="flex h-[46px] w-[46px] items-center justify-center bg-[#8750f7] text-white md:h-[48px] md:w-[48px]">
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ARROWS */}
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3 md:bottom-8 md:right-8">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:scale-105"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:scale-105"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}