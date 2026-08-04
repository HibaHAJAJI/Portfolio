import { Languages as LanguagesIcon } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { LANGUAGES } from "../data/languages";

export default function Languages() {
  return (
    <section id="langues" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index={6} eyebrow="Langues" title="Langues" />

        <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-3">
          {LANGUAGES.map((lang, i) => (
            <Reveal key={lang.language} delay={i * 110} className="h-full">
              <div className="flex h-full flex-col items-center rounded-2xl border border-edge bg-panel px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40 hover:shadow-[0_10px_24px_rgba(193,63,134,0.1)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-400/20 bg-accent-500/10 text-accent-400">
                  <LanguagesIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-zinc-100">
                  {lang.language}
                </h3>
                <span className="mt-2 rounded-full border border-accent-400/25 bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-300">
                  {lang.level}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
