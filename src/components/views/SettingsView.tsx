import React, { useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useCharanStore } from '../../store/useCharanStore';

export const SettingsView: React.FC = () => {
  const { state, dispatch, pushCloud, pullCloud, syncing } = useCharanStore();
  const [statusMsg, setStatusMsg] = useState('');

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
    <div className="max-w-[780px] mx-auto space-y-5 pb-8">
      <header>
        <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ring)' }}>
          Preferences
        </p>
        <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">Settings</h1>
      </header>

      {/* Profile */}
      <section className="ed-card p-6">
        <label className="block text-[11.5px] font-bold mb-1.5" style={{ color: 'var(--text-soft)' }}>
          Display name
        </label>
        <input
          value={state.userName}
          onChange={(e) => dispatch({ type: 'SET_USER_NAME', name: e.target.value })}
          placeholder="Your name"
          className="ed-input w-full max-w-sm px-3.5 py-2 text-[13px] font-semibold"
        />
      </section>

      {/* Supabase Sync */}
      <section className="ed-card p-6 space-y-4">
        <div>
          <h2 className="text-[16px] font-extrabold">Supabase sync</h2>
          <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {state.supabase.lastSyncedAt
              ? `Last synced ${new Date(state.supabase.lastSyncedAt).toLocaleString()}`
              : 'Saves locally automatically. Add your Supabase URL and key for cloud sync.'}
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
