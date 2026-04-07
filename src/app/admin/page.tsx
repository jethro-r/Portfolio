import Link from 'next/link';
import { getDatabase } from '@/lib/db';

const statConfig = [
  {
    name: 'Experiences',
    href: '/admin/experiences',
    addHref: '/admin/experiences/new',
    iconColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/20',
    bgColor: 'bg-cyan-500/5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: 'Projects',
    href: '/admin/projects',
    addHref: '/admin/projects/new',
    iconColor: 'text-purple-400',
    borderColor: 'border-purple-500/20',
    bgColor: 'bg-purple-500/5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    name: 'Skills',
    href: '/admin/skills',
    addHref: '/admin/skills',
    iconColor: 'text-green-400',
    borderColor: 'border-green-500/20',
    bgColor: 'bg-green-500/5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    name: 'Education',
    href: '/admin/education',
    addHref: '/admin/education/new',
    iconColor: 'text-amber-400',
    borderColor: 'border-amber-500/20',
    bgColor: 'bg-amber-500/5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    name: 'Recommendations',
    href: '/admin/recommendations',
    addHref: '/admin/recommendations/new',
    iconColor: 'text-pink-400',
    borderColor: 'border-pink-500/20',
    bgColor: 'bg-pink-500/5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

export default function AdminPage() {
  const db = getDatabase();

  const counts: Record<string, number> = {
    Experiences: (db.prepare('SELECT COUNT(*) as count FROM experiences').get() as { count: number }).count,
    Projects: (db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }).count,
    Skills: (db.prepare('SELECT COUNT(*) as count FROM skills').get() as { count: number }).count,
    Education: (db.prepare('SELECT COUNT(*) as count FROM education').get() as { count: number }).count,
    Recommendations: (db.prepare('SELECT COUNT(*) as count FROM recommendations').get() as { count: number }).count,
  };

  // Get recent items for activity feed
  const recentExperiences = db.prepare(`
    SELECT id, title, company, created_at
    FROM experiences
    ORDER BY updated_at DESC
    LIMIT 3
  `).all() as Array<{ id: number; title: string; company: string; created_at: string }>;

  const recentProjects = db.prepare(`
    SELECT id, title, created_at
    FROM projects
    ORDER BY updated_at DESC
    LIMIT 3
  `).all() as Array<{ id: number; title: string; created_at: string }>;

  // Format date relative to now
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header with greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back! Here's an overview of your portfolio.</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statConfig.map((s) => (
          <Link
            key={s.name}
            href={s.href}
            className={`group ${s.bgColor} border ${s.borderColor} rounded-xl p-4 hover:border-opacity-60 transition-all`}
          >
            <div className={`flex items-center justify-between mb-3`}>
              <div className={`${s.iconColor}`}>{s.icon}</div>
              <svg className="w-4 h-4 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-slate-100">{counts[s.name]}</p>
            <p className="text-xs text-slate-500 mt-0.5 uppercase tracking-wide">{s.name}</p>
          </Link>
        ))}
      </div>

      {/* Two column layout for Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800">
              <h2 className="text-sm font-semibold text-slate-200">Quick Actions</h2>
              <p className="text-xs text-slate-500 mt-0.5">Add new content</p>
            </div>
            <div className="p-3 space-y-1.5">
              <Link
                href="/admin/experiences/new"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all group"
              >
                <span className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
                Add Experience
              </Link>
              <Link
                href="/admin/projects/new"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all group"
              >
                <span className="p-1.5 rounded bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
                Add Project
              </Link>
              <Link
                href="/admin/education/new"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all group"
              >
                <span className="p-1.5 rounded bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
                Add Education
              </Link>
              <Link
                href="/admin/personal"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all group"
              >
                <span className="p-1.5 rounded bg-slate-700/50 text-slate-400 group-hover:bg-slate-700 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </span>
                Edit Personal Info
              </Link>
            </div>
          </div>

          {/* Export */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden mt-6">
            <div className="px-5 py-4 border-b border-slate-800">
              <h2 className="text-sm font-semibold text-slate-200">Export</h2>
              <p className="text-xs text-slate-500 mt-0.5">Download documents</p>
            </div>
            <div className="p-3 space-y-1.5">
              <a
                href="/api/export/cv"
                target="_blank"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all"
              >
                <span className="p-1.5 rounded bg-cyan-500/10 text-cyan-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </span>
                Download CV
              </a>
              <a
                href="/api/export/portfolio"
                target="_blank"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all"
              >
                <span className="p-1.5 rounded bg-slate-700/50 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </span>
                Full Portfolio PDF
              </a>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-200">Recent Activity</h2>
                <p className="text-xs text-slate-500 mt-0.5">Recently updated content</p>
              </div>
            </div>

            <div className="divide-y divide-slate-800">
              {/* Recent Experiences */}
              {recentExperiences.map((exp) => (
                <Link
                  key={`exp-${exp.id}`}
                  href={`/admin/experiences/${exp.id}`}
                  className="px-5 py-4 flex items-start gap-4 hover:bg-slate-800/30 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">{exp.title}</p>
                    <p className="text-xs text-slate-500">{exp.company}</p>
                  </div>
                  <span className="text-xs text-slate-600 whitespace-nowrap">{formatDate(exp.created_at)}</span>
                </Link>
              ))}

              {/* Recent Projects */}
              {recentProjects.map((proj) => (
                <Link
                  key={`proj-${proj.id}`}
                  href={`/admin/projects/${proj.id}`}
                  className="px-5 py-4 flex items-start gap-4 hover:bg-slate-800/30 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 group-hover:text-purple-400 transition-colors">{proj.title}</p>
                    <p className="text-xs text-slate-500">Project</p>
                  </div>
                  <span className="text-xs text-slate-600 whitespace-nowrap">{formatDate(proj.created_at)}</span>
                </Link>
              ))}

              {recentExperiences.length === 0 && recentProjects.length === 0 && (
                <div className="px-5 py-10 text-center">
                  <p className="text-sm text-slate-500">No recent activity</p>
                  <p className="text-xs text-slate-600 mt-1">Start adding content to see it here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
