import { skillLevels, type SkillLevel } from "@/lib/skills";
import { cn } from "@/lib/utils";

const levelStyles: Record<SkillLevel, string> = {
  professional: "border-accent/25 bg-accent/10 text-accent",
  practicing: "border-accent-2/25 bg-accent-2/10 text-accent-2",
  learning: "border-warning/30 bg-warning/10 text-warning",
};

export function LevelBadge({
  level,
  short = false,
  className,
}: {
  level: SkillLevel;
  short?: boolean;
  className?: string;
}) {
  const meta = skillLevels[level];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-5",
        levelStyles[level],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          level === "professional" && "bg-current",
          level === "practicing" && "bg-current/55",
          level === "learning" && "border border-current bg-transparent",
        )}
      />
      {short ? meta.shortLabel : meta.label}
    </span>
  );
}
