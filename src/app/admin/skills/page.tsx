'use client';

import { useState, useEffect } from 'react';

interface SkillItem {
  id: number;
  name: string;
}

interface SkillCategoryData {
  id: number;
  name: string;
  displayOrder: number;
  skills: string[];
  skillItems: SkillItem[];
}

export default function SkillsPage() {
  const [categories, setCategories] = useState<SkillCategoryData[]>([]);
  const [loading, setLoading] = useState(true);

  // New category state
  const [newCatName, setNewCatName] = useState('');
  const [addingCat, setAddingCat] = useState(false);

  // New skill state per category
  const [newSkills, setNewSkills] = useState<Record<number, string>>({});
  const [addingSkill, setAddingSkill] = useState<number | null>(null);
  const [deletingSkill, setDeletingSkill] = useState<number | null>(null);
  const [deletingCat, setDeletingCat] = useState<number | null>(null);

  const load = () => {
    fetch('/api/skills')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setCategories(d.data);
        setLoading(false);
      });
  };

  useEffect(() => { load(); }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setAddingCat(true);
    try {
      const res = await fetch('/api/skills/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCatName.trim(), display_order: categories.length }),
      });
      const data = await res.json();
      if (data.success) {
        setNewCatName('');
        load();
      }
    } finally {
      setAddingCat(false);
    }
  };

  const handleDeleteCategory = async (catId: number) => {
    if (!confirm('Are you sure you want to delete this category and all its skills? This action cannot be undone.')) return;
    setDeletingCat(catId);
    try {
      await fetch(`/api/skills/categories/${catId}`, { method: 'DELETE' });
      load();
    } finally {
      setDeletingCat(null);
    }
  };

  const handleAddSkill = async (categoryId: number) => {
    const name = newSkills[categoryId]?.trim();
    if (!name) return;
    setAddingSkill(categoryId);
    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, categoryId }),
      });
      const data = await res.json();
      if (data.success) {
        setNewSkills((p) => ({ ...p, [categoryId]: '' }));
        load();
      }
    } finally {
      setAddingSkill(null);
    }
  };

  const handleDeleteSkill = async (skillId: number) => {
    if (!confirm('Delete this skill?')) return;
    setDeletingSkill(skillId);
    try {
      await fetch(`/api/skills/${skillId}`, { method: 'DELETE' });
      load();
    } finally {
      setDeletingSkill(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex items-center gap-3 text-slate-500">
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-sm">Loading skills...</span>
        </div>
      </div>
    );
  }

  const totalSkills = categories.reduce((n, c) => n + c.skillItems.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-50">Skills</h1>
          <p className="text-sm text-slate-500">{totalSkills} skills across {categories.length} categories</p>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-200">{cat.name}</h3>
              <span className="text-xs text-slate-500">{cat.skillItems.length} skills</span>
            </div>

            <div className="p-4">
              {/* Skill badges */}
              <div className="flex flex-wrap gap-2 mb-4 min-h-[60px]">
                {cat.skillItems.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-950/40 border border-green-500/20 text-green-400/90 text-sm rounded-lg group"
                  >
                    {skill.name}
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      disabled={deletingSkill === skill.id}
                      className="w-4 h-4 flex items-center justify-center text-green-400/60 hover:text-red-400 hover:bg-red-950/30 rounded transition-colors disabled:opacity-40"
                      title={`Remove ${skill.name}`}
                    >
                      {deletingSkill === skill.id ? (
                        <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </button>
                  </span>
                ))}
                {cat.skillItems.length === 0 && (
                  <div className="w-full text-center py-4">
                    <span className="text-xs text-slate-600">No skills yet</span>
                  </div>
                )}
              </div>

              {/* Add skill inline */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkills[cat.id] || ''}
                  onChange={(e) => setNewSkills((p) => ({ ...p, [cat.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill(cat.id))}
                  placeholder="Add a skill..."
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
                />
                <button
                  onClick={() => handleAddSkill(cat.id)}
                  disabled={addingSkill === cat.id || !newSkills[cat.id]?.trim()}
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingSkill === cat.id ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : 'Add'}
                </button>
              </div>
            </div>

            {/* Delete category */}
            <div className="px-4 py-2 bg-slate-950/30 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => handleDeleteCategory(cat.id)}
                disabled={deletingCat === cat.id}
                className="text-xs text-slate-600 hover:text-red-400 transition-colors disabled:opacity-40"
              >
                {deletingCat === cat.id ? 'Deleting...' : 'Delete category'}
              </button>
            </div>
          </div>
        ))}

        {/* Add new category card */}
        <div className="bg-slate-900/30 border border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-slate-400 mb-4">Add New Category</h3>
          <form onSubmit={handleAddCategory} className="w-full max-w-xs space-y-3">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="e.g. Languages, Frameworks..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
              required
            />
            <button
              type="submit"
              disabled={addingCat || !newCatName.trim()}
              className="w-full px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {addingCat ? 'Adding...' : 'Create Category'}
            </button>
          </form>
        </div>
      </div>

      {categories.length === 0 && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-16 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/50 border border-slate-700 mb-4">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <p className="text-sm text-slate-500 mb-4">No skill categories yet</p>
          <p className="text-xs text-slate-600">Create your first category using the form above</p>
        </div>
      )}
    </div>
  );
}
