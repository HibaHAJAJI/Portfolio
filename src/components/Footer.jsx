import { MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { PROFILE } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <p className="font-display text-xl font-bold text-zinc-100">{PROFILE.name}</p>
            <p className="mt-1.5 font-mono text-sm text-zinc-500">
              Développeuse Full Stack Java | Spring Boot | React
            </p>
          </div>

          <p className="flex items-center gap-1.5 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-accent-400" aria-hidden="true" />
            {PROFILE.location}
          </p>

          <div className="flex items-center gap-3 text-sm">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-accent-400"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <span className="h-1 w-1 rounded-full bg-zinc-700" aria-hidden="true" />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-accent-400"
            >
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          <p className="text-xs text-zinc-500">© 2026 {PROFILE.name}</p>
        </div>
      </div>
    </footer>
  );
}
