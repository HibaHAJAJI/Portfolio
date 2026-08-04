import { Circle } from "lucide-react";
import { TECH_ICONS } from "./techIcons";

/** Petit badge technologique : icône de marque + libellé. */
export default function TechBadge({ label, techKey, className = "" }) {
  const entry = TECH_ICONS[techKey];
  const Icon = entry?.Icon || Circle;
  const color = entry?.color || "#a1a1aa";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-edge bg-panel-2 px-3 py-1.5 text-[13px] font-medium text-zinc-700 transition-colors duration-300 hover:border-accent-400/40 hover:text-accent-400 ${className}`}
    >
      <Icon style={{ color }} className="h-4 w-4 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
