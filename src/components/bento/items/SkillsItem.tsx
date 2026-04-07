'use client';

import { motion } from 'framer-motion';
import { Wrench, Code, Palette, Server } from 'lucide-react';

interface SkillsItemProps {
  skills: Array<{ name: string; skills: string[] }>;
}

const categoryIcons: Record<string, any> = {
  'Frontend': Palette,
  'Backend': Server,
  'Languages': Code,
  'Tools': Wrench,
};

const categoryColors: Record<string, string> = {
  'Frontend': 'from-cyan-400 to-blue-500',
  'Backend': 'from-emerald-400 to-teal-500',
  'Languages': 'from-violet-400 to-purple-500',
  'Tools': 'from-amber-400 to-orange-500',
};

export function SkillsItem({ skills }: SkillsItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-50 to-cyan-50 p-6 md:p-8 border border-teal-200/50 shadow-md shadow-teal-200/20 hover:shadow-xl hover:shadow-teal-200/30 transition-all duration-300"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-300/30 to-cyan-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl shadow-lg shadow-teal-500/25">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Skills</h2>
        </div>

        <div className="space-y-4">
          {skills.slice(0, 3).map((category, idx) => {
            const Icon = categoryIcons[category.name] || Code;
            const gradient = categoryColors[category.name] || 'from-gray-400 to-gray-500';

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group/skill"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-1.5 bg-gradient-to-br ${gradient} rounded-lg`}>
                    <Icon className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{category.name}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-white/80 backdrop-blur-sm text-gray-700 rounded-xl text-xs font-medium border border-teal-200/50 group-hover/skill:border-teal-300/70 transition-all hover:shadow-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
