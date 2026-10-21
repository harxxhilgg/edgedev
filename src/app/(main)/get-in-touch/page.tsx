"use client";

import { ContactForm } from "@/components/ui/get-in-touch/contact-form";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, filter: "blur(2px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      className="w-full py-6 px-4 sm:px-0 transition-all"
    >
      <section aria-labelledby="projects-heading">
        <h1
          id="projects-heading"
          className="mt-4 sm:mt-10 text-center gap-x-2 text-2xl sm:text-3xl font-semibold tracking-tight"
        >
          Contact
        </h1>
      </section>

      <p className="mt-4 mb-14 mx-10 sm:mx-0 text-center text-secondary transition-all">
        Get in touch with me. I will get back to you as soon as possible.
      </p>

      <Separator orientation="horizontal" className="my-10" />

      <ContactForm />
    </motion.div>
  );
}
