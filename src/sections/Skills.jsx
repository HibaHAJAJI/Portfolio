import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import Reveal from "../components/Reveal";
import { SKILL_GROUPS } from "../data/skills";

export default function Skills() {
  return (
    <section id="competences" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={2}
          eyebrow="Compétences"
          title="Ma boîte à outils technique"
          description="Les technologies que j'utilise pour concevoir des applications full stack, de l'API sécurisée jusqu'à l'interface utilisateur."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.id} delay={(i % 3) * 90} className="h-full">
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
