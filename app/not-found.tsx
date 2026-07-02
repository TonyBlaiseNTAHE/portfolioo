import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-12 text-center text-white">
      <div className="rounded-3xl border border-cyan-400/10 bg-slate-900/80 px-8 py-10 shadow-xl shadow-cyan-500/10 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">The page you are looking for may have moved or no longer exists. Let’s bring you back to the portfolio hub.</p>
        <Link href="/" className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Return home
        </Link>
      </div>
    </main>
  );
}
