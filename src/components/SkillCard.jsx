import { Braces, Server, Layout, FlaskConical, GitBranch, Database, Kanban } from "lucide-react";
import TechBadge from "./TechBadge";

const GROUP_ICONS = {
  code: Braces,
  backend: Server,
  frontend: Layout,
  tests: FlaskConical,
  devops: GitBranch,
  database: Database,
  project: Kanban,
};

export default function SkillCard({ group }) {
  const GroupIcon = GROUP_ICONS[group.icon] || Braces;

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-edge bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40 hover:bg-panel-2 hover:shadow-[0_10px_24px_rgba(193,63,134,0.12)]">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-400/20 bg-accent-500/10 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500/15">
          <GroupIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-semibold text-zinc-100">{group.title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <TechBadge key={skill.key} label={skill.label} techKey={skill.key} />
        ))}
      </div>
    </div>
  );
}
