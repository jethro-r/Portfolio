'use client';

import { motion } from 'framer-motion';
import { Rocket, ExternalLink, Star } from 'lucide-react';
import type { Project } from '@/types';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ProjectsItemProps {
  projects: Project[];
}

export function ProjectsItem({ projects }: ProjectsItemProps) {
  const featuredProjects = projects.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 md:p-8 border border-blue-200/50 shadow-md shadow-blue-200/20 hover:shadow-xl hover:shadow-blue-200/30 transition-all duration-300 col-span-1 md:col-span-2 lg:col-span-4"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-300/30 to-indigo-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl shadow-lg shadow-blue-500/25">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Featured Projects</h2>
          </div>
          <motion.a
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            href={projects[0]?.githubUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            View all
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProjects.map((project, idx) => (
            <motion.a
              key={project.id}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group/project relative p-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-blue-200/50 hover:border-blue-300/70 hover:bg-white hover:shadow-xl hover:shadow-blue-200/20 transition-all duration-300"
            >
              {/* Project header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-bold text-gray-900 group-hover/project:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                {project.featured && (
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400 flex-shrink-0" />
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              {/* Tech stack */}
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              )}

              {/* Links */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200/50">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>View Code</span>
                </div>
                {project.liveUrl && (
                  <>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </div>
                  </>
                )}
              </div>

              {/* Hover decoration */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-indigo-500/0 group-hover/project:from-blue-500/5 group-hover/project:to-indigo-500/5 transition-all duration-300 -z-10" />
            </motion.a>
          ))}
        </div>

        <motion.a
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          href={projects[0]?.githubUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden inline-flex items-center gap-2 mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          View all projects
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  );
}
