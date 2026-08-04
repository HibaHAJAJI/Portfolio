import { useEffect, useState } from "react";
import { Menu, X, Download, Moon, Sun } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/profile";
import { cn } from "../utils/cn";

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Surlignage de la section visible (scrollspy)
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-edge/90 bg-panel/90 shadow-[0_8px_24px_rgba(193,63,134,0.12)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <a
          href="#accueil"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-bold text-zinc-100"
          aria-label="Hiba HAJAJI — retour à l'accueil"
        >
          <span className="text-zinc-500">&lt;</span>
          <span className="text-accent-400">Hiba</span>
          <span className="text-zinc-500"> /&gt;</span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  active === link.href.slice(1)
                    ? "text-accent-400"
                    : "text-zinc-600 hover:text-accent-400"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Changer de thème"
            title={theme === "dark" ? "Mode clair" : "Mode sombre"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-edge bg-panel text-zinc-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
          >
            {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* CV desktop */}
          <a
            href={PROFILE.cvUrl}
            className="inline-flex items-center gap-2 rounded-xl border border-edge bg-panel px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Télécharger mon CV
          </a>
        </div>

        {/* Burger mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Changer de thème"
            title={theme === "dark" ? "Mode clair" : "Mode sombre"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-edge bg-panel text-zinc-700 transition-colors hover:border-accent-400/50 hover:text-accent-400"
          >
            {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-edge bg-panel text-zinc-700 transition-colors hover:border-accent-400/50 hover:text-accent-400"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        className={cn(
          "overflow-hidden border-edge bg-panel/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out lg:hidden",
          open ? "max-h-[520px] border-b opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="space-y-1 px-5 pb-6 pt-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors",
                  active === link.href.slice(1)
                    ? "bg-accent-500/10 text-accent-400"
                    : "text-zinc-700 hover:bg-panel-2 hover:text-accent-400"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={PROFILE.cvUrl}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-accent-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Télécharger mon CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
