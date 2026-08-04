import { cn } from "../utils/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50";

const variants = {
  primary:
    "bg-accent-500 text-zinc-950 shadow-lg shadow-accent-500/20 hover:bg-accent-400 hover:shadow-accent-400/30 hover:-translate-y-0.5",
  secondary:
    "border border-edge bg-panel text-zinc-100 hover:border-accent-400/50 hover:text-accent-300 hover:bg-panel-2 hover:-translate-y-0.5",
  ghost: "text-zinc-300 hover:text-accent-300 hover:bg-white/[0.04]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-[15px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
