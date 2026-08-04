import { GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { EDUCATION } from "../data/education";

export default function Education() {
  return (
    <section id="formation" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={4}
          eyebrow="Formation"
          title="Parcours de formation"
          description="Un parcours combinant développement web full stack et bases solides en réseaux informatiques."
        />

        <div className="relative mx-auto mt-14 max-w-2xl">
          {/* Ligne verticale */}
          <div
            className="absolute bottom-4 left-[19px] top-2 w-px bg-linear-to-b from-accent-500/60 via-edge to-transparent"
            aria-hidden="true"
          />

          <ol className="space-y-10">
            {EDUCATION.map((entry, i) => (
              <Reveal key={entry.title} delay={i * 110}>
                <li className="relative flex gap-5 sm:gap-6">
                  <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent-400/30 bg-panel text-accent-400 shadow-lg shadow-black/20">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="flex-1 rounded-2xl border border-edge bg-panel p-6 transition-all duration-300 hover:border-accent-400/40">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-lg border border-accent-400/30 bg-accent-500/15 px-3 py-1 font-mono text-xs font-semibold tracking-wide text-pink-200/95 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                        {entry.period}
                      </span>
                      {entry.current && (
                        <span className="rounded-full border border-accent-400/30 bg-accent-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-pink-200/95 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                          En cours
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-zinc-100">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-500">{entry.school}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
                      {entry.location}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
