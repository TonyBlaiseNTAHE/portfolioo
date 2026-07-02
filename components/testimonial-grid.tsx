"use client";

import { motion } from "framer-motion";
import { testimonials } from "../lib/data";

export function TestimonialGrid() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <motion.div key={testimonial.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="rounded-[2rem] border border-slate-700/60 bg-slate-950/85 p-6 shadow-glow">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
              <span className="text-lg font-semibold">{testimonial.name.split(" ")[0][0]}</span>
            </div>
            <div>
              <p className="font-semibold text-white">{testimonial.name}</p>
              <p className="text-sm text-slate-400">{testimonial.role}, {testimonial.company}</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-300">“{testimonial.quote}”</p>
        </motion.div>
      ))}
    </div>
  );
}
