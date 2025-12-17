"use client";

import { motion } from "framer-motion";
import { SectionHeading, Card, SkillBadge } from "@/components/ui";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-900/50 py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Work Experience"
          subtitle="My professional journey and contributions"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-gradient-to-b from-cyan-400 via-purple-400 to-cyan-400 md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 z-10 hidden h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-400 md:left-1/2 md:block md:-translate-x-1/2" />

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <Card hover={true}>
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-50">
                          {experience.title}
                        </h3>
                        <p className="text-cyan-400">{experience.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                          {experience.period}
                        </span>
                        {experience.type === "hobby" && (
                          <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-300">
                            Hobby
                          </span>
                        )}
                        {experience.type === "volunteer" && (
                          <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
                            Volunteer
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mb-4 text-slate-400">{experience.description}</p>

                    <ul className="mb-4 space-y-2">
                      {experience.responsibilities.map((responsibility, respIndex) => (
                        <li
                          key={respIndex}
                          className="flex items-start gap-2 text-sm text-slate-400"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <SkillBadge
                          key={tech}
                          skill={tech}
                          index={techIndex}
                          variant="small"
                        />
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden w-1/2 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
