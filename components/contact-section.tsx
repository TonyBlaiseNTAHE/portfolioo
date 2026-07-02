import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contactDetails } from "../lib/data";

export function ContactSection() {
  return (
    <div className="grid gap-12 lg:grid-cols-[0.95fr,0.95fr]">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Get in touch</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">Let’s build something meaningful.</h3>
          </div>
          <div className="space-y-4 text-slate-300">
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4">
              <Mail className="mt-1 h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-sm font-semibold text-white">Email</p>
                <p className="text-sm text-slate-400">{contactDetails.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4">
              <Phone className="mt-1 h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-sm font-semibold text-white">Phone</p>
                <p className="text-sm text-slate-400">{contactDetails.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4">
              <MapPin className="mt-1 h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-sm font-semibold text-white">Follow</p>
                <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-400">
                  <a href={contactDetails.linkedIn} target="_blank" rel="noreferrer" className="transition hover:text-cyan-200">LinkedIn</a>
                  <a href={contactDetails.github} target="_blank" rel="noreferrer" className="transition hover:text-cyan-200">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <form action="https://formspree.io/f/yourform" method="POST" className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-200">Name</label>
            <input name="name" className="mt-3 w-full rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/60" placeholder="ntahetonyblaise" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200">Email</label>
            <input name="email" type="email" className="mt-3 w-full rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/60" placeholder="ntahetonyblaise@gmail.com" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200">Message</label>
            <textarea name="message" rows={5} className="mt-3 w-full rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/60" placeholder="Describe your project or opportunity" required />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Send message <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
