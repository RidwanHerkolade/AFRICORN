"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { showroomItems } from "@/type/showroom";

export function ShowroomGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {showroomItems.map((item, i) => (
        <motion.div
          key={item.id}
          className={`relative overflow-hidden rounded-[2rem] 
          ${i % 3 === 0 ? "h-[520px]" : "h-[460px]"} 
          ${i % 2 ? "mt-10" : ""}`}
          whileHover={{ y: -6 }}
        >
          <Image src={item.image} alt={item.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-serif text-xl">{item.title}</h3>
            <Link href={item.href} className="text-sm underline mt-2 inline-block">
              Explore more
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}