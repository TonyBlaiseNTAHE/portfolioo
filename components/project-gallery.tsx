"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, FolderGit, Monitor, Search } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../lib/data";

const projectVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ProjectGallery() {
  const [query, setQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const technologies = ["All", "Next.js", "React", "Node.js", "Spring Boot", "MongoDB", "Docker", "PostgreSQL"];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesQuery =
        project.title.toLowerCase().includes(query.toLowerCase()) || project.description.toLowerCase().includes(query.toLowerCase());
      const matchesTech = selectedTech === "All" || project.technologies.includes(selectedTech);
      return matchesQuery && matchesTech;
    });
  }, [query, selectedTech]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr),280px]">
        <label className="relative flex items-center rounded-3xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-slate-200 shadow-glow">
          <Search className="h-4 w-4 text-cyan-300" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            className="ml-3 w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setSelectedTech(tech)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${selectedTech === tech ? "bg-cyan-400/20 text-cyan-200" : "bg-slate-900/80 text-slate-300 hover:bg-slate-800"}`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article key={project.title} variants={projectVariants} initial="hidden" animate="visible" transition={{ duration: 0.4 }} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 shadow-glow">
            <div className="relative h-52 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-slate-950/70 p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),transparent_32%)]" />
              <div className="absolute inset-0 rounded-[2rem] border border-white/5" />
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-slate-700/20 bg-slate-950/85 p-5 backdrop-blur-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/80">Featured project</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Monitor className="h-4 w-4" />
                  <span className="text-sm">Illustrative preview</span>
                </div>
              </div>
            </div>
            <div className="space-y-5 p-6">
              <p className="text-slate-300">{project.description}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/80 p-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Technologies</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Challenges solved</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {project.challenges.map((challenge) => (
                      <li key={challenge}>• {challenge}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={project.demo} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400" target="_blank" rel="noreferrer">
                  Live Demo <ArrowRight className="h-4 w-4" />
                </a>
                <a href={project.repo} className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-200" target="_blank" rel="noreferrer">
                  GitHub <FolderGit className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
