"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

type ContactFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

const contactDetails = [
  { title: "Email", value: "hello@africora.com", icon: Mail },
  { title: "Phone", value: "+234 810 123 4567", icon: Phone },
  { title: "Location", value: "Lagos, Nigeria", icon: MapPin },
];

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    console.log(data);
    await new Promise((r) => setTimeout(r, 1000));
    reset();
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* GRID */}
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT SIDE */}
          <div className="max-w-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8750f7]">
              Contact
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Let’s talk
            </h1>

            <p className="mt-4 text-white/60">
              Collaborations, ideas, or just a quick question — reach out.
            </p>

            <div className="mt-10 space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-[#8750f7]">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-white/40">{item.title}</p>
                      <p className="text-sm text-white/80">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE (FORM = DOMINANT) */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div>
              <h2 className="font-serif text-2xl">Send a message</h2>
              <p className="text-sm text-white/50 mt-1">
                We’ll get back to you shortly.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                placeholder="First name"
                {...register("firstName", { required: true })}
                className="input"
              />

              <input
                placeholder="Last name"
                {...register("lastName", { required: true })}
                className="input"
              />
            </div>

            <input
              placeholder="Email"
              {...register("email", { required: true })}
              className="input"
            />

            <input
              placeholder="Subject"
              {...register("subject", { required: true })}
              className="input"
            />

            <textarea
              rows={5}
              placeholder="What are you working on?"
              {...register("message", { required: true })}
              className="input resize-none"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-[#8750f7] py-4 text-sm font-medium"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </motion.form>

        </div>
      </div>
    </main>
  );
}