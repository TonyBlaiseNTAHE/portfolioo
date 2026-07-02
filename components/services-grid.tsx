import { Cpu, Database, Layers, Server, Sparkles, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Code: Sparkles,
  Server: Server,
  Database: Database,
  Cpu: Cpu,
  Layers: Layers,
};

type ServiceItem = {
  title: string;
  description: string;
  icon: string;
};

interface ServiceGridProps {
  services: ServiceItem[];
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => {
        const Icon = iconMap[service.icon] ?? Sparkles;
        return (
          <div key={service.title} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
          </div>
        );
      })}
    </div>
  );
}
