import Link from "next/link";
import { ExternalLink, FolderGit, Mail } from "lucide-react";
import { heroLinks, contactDetails } from "../lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-700/60 bg-slate-950/90 px-6 py-10 text-slate-400 backdrop-blur-xl lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[1.5fr,1fr,1fr]">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Quick links</p>
          <div className="flex flex-wrap gap-3 text-sm">
            {heroLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.title}
              </a>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Contact</p>
          <p className="text-sm">{contactDetails.email}</p>
          <p className="text-sm">{contactDetails.phone}</p>
        </div>
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Connect</p>
          <div className="flex items-center gap-3 text-cyan-200">
            <Link href={contactDetails.linkedIn} className="transition hover:text-white" target="_blank">
              <ExternalLink className="h-5 w-5" />
            </Link>
            <Link href={contactDetails.github} className="transition hover:text-white" target="_blank">
              <FolderGit className="h-5 w-5" />
            </Link>
            <a href={`mailto:${contactDetails.email}`} className="transition hover:text-white">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-500">© {new Date().getFullYear()} Ntahetonyblaise. Built with Next.js, Tailwind, and thoughtful engineering.</p>
    </footer>
  );
}
