interface SectionHeadingProps {
  number: string;
  title: string;
  description: string;
}

export function SectionHeading({ number, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">{number}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      </div>
      <p className="max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
