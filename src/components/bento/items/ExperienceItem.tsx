'use client';

import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, ArrowRight } from 'lucide-react';
import type { Experience } from '@/types';

interface ExperienceItemProps {
  experiences: Experience[];
}

export function ExperienceItem({ experiences }: ExperienceItemProps) {
  const workExperience = experiences.filter((e) => e.type === 'work').slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 p-6 md:p-8 border border-green-200/50 shadow-md shadow-green-200/20 hover:shadow-xl hover:shadow-green-200/30 transition-all duration-300 col-span-1 md:col-span-2 lg:col-span-2"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-300/30 to-emerald-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-lg shadow-green-500/25">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Experience</h2>
        </div>

        <div className="space-y-4">
          {workExperience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group/item relative p-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-green-200/50 hover:border-green-300/70 hover:bg-white/90 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{exp.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-600 font-medium mb-2">
                    <Building2 className="w-3.5 h-3.5" />
                    {exp.company}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-green-400 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
              </div>

              {/* Tech tags */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-green-100 text-green-700 rounded-lg text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.a
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          href="#experience"
          className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
        >
          View all experience
          <ArrowRight className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  );
}
