'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactItemProps {
  email: string;
  phone: string;
  location: string;
}

export function ContactItem({ email, phone, location }: ContactItemProps) {
  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
      color: 'from-orange-400 to-rose-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: phone,
      href: `tel:${phone}`,
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: location,
      href: undefined,
      color: 'from-violet-400 to-purple-500',
      bgColor: 'bg-violet-50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-yellow-50 p-6 md:p-8 border border-amber-200/50 shadow-md shadow-amber-200/20 hover:shadow-xl hover:shadow-amber-200/30 transition-all duration-300"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-300/30 to-yellow-300/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl shadow-lg shadow-amber-500/25">
            <Send className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Contact</h2>
        </div>

        <div className="space-y-3">
          {contactItems.map((item, idx) => {
            const Icon = item.icon;
            const Component = item.href ? motion.a : 'div';
            const componentProps = item.href
              ? {
                  href: item.href,
                  whileHover: { x: 4 },
                  whileTap: { scale: 0.98 },
                }
              : {};

            return (
              <Component
                key={item.label}
                {...componentProps}
                className={`flex items-center gap-3 p-3 ${item.bgColor}/70 backdrop-blur-sm rounded-2xl border border-${item.color.split('-')[1]}-200/50 hover:border-${item.color.split('-')[1]}-300/70 transition-all cursor-${item.href ? 'pointer' : 'default'}`}
              >
                <div className={`p-2 bg-gradient-to-br ${item.color} rounded-xl shadow-lg`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-500">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{item.value}</p>
                </div>
              </Component>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
