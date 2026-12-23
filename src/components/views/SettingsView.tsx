import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Upload } from 'lucide-react';
import { useCharanStore } from '../../store/useCharanStore';

const SQL_SNIPPET = `create table if not exists public.charan_os_state (
  id text primary key default 'default',
  user_name text not null default 'Charan',
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.charan_os_state enable row level security;

drop policy if exists "Allow anon read write charan_os_state" on public.charan_os_state;
create policy "Allow anon read write charan_os_state"
  on public.charan_os_state for all using (true) with check (true);`;

export const SettingsView: React.FC = () => {
  const { state, dispatch, pushCloud, pullCloud, syncing } = useCharanStore();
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
    <div className="max-w-[820px] mx-auto space-y-6">
      <header className="pb-6 border-b border-[#E8E8E2]">
        <div className="text-[12px] text-[#969690] mb-1">Storage & Preferences</div>
        <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#141413]">
          Settings & Cloud Sync
        </h1>
      </header>

      <section className="panel p-6 space-y-4">
        <div>
          <h2 className="text-[14px] font-semibold text-[#141413]">Supabase sync</h2>
          <p className="text-[12.5px] text-[#5E5E59] mt-0.5">
            {state.supabase.lastSyncedAt
              ? `Last synced ${new Date(state.supabase.lastSyncedAt).toLocaleString()}`
              : 'Data saves locally automatically. Connect Supabase for cloud sync.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11.5px] font-medium text-[#5E5E59] mb-1">
              Project URL
            </label>
            <input
              value={state.supabase.url}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { url: e.target.value } })
              }
              placeholder="https://xyz.supabase.co"
              className="input-clean w-full px-3 py-2 text-[12.5px]"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-medium text-[#5E5E59] mb-1">
              Anon key
            </label>
            <input
              type="password"
              value={state.supabase.anonKey}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { anonKey: e.target.value } })
              }
              placeholder="eyJhbGciOiJIUzI1NiIs..."
              className="input-clean w-full px-3 py-2 text-[12.5px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            onClick={handlePush}
            disabled={syncing}
            className="btn-primary px-3.5 py-1.5 text-[12.5px] cursor-pointer disabled:opacity-50"
          >
            Push to cloud
          </button>
          <button
            onClick={handlePull}
            disabled={syncing}
            className="btn-ghost px-3.5 py-1.5 text-[12.5px] cursor-pointer disabled:opacity-50"
          >
            Pull from cloud
          </button>
          <label className="ml-auto inline-flex items-center gap-2 text-[12.5px] text-[#5E5E59] cursor-pointer">
            <input
              type="checkbox"
              checked={state.supabase.enabled}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_SUPABASE', config: { enabled: e.target.checked } })
              }
              className="accent-[#141413]"
            />
            Auto-sync
          </label>
        </div>

        {statusMsg && <p className="text-[12px] text-[#5E5E59]">{statusMsg}</p>}
      </section>

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 bg-[#F8F8F5] border-b border-[#ECECE7]">
          <span className="text-[12px] font-medium text-[#5E5E59]">
            SQL schema (also in supabase/schema.sql)
          </span>
          <button
            onClick={handleCopySql}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#141413] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="p-4 text-[11.5px] leading-relaxed text-[#5E5E59] overflow-x-auto bg-[#FBFBF9]">
          {SQL_SNIPPET}
        </pre>
      </section>

      <section className="panel p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="btn-ghost inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <label className="btn-ghost inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] cursor-pointer">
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
          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#F2C6C2] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#B42318] hover:bg-[#FEF3F2] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset progress
        </button>
      </section>
    </div>
  );
};
