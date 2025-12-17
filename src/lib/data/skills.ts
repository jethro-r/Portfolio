import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["PHP", "JavaScript", "TypeScript", "HTML", "CSS", "Ruby"],
  },
  {
    name: "Frameworks & Libraries",
    skills: ["React", "React Native", "Next.js", "Ruby on Rails"],
  },
  {
    name: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    name: "Tools & Platforms",
    skills: ["Git", "Docker", "WordPress", "WooCommerce"],
  },
];

export const allSkills = skillCategories.flatMap((category) => category.skills);
