"use client";

import { SectionHeading, SkillBadge } from "@/components/ui";
import type { SkillCategory } from "@/types";

interface SkillsProps {
  skills: SkillCategory[];
}

export default function Skills({ skills }: SkillsProps) {
  const skillCategories = skills;
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="The tools and technologies I work with"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div key={category.name} className="card-solid rounded-xl p-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-50">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge
                    key={skill}
                    skill={skill}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
