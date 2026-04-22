import React from 'react'
import { motion } from "framer-motion";
import { fadeUp } from '@/lib/constant';
import { pillars } from '@/lib/about';

const Aboutpillar = () => {
  return (
    <section className="px-4 pb-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              What shapes us
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-0.03em] text-white md:text-4xl">
              Built around style, clarity, and presence
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="rounded-[1.75rem] border border-white/10 bg-[#0b0b0f] p-6 transition-colors duration-300 hover:border-[#8750f7]/30"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8750f7]/12 text-[#8750f7]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65 md:text-base">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
  )
}

export default Aboutpillar