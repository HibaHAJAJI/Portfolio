import { Award, BadgeCheck } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { CERTIFICATIONS } from "../data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={5}
          eyebrow="Certifications"
          title="Certifications"
          description="Des certifications qui consolident mes bases en programmation et en réseaux informatiques."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 110} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-edge bg-panel p-6 shadow-[0_8px_24px_rgba(15,13,18,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/50 hover:shadow-[0_12px_28px_rgba(193,63,134,0.12)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-400/20 bg-accent-soft text-accent-400 transition-colors duration-300 group-hover:border-accent-400/40 group-hover:bg-accent-soft">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>

                <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent-400/20 bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent-400">
                  <BadgeCheck className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
                  Certification
                </span>

                <h3 className="mt-3 font-display text-base font-semibold leading-snug text-zinc-100">
                  {cert.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
