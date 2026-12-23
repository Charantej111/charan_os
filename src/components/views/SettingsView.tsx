import React, { useState } from 'react';
import { Check, Copy, Download, Moon, RotateCcw, Sun, Upload } from 'lucide-react';
import { useCharanStore } from '../../store/useCharanStore';
import { useTheme } from '../../store/useTheme';
import { cn } from '../../lib/utils';

const SQL_SNIPPET = `create table if not exists public.charan_os_state (
  id text primary key default 'default',
  user_name text not null default 'Charan',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

grant select, insert, update on table public.charan_os_state to anon, authenticated;

alter table public.charan_os_state enable row level security;

create policy "Allow anon read write charan_os_state"
  on public.charan_os_state for all
  to anon, authenticated
  using (true) with check (true);`;

export const SettingsView: React.FC = () => {
  const { state, dispatch, pushCloud, pullCloud, syncing } = useCharanStore();
  const { theme, setTheme } = useTheme();
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopySql = async () => {
    await navigator.clipboard.writeText(SQL_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handlePush = async () => {
    setStatusMsg('Syncing to Supabase…');
    const res = await pushCloud();
    setStatusMsg(res.ok ? 'Synced to Supabase.' : `Error: ${res.error}`);
  };

  const handlePull = async () => {
    setStatusMsg('Pulling from Supabase…');
    const res = await pullCloud();
    setStatusMsg(res.ok ? 'Restored latest snapshot.' : `Error: ${res.error}`);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `charan-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.caseStudies)) {
          setStatusMsg('Backup JSON is missing required CHARAN OS fields.');
          return;
        }
        dispatch({ type: 'REPLACE_STATE', state: parsed });
        setStatusMsg('Backup imported.');
      } catch {
        setStatusMsg('Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-[860px] mx-auto space-y-6 pb-8">
      <header>
        <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ring)' }}>
          Storage & Preferences
        </p>
        <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
          Settings & Cloud Sync
        </h1>
      </header>

      {/* Profile & Appearance */}
      <section className="ed-card p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
        <div>
          <label className="block text-[11.5px] font-bold mb-1.5" style={{ color: 'var(--text-soft)' }}>
            Display name
          </label>
          <input
            value={state.userName}
            onChange={(e) => dispatch({ type: 'SET_USER_NAME', name: e.target.value })}
            placeholder="Your name"
            className="ed-input w-full px-3.5 py-2 text-[13px] font-semibold"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-bold mb-1.5" style={{ color: 'var(--text-soft)' }}>
            Appearance
          </label>
          <div
            className="inline-flex w-full items-center rounded-full p-1"
            style={{ backgroundColor: 'var(--bg-card-soft)', border: '1px solid var(--border-hair)' }}
          >
            <button
              onClick={() => setTheme('light')}
              className={cn(
                'flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-bold transition-all cursor-pointer',
                theme === 'light' ? 'bg-white text-[#17171C] shadow-xs' : 'opacity-70 hover:opacity-100'
              )}
            >
              <Sun className="h-3.5 w-3.5" /> Light
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={cn(
                'flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-bold transition-all cursor-pointer',
                theme === 'dark' ? 'bg-[#262838] text-white shadow-xs' : 'opacity-70 hover:opacity-100'
              )}
            >
              <Moon className="h-3.5 w-3.5" /> Dark
            </button>
          </div>
        </div>
      </section>

      {/* Supabase Sync */}
      <section className="ed-card p-6 space-y-4">
        <div>
          <h2 className="text-[16px] font-extrabold">Supabase sync</h2>
          <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {state.supabase.lastSyncedAt
              ? `Last synced ${new Date(state.supabase.lastSyncedAt).toLocaleString()}`
              : 'Data saves locally automatically. Connect your dedicated Supabase project for cloud sync.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11.5px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
              Project URL
            </label>
            <input
              value={state.supabase.url}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { url: e.target.value } })
              }
              placeholder="https://xyz.supabase.co"
              className="ed-input w-full px-3 py-2 text-[12.5px]"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
              Publishable / Anon key
            </label>
            <input
              type="password"
              value={state.supabase.anonKey}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { anonKey: e.target.value } })
              }
              placeholder="sb_publishable_..."
              className="ed-input w-full px-3 py-2 text-[12.5px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            onClick={handlePush}
            disabled={syncing}
            className="ed-btn-dark px-4 py-2 text-[12.5px] cursor-pointer disabled:opacity-50"
          >
            Push to cloud
          </button>
          <button
            onClick={handlePull}
            disabled={syncing}
            className="ed-btn-soft px-4 py-2 text-[12.5px] cursor-pointer disabled:opacity-50"
          >
            Pull from cloud
          </button>
          <label className="ml-auto inline-flex items-center gap-2 text-[12.5px] font-semibold cursor-pointer" style={{ color: 'var(--text-muted)' }}>
            <input
              type="checkbox"
              checked={state.supabase.enabled}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { enabled: e.target.checked } })
              }
              className="accent-[#6B4EE6]"
            />
            Auto-sync
          </label>
        </div>

        {statusMsg && (
          <p className="rounded-[12px] px-3.5 py-2 text-[12px] font-semibold" style={{ backgroundColor: 'var(--bg-card-soft)', color: 'var(--text-ink)' }}>
            {statusMsg}
          </p>
        )}
      </section>

      {/* SQL Schema */}
      <section className="ed-card overflow-hidden">
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ backgroundColor: 'var(--bg-card-soft)', borderColor: 'var(--border-hair)' }}
        >
          <span className="text-[12px] font-bold" style={{ color: 'var(--text-muted)' }}>
            SQL schema (also in supabase/schema.sql)
          </span>
          <button
            onClick={handleCopySql}
            className="inline-flex items-center gap-1 text-[12px] font-bold cursor-pointer"
            style={{ color: 'var(--pm-ring)' }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre
          className="p-4 text-[11.5px] leading-relaxed overflow-x-auto"
          style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
        >
          {SQL_SNIPPET}
        </pre>
      </section>

      {/* Backup & Reset */}
      <section className="ed-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="ed-btn-soft inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <label className="ed-btn-soft inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Import JSON
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
        </div>

        <button
          onClick={() => {
            if (window.confirm('Reset all progress to the default 90-day curriculum?')) {
              dispatch({ type: 'RESET_ALL' });
              setStatusMsg('Reset complete.');
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold cursor-pointer"
          style={{ backgroundColor: 'var(--yt-bg)', color: 'var(--yt-ink)' }}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset progress
        </button>
      </section>
    </div>
  );
};
