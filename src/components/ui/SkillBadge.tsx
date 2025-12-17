"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SkillBadgeProps {
  skill: string;
  index?: number;
  variant?: "default" | "small";
}

export default function SkillBadge({
  skill,
  index = 0,
  variant = "default",
}: SkillBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center rounded-full bg-slate-800/80 font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-slate-200",
        variant === "default" && "px-4 py-2 text-sm",
        variant === "small" && "px-3 py-1 text-xs"
      )}
    >
      {skill}
    </motion.span>
  );
}
