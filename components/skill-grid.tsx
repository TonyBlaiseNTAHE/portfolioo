"use client";

import { motion } from "framer-motion";
import { skills } from "../lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function SkillGrid() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {skills.map((skill) => (
        <motion.div key={skill.title} variants={item} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold text-white">{skill.title}</h3>
            <span className="text-sm text-cyan-300">{skill.level}%</span>
          </div>
          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 transition-all" style={{ width: `${skill.level}%` }} />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
