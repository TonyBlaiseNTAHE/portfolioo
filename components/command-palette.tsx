"use client";

import { useEffect, useMemo, useState } from "react";
import { Content, Overlay, Portal, Root } from "@radix-ui/react-dialog";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";

interface CommandItem {
  title: string;
  href: string;
}

interface CommandPaletteProps {
  items: CommandItem[];
}

export function CommandPalette({ items }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  }, [items, query]);

  return (
    <Root open={open} onOpenChange={setOpen}>
      <Portal>
        <Overlay className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm" />
        <Content className="fixed left-1/2 top-1/2 z-50 w-[min(95vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-slate-700/70 bg-slate-950/95 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="flex items-center gap-3 rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3">
            <Search className="h-5 w-5 text-cyan-300" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search sections..."
              className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            />
          </div>
          <div className="mt-4 space-y-2">
            {filtered.length === 0 ? (
              <p className="rounded-2xl bg-slate-900/80 p-4 text-sm text-slate-400">No matching command found.</p>
            ) : (
              filtered.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-4 text-sm text-slate-100 transition hover:border-cyan-400/40 hover:bg-slate-800"
                  )}
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500">Navigate to {item.title} section</p>
                </a>
              ))
            )}
          </div>
          <p className="mt-4 text-right text-xs uppercase tracking-[0.3em] text-slate-500">Press Cmd/Ctrl + K</p>
        </Content>
      </Portal>
    </Root>
  );
}
