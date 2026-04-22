"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    title: "Email",
    value: "hello@africora.com",
    icon: Mail,
  },
  {
    title: "Phone",
    value: "+234 810 123 4567",
    icon: Phone,
  },
  {
    title: "Location",
    value: "Lagos, Nigeria",
    icon: MapPin,
  },
];

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    reset();
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              Contact
            </p>

            <h1 className="font-serif text-4xl leading-tight tracking-[-0.04em] md:text-6xl">
              Let’s talk about what you’re building
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/68 md:text-lg">
              Reach out for collaborations, partnerships, creative enquiries, or
              anything related to the showroom experience.
            </p>

            <div className="mt-10 space-y-5">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="flex items-start gap-4 rounded-[1.4rem] border border-white/10 bg-[#0b0b0f] p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8750f7]/12 text-[#8750f7]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                        {item.title}
                      </p>
                      <p className="mt-1 text-white/80">{item.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-[2rem] border border-white/10 bg-[#0b0b0f] p-6 md:p-8"
          >
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                Send a message
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Start the conversation
              </h2>
            </div>

            <div className="grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <input
                    type="text"
                    placeholder="First name"
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    className="w-full rounded-2xl border border-white/10 bg-[#12131a] px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#8750f7]/50"
                  />
                  {errors.firstName && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Last name"
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    className="w-full rounded-2xl border border-white/10 bg-[#12131a] px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#8750f7]/50"
                  />
                  {errors.lastName && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email address"
                  {...register("email", {
                    required: "Email address is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  className="w-full rounded-2xl border border-white/10 bg-[#12131a] px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#8750f7]/50"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  {...register("subject", {
                    required: "Subject is required",
                  })}
                  className="w-full rounded-2xl border border-white/10 bg-[#12131a] px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#8750f7]/50"
                />
                {errors.subject && (
                  <p className="mt-2 text-sm text-red-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  rows={6}
                  placeholder="Tell us what you have in mind..."
                  {...register("message", {
                    required: "Message is required",
                    minLength: {
                      value: 12,
                      message: "Message should be at least 12 characters",
                    },
                  })}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#12131a] px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#8750f7]/50"
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="inline-flex justify-center rounded-full bg-[#8750f7] px-6 py-4 font-medium text-white transition hover:bg-[#7440e8] disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}