import { ArrowRight, Download, Send, MapPin } from "lucide-react";
import { SiOpenjdk, SiSpringboot, SiReact } from "react-icons/si";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Button from "./Button";
import Terminal from "./Terminal";
import { PROFILE } from "../data/profile";
import cv from "../data/cv/Hiba-Hajaji-CV.pdf";

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      {/* Décor de fond */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid" />
        <div className="glow-accent absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full" />
        <div className="absolute -right-32 top-1/3 h-72 w-72 rounded-full bg-accent-500/[0.06] blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* ── Colonne texte ── */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-edge bg-panel px-4 py-1.5 text-[13px] text-zinc-700">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            Disponible pour un stage de pré-embauche ou un premier emploi
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.4rem]">
            Hiba HAJAJI
          </h1>

          <p className="mt-4 font-display text-2xl font-semibold sm:text-[1.7rem]">
            <span className="text-gradient">Développeuse Full Stack Java</span>
          </p>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-zinc-600">
            <span>Spring Boot</span>
            <span className="text-accent-500" aria-hidden="true">
              •
            </span>
            <span>React</span>
            <span className="hidden h-1 w-1 rounded-full bg-zinc-600 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projets" size="lg">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              Voir mes projets
            </Button>
            <a
              href={cv}
              download="Hiba-Hajaji-CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50 border border-edge bg-panel text-zinc-900 hover:border-accent-400/50 hover:text-accent-400 hover:bg-panel-2 hover:-translate-y-0.5 px-6 py-3 text-[15px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Télécharger mon CV
            </a>
            <Button href="#contact" size="lg" variant="ghost">
              <Send className="h-4 w-4" aria-hidden="true" />
              Me contacter
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <a
              href={PROFILE.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-panel text-zinc-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-panel text-zinc-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
            >
              <FaLinkedinIn className="h-5 w-5" />
            </a>
            <span className="ml-1 h-px w-12 bg-edge" aria-hidden="true" />
            <span className="font-mono text-xs text-zinc-500">// réseaux</span>
          </div>
        </div>

        {/* ── Visuel : terminal + badges flottants ── */}
        <div className="relative lg:pl-4">
          <Terminal />

          <div
            className="absolute -left-2 top-10 hidden animate-floaty items-center gap-2 rounded-xl border border-edge bg-panel px-3 py-2 text-xs font-medium text-zinc-700 shadow-lg shadow-black/20 sm:flex"
            aria-hidden="true"
          >
            <SiOpenjdk className="h-4 w-4 text-[#f89820]" />
            Java 21
          </div>
          <div
            className="absolute -right-2 top-1/3 hidden animate-floaty items-center gap-2 rounded-xl border border-edge bg-panel px-3 py-2 text-xs font-medium text-zinc-700 shadow-lg shadow-black/20 sm:flex"
            style={{ animationDelay: "1.4s" }}
            aria-hidden="true"
          >
            <SiSpringboot className="h-4 w-4 text-[#6db33f]" />
            Spring Boot
          </div>
          <div
            className="absolute -bottom-5 left-8 hidden animate-floaty items-center gap-2 rounded-xl border border-edge bg-panel px-3 py-2 text-xs font-medium text-zinc-700 shadow-lg shadow-black/20 sm:flex"
            style={{ animationDelay: "2.6s" }}
            aria-hidden="true"
          >
            <SiReact className="h-4 w-4 text-[#61dafb]" />
            React
          </div>
        </div>
      </div>
    </section>
  );
}
