'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const inputCls = 'w-full px-3 py-2.5 bg-slate-950/80 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-colors text-sm';
const labelCls = 'block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5';

export default function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [id, setId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    githubUrl: '',
    liveUrl: '',
    imageUrl: '',
    featured: false,
    technologies: '',
  });

  const set = (k: keyof typeof formData, v: string | boolean) =>
    setFormData((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    params.then((p) => {
      setId(p.id);
      fetch(`/api/projects/${p.id}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.success) {
            const proj = data.data;
            setFormData({
              title: proj.title,
              description: proj.description,
              githubUrl: proj.githubUrl,
              liveUrl: proj.liveUrl || '',
              imageUrl: proj.imageUrl || '',
              featured: proj.featured,
              technologies: proj.technologies?.join(', ') || '',
            });
          }
          setLoading(false);
        });
    });
  }, [params]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          technologies: formData.technologies.split(',').map((t) => t.trim()).filter(Boolean),
          liveUrl: formData.liveUrl || null,
          imageUrl: formData.imageUrl || null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => router.push('/admin/projects'), 800);
      } else {
        setError(data.error || 'Failed to update');
        setSaving(false);
      }
    } catch {
      setError('An error occurred. Please try again.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-slate-500 py-8">
        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-100 transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <div className="mb-7">
        <h1 className="text-xl font-semibold text-slate-100">Edit Project</h1>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg mb-6 text-sm bg-red-950/40 border border-red-900/50 text-red-400">
          <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          {error}
        </div>
      )}
      {success && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg mb-6 text-sm bg-green-950/40 border border-green-900/50 text-green-400">
          <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Saved! Redirecting...
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
          <div>
            <label className={labelCls}>Title</label>
            <input type="text" value={formData.title} onChange={(e) => set('title', e.target.value)} className={inputCls} required />
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <textarea value={formData.description} onChange={(e) => set('description', e.target.value)} rows={3} className={`${inputCls} resize-none`} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input type="url" value={formData.githubUrl} onChange={(e) => set('githubUrl', e.target.value)} className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Live URL <span className="normal-case text-slate-600">(optional)</span></label>
              <input type="url" value={formData.liveUrl} onChange={(e) => set('liveUrl', e.target.value)} className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Image URL <span className="normal-case text-slate-600">(optional)</span></label>
            <input type="url" value={formData.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Technologies <span className="normal-case text-slate-600">(comma-separated)</span></label>
            <input type="text" value={formData.technologies} onChange={(e) => set('technologies', e.target.value)} className={inputCls} />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => set('featured', e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 bg-slate-950 accent-cyan-500"
            />
            <span className="text-sm text-slate-300">Featured project <span className="text-slate-500">(shown on homepage)</span></span>
          </label>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50">
            {saving ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
