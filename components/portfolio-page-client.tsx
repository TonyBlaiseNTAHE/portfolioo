"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, ExternalLink, Mail, Send, Sparkles, Terminal } from "lucide-react";
import { BackToTop } from "./back-to-top";
import { CommandPalette } from "./command-palette";
import { ContactSection } from "./contact-section";
import { Footer } from "./footer";
import { ProjectGallery } from "./project-gallery";
import { ScrollProgress } from "./scroll-progress";
import { SectionHeading } from "./section-heading";
import { ServiceGrid } from "./services-grid";
import { SkillGrid } from "./skill-grid";
import { TestimonialGrid } from "./testimonial-grid";
import { TimelineSection } from "./timeline-section";
import { ThemeToggle } from "./theme-toggle";
import { achievements, heroLinks, heroTags, services } from "../lib/data";
import profilePhoto from "../img/IMG-20250423-WA0024.jpg";

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function PortfolioPageClient() {
  return (
    <>
      <ScrollProgress />
      <CommandPalette items={heroLinks} />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.16),_transparent_32%)]" />
      <main className="relative isolate overflow-hidden px-6 py-8 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/90 to-transparent" />
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between gap-4 pb-8 pt-4 sm:pt-6">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Software Engineering Portfolio</p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">Ntahe tony blaise</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </div>

          <section className="grid gap-12 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <motion.div initial="hidden" animate="visible" variants={heroVariants} transition={{ duration: 0.7, ease: "easeOut" }}>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-slate-900/80 px-4 py-2 text-sm text-cyan-200 shadow-glow backdrop-blur">
                <Sparkles className="h-4 w-4" /> Premium engineering portfolio
              </p>
              <div className="space-y-6">
                <div>
                  <p className="text-lg font-medium uppercase tracking-[0.28em] text-slate-400">Hello, I am</p>
                  <h2 className="mt-3 text-5xl font-semibold tracking-tight text-white sm:text-6xl">Ntahe tony blaise</h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                    Software Engineer specializing in full-stack web systems, AI-enabled backend services, and cloud-native architecture for world-class teams.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  {heroTags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300 shadow-sm backdrop-blur">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                    Explore projects <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/60 hover:text-cyan-200">
                    Contact me <Send className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
              <div className="absolute -top-10 right-4 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-cyan-500/15 bg-slate-950/85 p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.14),_transparent_28%)]" />
                <div className="relative flex flex-col items-center gap-6 text-center text-slate-100">
                  <div className="h-40 w-40 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-950 to-violet-500/10 p-1 shadow-xl">
                    <Image src={profilePhoto} alt="Ntahetonyblaise" width={160} height={160} className="h-full w-full rounded-full object-cover" priority />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Senior Candidate</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Technical problem solver</h3>
                  </div>
                  <div className="space-y-2 text-left text-sm leading-6 text-slate-300">
                    <p>Driven by clean code, robust systems, and scalable cloud architecture.</p>
                    <p>Building products that blend elegant UI with dependable backend workflows.</p>
                  </div>
                  <div className="grid w-full gap-3 sm:grid-cols-2">
                    <a href="#contact" className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500/20">
                      Hire me
                    </a>
                    <a href="/img/Tony%27s%20Resumeee.pdf" download className="rounded-2xl border border-cyan-400/30 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:text-white">
                      Download CV <Download className="inline h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.1 }}>
              <section id="about" className="mt-24 rounded-3xl border border-slate-700/60 bg-slate-900/80 p-8 shadow-xl shadow-slate-900/20 backdrop-blur-xl">
                <SectionHeading number="01" title="About Me" description="A concise professional story built for recruiters, scholarship committees, and enterprise decision-makers." />
                <div className="grid gap-8 lg:grid-cols-[1.25fr,0.85fr]">
                  <div className="space-y-5 text-slate-300">
                    <p className="text-lg leading-8">
                      A software engineering graduate who creates compelling digital experiences for web, cloud, and mobile that blend clean, thoughtful UIs with robust backend architecture. I love working on difficult problems, especially those involving AI, cloud and full-stack technologies.
                    </p>
                    <p className="leading-8 text-slate-300/90">
                      I combine pragmatism with elegance in my engineering practice. I translate business needs into simple architectures, automated flows and robust platforms to deliver impact.
                    </p>
                    <p className="leading-8 text-slate-300/90">
                      Learning has never stopped - whether it's optimising backend service, distributed system principles or safely deploying services on the production server.
                    </p>
                  </div>
                  <div className="grid gap-4 rounded-3xl border border-cyan-400/10 bg-slate-950/80 p-6 shadow-glow">
                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Education</p>
                      <p className="text-base leading-7 text-slate-200">BSc in Software Engineering with a focus on web development, cloud computing, and applied AI systems.</p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Career objective</p>
                      <p className="text-base leading-7 text-slate-200">
                        Seeking roles where I can build scalable backend APIs, ship end-to-end products, and contribute to teams solving hard problems at an international level.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Passion</p>
                      <p className="text-base leading-7 text-slate-200">
                        I care deeply about performance, accessibility, automation, and software that communicates clearly with users and stakeholders.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="skills" className="mt-24">
                <SectionHeading number="02" title="Skills" description="Technical proficiencies organized for the next-level engineering roles you want." />
                <SkillGrid />
              </section>

              <section id="projects" className="mt-24">
                <SectionHeading number="03" title="Featured Projects" description="Projects built with strong engineering principles and polished interfaces." />
                <ProjectGallery />
              </section>

              <section id="experience" className="mt-24">
                <SectionHeading number="04" title="Experience Timeline" description="A timeline that highlights education, internships, teamwork, and certifications." />
                <TimelineSection />
              </section>

              <section id="achievements" className="mt-24 rounded-3xl border border-slate-700/60 bg-slate-900/80 p-8 shadow-xl shadow-slate-900/20 backdrop-blur-xl">
                <SectionHeading number="05" title="Achievements" description="Awards, scholarships, leadership moments, and technical milestones." />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {achievements.map((item) => (
                    <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">{item.category}</p>
                      <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="services" className="mt-24">
                <SectionHeading number="06" title="Services" description="How I deliver engineering value across product, backend, and AI systems." />
                <ServiceGrid services={services} />
              </section>

              <section id="testimonials" className="mt-24">
                <SectionHeading number="07" title="Testimonials" description="Feedback from collaborators, mentors, and project partners." />
                <TestimonialGrid />
              </section>

              <section id="contact" className="mt-24">
                <SectionHeading number="08" title="Contact" description="Ready to collaborate on software engineering, AI integration, or cloud systems." />
                <ContactSection />
              </section>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
