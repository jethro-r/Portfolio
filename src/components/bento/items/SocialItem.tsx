'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

function Github({ className }: { className?: string }) {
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

interface SocialItemProps {
  github: string;
}

export function SocialItem({ github }: SocialItemProps) {
  const socials = [
    {
      name: 'GitHub',
      icon: Github,
      url: github,
      color: 'from-gray-700 to-gray-900',
      hoverColor: 'hover:from-gray-800 hover:to-black',
      bgGradient: 'from-gray-100 to-gray-200',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 to-violet-50 p-6 md:p-8 border border-indigo-200/50 shadow-md shadow-indigo-200/20 hover:shadow-xl hover:shadow-indigo-200/30 transition-all duration-300"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-300/30 to-violet-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-2xl shadow-lg shadow-indigo-500/25">
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Connect</h2>
        </div>

        <div className="space-y-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all group/link"
              >
                <div className={`p-3 bg-gradient-to-br ${social.color} ${social.hoverColor} rounded-xl shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 group-hover/link:text-gray-700 transition-colors">
                    {social.name}
                  </p>
                  <p className="text-xs text-gray-500 group-hover/link:text-gray-600 transition-colors">
                    View my work
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover/link:text-gray-600 transition-colors" />
              </motion.a>
            );
          })}
        </div>

        <div className="mt-4 p-3 bg-white/50 backdrop-blur-sm rounded-xl border border-indigo-200/50">
          <p className="text-xs text-gray-600 text-center">
            Let's build something amazing together
          </p>
        </div>
      </div>
    </motion.div>
  );
}
