import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { PROJECTS } from "../data/projects";

export default function Projects() {
  const [featured, ...others] = PROJECTS;

  return (
    <section id="projets" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={3}
          eyebrow="Projets"
          title="Projets réalisés"
          description="Des applications complètes : backend sécurisé Spring Boot, frontend React, base de données, conteneurisation Docker et intégration continue."
        />

        <div className="mt-12 space-y-8">
          {/* Projet phare */}
          <Reveal>
            <ProjectCard project={featured} index={0} />
          </Reveal>

          {/* Autres projets */}
          <div className="grid gap-8 lg:grid-cols-2">
            {others.map((project, i) => (
              <Reveal key={project.id} delay={i * 110} className="h-full">
                <ProjectCard project={project} index={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
