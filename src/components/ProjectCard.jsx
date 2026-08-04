import { Check, Database } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { cn } from "../utils/cn";
import Button from "./Button";
import TechBadge from "./TechBadge";

/**
 * Carte projet.
 * Variante "featured" : grande carte sur deux colonnes (HealthCare+).
 * Variante standard : carte verticale (Mini Boutique, FleetFlow).
 */
export default function ProjectCard({ project, index }) {
  const isFeatured = project.featured;

  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden rounded-[20px] border border-edge bg-panel shadow-[0_8px_24px_rgba(15,13,18,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/50 hover:shadow-[0_12px_28px_rgba(193,63,134,0.12)]",
        isFeatured ? "p-6 sm:p-10" : "p-6 sm:p-7"
      )}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-60 w-60 rounded-full bg-accent-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className={cn("relative", isFeatured && "lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-12")}>
        {/* ── Contenu ── */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-400">
              Projet 0{index + 1}
            </span>
            {isFeatured && (
              <span className="rounded-full border border-accent-400/20 bg-accent-500/10 px-2.5 py-0.5 text-[11px] font-medium text-accent-300">
                Projet phare
              </span>
            )}
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold text-zinc-100 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1.5 font-mono text-sm text-accent-400">{project.subtitle}</p>

          <p className="mt-4 max-w-xl leading-relaxed text-zinc-500">{project.description}</p>

          {project.crud && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Fonctionnalités CRUD
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.crud.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-edge bg-panel-2 px-3 py-1.5 text-[13px] text-zinc-700"
                  >
                    <Database className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {project.features.map((group) => (
              <div key={group.group}>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <span className="h-px w-4 bg-accent-400/60" aria-hidden="true" />
                  {group.group}
                </h4>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-500">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Stack & liens ── */}
        <div className={cn("mt-8 lg:mt-0", isFeatured && "lg:pt-2")}>
          <div className="rounded-2xl border border-edge bg-panel-2 p-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Stack technique
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechBadge key={tech.label} label={tech.label} techKey={tech.key} />
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  variant="secondary"
                  size="sm"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-edge bg-panel-2 text-zinc-700 hover:border-accent-400/50 hover:bg-accent-soft hover:text-accent-400"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
