import Reveal from "./Reveal";

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <Reveal className="max-w-2xl">
      <div className="flex items-center gap-3 font-mono text-sm">
        <span className="text-accent-400">0{index}.</span>
        <span className="uppercase tracking-[0.2em] text-zinc-500">{eyebrow}</span>
        <span className="h-px flex-1 bg-edge" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-zinc-500">{description}</p>
      )}
    </Reveal>
  );
}
