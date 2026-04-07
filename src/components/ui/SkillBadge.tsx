"use client";

import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  skill: string;
  variant?: "default" | "small";
}

export default function SkillBadge({
  skill,
  variant = "default",
}: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-slate-800 font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-slate-200",
        variant === "default" && "px-4 py-2 text-sm",
        variant === "small" && "px-3 py-1 text-xs"
      )}
    >
      {skill}
    </span>
  );
}
