'use client';

import { useState, useEffect } from 'react';
import type { PersonalInfo } from '@/types';

const inputCls = 'w-full px-3 py-2.5 bg-slate-950/80 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-colors text-sm';
const labelCls = 'block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5';

export default function PersonalInfoPage() {
  const [info, setInfo] = useState<PersonalInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/personal')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setInfo(data.data);
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!info) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/personal', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(info),
      });
      const data = await res.json();
      setMessage(
        data.success
          ? { type: 'success', text: 'Personal info updated successfully.' }
          : { type: 'error', text: data.error || 'Failed to update.' }
      );
    } catch {
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
    } finally {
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

  if (!info) {
    return <div className="text-sm text-red-400 py-8">Failed to load personal info.</div>;
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-slate-100">Personal Information</h1>
        <p className="text-sm text-slate-500 mt-0.5">Your public contact and profile details</p>
      </div>

      {message && (
        <div className={`flex items-start gap-2.5 p-3.5 rounded-lg mb-6 text-sm ${
          message.type === 'success'
            ? 'bg-green-950/40 border border-green-900/50 text-green-400'
            : 'bg-red-950/40 border border-red-900/50 text-red-400'
        }`}>
          {message.type === 'success' ? (
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Name</label>
              <input type="text" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Title</label>
              <input type="text" value={info.title} onChange={(e) => setInfo({ ...info, title: e.target.value })} className={inputCls} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Email</label>
              <input type="email" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>Phone</label>
              <input type="text" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} className={inputCls} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Location</label>
              <input type="text" value={info.location} onChange={(e) => setInfo({ ...info, location: e.target.value })} className={inputCls} required />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input type="url" value={info.github} onChange={(e) => setInfo({ ...info, github: e.target.value })} className={inputCls} required />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Bio</label>
            <input type="text" value={info.shortBio} onChange={(e) => setInfo({ ...info, shortBio: e.target.value })} className={inputCls} required />
          </div>

          <div>
            <label className={labelCls}>Full Bio</label>
            <textarea
              value={info.bio}
              onChange={(e) => setInfo({ ...info, bio: e.target.value })}
              rows={5}
              className={`${inputCls} resize-none`}
              required
            />
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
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


