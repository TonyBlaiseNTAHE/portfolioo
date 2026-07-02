"use client";

import { motion } from "framer-motion";
import { timeline } from "../lib/data";
import { Clock3, GraduationCap, Handshake } from "lucide-react";

const icons = [GraduationCap, Clock3, Handshake, Clock3, GraduationCap];

export function TimelineSection() {
  return (
    <div className="space-y-6">
      {timeline.map((item, index) => {
        const Icon = icons[index % icons.length];
        return (
          <motion.div key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className="grid gap-4 rounded-3xl border border-slate-700/60 bg-slate-950/80 p-6 shadow-glow sm:grid-cols-[0.9fr,0.8fr]">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{item.period}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 text-slate-300">
              <p className="text-sm font-semibold text-slate-100">{item.organization}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
