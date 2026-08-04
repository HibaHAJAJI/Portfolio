import { MapPin, Mail, Phone, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import TechBadge from "../components/TechBadge";
import { PROFILE } from "../data/profile";

const HIGHLIGHTS = [
  "Applications web robustes et performantes avec Java 21 et Spring Boot",
  "Sécurité : Spring Security, authentification JWT, gestion des rôles",
  "Qualité : tests unitaires JUnit 5 & Mockito, conteneurisation Docker, CI/CD",
];

const MAIN_STACK = [
  { label: "Java", key: "java" },
  { label: "Spring Boot", key: "springboot" },
  { label: "Spring Security", key: "springsecurity" },
  { label: "React", key: "react" },
  { label: "MySQL", key: "mysql" },
  { label: "Docker", key: "docker" },
  { label: "Redis", key: "redis" },
  { label: "JUnit 5", key: "junit5" },
];

export default function About() {
  const infoRows = [
    { icon: MapPin, label: "Localisation", value: PROFILE.location },
    { icon: Mail, label: "Email", value: PROFILE.email, href: PROFILE.emailHref },
    { icon: Phone, label: "Téléphone", value: PROFILE.phone, href: PROFILE.phoneHref },
  ];

  return (
    <section id="apropos" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={1}
          eyebrow="À propos"
          title="Développeuse Full Stack passionnée par le back-end Java"
          description="Un profil Junior motivé, orienté robustesse, sécurité et performance."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* ── Profil ── */}
          <Reveal>
            <div className="h-full rounded-2xl border border-edge bg-panel p-6 sm:p-8">
              <p className="leading-relaxed text-zinc-700">{PROFILE.about}</p>

              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Ce qui me motive
                </h3>
                <ul className="mt-4 space-y-3">
                  {HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-edge pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Stack principale
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {MAIN_STACK.map((tech) => (
                    <TechBadge key={tech.key} label={tech.label} techKey={tech.key} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Fiche rapide ── */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-edge bg-panel p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-zinc-900">Fiche rapide</h3>
                <dl className="mt-5 space-y-5">
                  {infoRows.map((row) => (
                    <div key={row.label} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-400/20 bg-accent-500/10 text-accent-400">
                        <row.icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <dt className="text-xs text-zinc-500">{row.label}</dt>
                        <dd className="truncate text-sm font-medium text-zinc-800">
                          {row.href ? (
                            <a
                              href={row.href}
                              className="transition-colors hover:text-accent-300"
                            >
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex gap-3 border-t border-edge pt-5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-edge bg-panel-2 px-3.5 py-2 text-sm font-medium text-zinc-700 transition-all duration-300 hover:border-accent-400/50 hover:text-accent-400"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-edge bg-panel-2 px-3.5 py-2 text-sm font-medium text-zinc-700 transition-all duration-300 hover:border-accent-400/50 hover:text-accent-400"
                  >
                    <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-accent-400/25 bg-accent-500/[0.06] p-6">
                <p className="text-sm leading-relaxed text-zinc-700">
                  <span className="font-semibold text-accent-300">Statut : </span>
                  {PROFILE.status}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
