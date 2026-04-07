'use client';

import { motion } from 'framer-motion';
import { User, MapPin, Sparkles } from 'lucide-react';

interface AboutItemProps {
  bio: string;
  location: string;
}

export function AboutItem({ bio, location }: AboutItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 to-pink-50 p-6 md:p-8 border border-rose-200/50 shadow-md shadow-rose-200/20 hover:shadow-xl hover:shadow-rose-200/30 transition-all duration-300"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-300/30 to-pink-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl shadow-lg shadow-rose-500/25">
            <User className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">About Me</h2>
        </div>

        <p className="text-gray-700 leading-relaxed mb-5 text-sm">
          {bio}
        </p>

        <div className="flex items-center gap-2 inline-flex px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-rose-200/50">
          <MapPin className="w-4 h-4 text-rose-500" />
          <span className="text-sm font-medium text-gray-700">{location}</span>
        </div>

        {/* Decorative sparkles */}
        <Sparkles className="absolute bottom-4 right-4 w-8 h-8 text-rose-300/50 group-hover:text-rose-400/70 transition-colors" />
      </div>
    </motion.div>
  );
}
