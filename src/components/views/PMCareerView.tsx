import React, { useState } from 'react';
import { ArrowUpRight, Calculator, Check, Plus, Trash2 } from 'lucide-react';
import type { CaseStudy, JobApplication } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { cn, safeExternalUrl } from '../../lib/utils';

type Tab = 'portfolio' | 'jobs' | 'interviews' | 'rice';

interface RiceItem {
  id: string;
  name: string;
  reach: number;
  impact: number;
  confidence: number;
  effort: number;
}

const RICE_STORAGE_KEY = 'charan_os_rice_v1';

function loadRiceItems(): RiceItem[] {
  try {
    const raw = localStorage.getItem(RICE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const PMCareerView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [tab, setTab] = useState<Tab>('portfolio');
  const [activeCaseId, setActiveCaseId] = useState<string>(state.caseStudies[0]?.id ?? '');
  const [riceItems, setRiceItems] = useState<RiceItem[]>(loadRiceItems);

  React.useEffect(() => {
    try {
      localStorage.setItem(RICE_STORAGE_KEY, JSON.stringify(riceItems));
    } catch {
      // ignore storage errors
    }
  }, [riceItems]);

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [platform, setPlatform] = useState<JobApplication['platform']>('LinkedIn');
  const [jobUrl, setJobUrl] = useState('');

  const activeCase = state.caseStudies.find((c) => c.id === activeCaseId) ?? state.caseStudies[0];

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    dispatch({
      type: 'ADD_JOB',
      job: {
        id: `job-${Date.now()}`,
        company: company.trim(),
        role: role.trim(),
        location: 'Dubai, UAE',
        platform,
        status: 'Saved',
        url: jobUrl.trim() || undefined,
        notes: '',
      },
    });
    setCompany('');
    setRole('');
    setJobUrl('');
  };

  const updateCaseField = (field: keyof CaseStudy, value: string | number) => {
    if (!activeCase) return;
    dispatch({ type: 'UPDATE_CASE_STUDY', study: { ...activeCase, [field]: value } });
  };

  const updateRice = (id: string, field: keyof RiceItem, value: number | string) => {
    setRiceItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  };

  const riceScore = (r: RiceItem) =>
    r.effort > 0 ? Math.round((r.reach * r.impact * (r.confidence / 100)) / r.effort) : 0;

  return (
    <div className="max-w-[1240px] mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ink)' }}>
            PM & UAE Career · 3h/day
          </p>
          <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
            Portfolio & Career Hub
          </h1>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5 rounded-full p-1" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}>
          {(
            [
              { id: 'portfolio', label: 'Case Studies' },
              { id: 'jobs', label: `Jobs (${state.jobs.length})` },
              { id: 'interviews', label: 'Interviews' },
              { id: 'rice', label: 'RICE Scorer' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className="rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all cursor-pointer"
              style={{
                backgroundColor: tab === item.id ? 'var(--bg-pill-active)' : 'transparent',
                color: tab === item.id ? 'var(--text-pill-active)' : 'var(--text-muted)',
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* CASE STUDIES */}
      {tab === 'portfolio' && activeCase && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
            {state.caseStudies.map((cs) => (
              <button
                key={cs.id}
                onClick={() => setActiveCaseId(cs.id)}
                className="w-full text-left px-5 py-4 transition-colors cursor-pointer"
                style={{ backgroundColor: cs.id === activeCase.id ? 'var(--pm-bg)' : 'transparent' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-bold">{cs.title}</span>
                  <span className="text-[11px] font-extrabold tabular-nums" style={{ color: 'var(--pm-ink)' }}>{cs.progress}%</span>
                </div>
                <div className="mt-0.5 flex items-center justify-between text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  <span>{cs.category}</span>
                  <span>{cs.status}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 ed-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--border-hair)' }}>
              <div>
                <h2 className="text-[19px] font-extrabold">{activeCase.title}</h2>
                <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>{activeCase.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <select value={activeCase.status} onChange={(e) => updateCaseField('status', e.target.value)} className="ed-input px-3 py-1.5 text-[12px] font-semibold">
                  <option>Not Started</option>
                  <option>Drafting</option>
                  <option>Review</option>
                  <option>Portfolio Ready</option>
                </select>
                <select value={activeCase.progress} onChange={(e) => updateCaseField('progress', Number(e.target.value))} className="ed-input px-3 py-1.5 text-[12px] font-bold tabular-nums">
                  {[0, 10, 25, 40, 50, 75, 90, 100].map((v) => <option key={v} value={v}>{v}%</option>)}
                </select>
              </div>
            </div>

            {([
              ['problem', 'Problem statement'],
              ['users', 'Users & research insights'],
              ['solution', 'Product solution & MVP scope'],
              ['prioritization', 'Prioritization (RICE / Kano)'],
              ['metrics', 'North Star & success metrics'],
              ['lessons', 'Retrospective & lessons'],
            ] as const).map(([field, label]) => (
              <div key={field} className="space-y-1">
                <label className="block text-[11.5px] font-bold" style={{ color: 'var(--text-soft)' }}>{label}</label>
                <textarea rows={2} value={activeCase[field]} onChange={(e) => updateCaseField(field, e.target.value)} className="ed-input w-full px-3.5 py-2 text-[13px] leading-relaxed" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* UAE JOB PIPELINE */}
      {tab === 'jobs' && (
        <div className="space-y-4">
          <form onSubmit={handleAddJob} className="ed-card p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Company</label>
              <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Careem, Talabat, Noon" className="ed-input w-full px-3 py-2 text-[12.5px]" />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Role</label>
              <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Associate Product Manager" className="ed-input w-full px-3 py-2 text-[12.5px]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Source</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value as JobApplication['platform'])} className="ed-input w-full px-2.5 py-2 text-[12.5px]">
                <option>LinkedIn</option>
                <option>Bayt</option>
                <option>Naukri Gulf</option>
                <option>Company Site</option>
                <option>Referral</option>
              </select>
            </div>
            <div className="sm:col-span-3 flex gap-2">
              <input value={jobUrl} onChange={(e) => setJobUrl(e.target.value)} placeholder="Link (optional)" className="ed-input flex-1 min-w-0 px-3 py-2 text-[12.5px]" />
              <button type="submit" className="ed-btn-dark inline-flex items-center gap-1 px-4 text-[12.5px] cursor-pointer shrink-0">
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          </form>

          <div className="ed-card overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b text-[11px] font-bold" style={{ borderColor: 'var(--border-hair)', backgroundColor: 'var(--bg-card-soft)', color: 'var(--text-soft)' }}>
                  <th className="py-3 px-4">Company & Role</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Source</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Notes</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-hair)' }}>
                {state.jobs.map((job) => {
                  const url = safeExternalUrl(job.url);
                  return (
                    <tr key={job.id}>
                      <td className="py-3 px-4">
                        <div className="text-[13.5px] font-bold">{job.company}</div>
                        <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{job.role}</div>
                      </td>
                      <td className="py-3 px-4 text-[12.5px]" style={{ color: 'var(--text-muted)' }}>{job.location}</td>
                      <td className="py-3 px-4 text-[12.5px]">{job.platform}</td>
                      <td className="py-3 px-4">
                        <select value={job.status} onChange={(e) => dispatch({ type: 'UPDATE_JOB', job: { ...job, status: e.target.value as JobApplication['status'] } })} className="ed-input px-2.5 py-1 text-[12px] font-bold">
                          <option>Saved</option><option>Applied</option><option>Screening</option><option>Interview</option><option>Offer</option><option>Rejected</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <input value={job.notes} onChange={(e) => dispatch({ type: 'UPDATE_JOB', job: { ...job, notes: e.target.value } })} placeholder="Add note…" className="w-full bg-transparent px-1.5 py-1 text-[12.5px] focus:outline-none" style={{ color: 'var(--text-muted)' }} />
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {url && <a href={url} target="_blank" rel="noreferrer" className="inline-flex h-7 w-7 items-center justify-center rounded-full opacity-70 hover:opacity-100"><ArrowUpRight className="h-3.5 w-3.5" /></a>}
                        <button onClick={() => dispatch({ type: 'DELETE_JOB', jobId: job.id })} className="inline-flex h-7 w-7 items-center justify-center rounded-full opacity-70 hover:text-[#D94862] cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INTERVIEW BANK */}
      {tab === 'interviews' && (
        <div className="ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
          {state.interviewQuestions.map((iq) => (
            <div key={iq.id} className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold" style={{ color: 'var(--pm-ink)' }}>{iq.category}</span>
                  <h3 className="text-[14.5px] font-bold mt-0.5">{iq.question}</h3>
                  <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-soft)' }}>{iq.framework}</p>
                </div>
                <button
                  onClick={() => dispatch({ type: 'UPDATE_INTERVIEW_Q', item: { ...iq, practiced: !iq.practiced } })}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-bold shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: iq.practiced ? 'var(--en-bg)' : 'var(--bg-card-soft)',
                    color: iq.practiced ? 'var(--en-ink)' : 'var(--text-muted)',
                  }}
                >
                  <Check className="h-3 w-3" /> {iq.practiced ? 'Practiced' : 'Mark done'}
                </button>
              </div>
              <textarea rows={2} value={iq.draftAnswer} onChange={(e) => dispatch({ type: 'UPDATE_INTERVIEW_Q', item: { ...iq, draftAnswer: e.target.value } })} placeholder="Draft your structured bullet outline…" className="ed-input w-full px-3 py-2 text-[12.5px]" />
            </div>
          ))}
        </div>
      )}

      {/* INTERACTIVE RICE SCORER */}
      {tab === 'rice' && (
        <div className="ed-card p-6 space-y-4 overflow-x-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4" style={{ color: 'var(--pm-ring)' }} />
              <h2 className="text-[16px] font-extrabold">Interactive RICE Prioritization</h2>
            </div>
            <button
              onClick={() =>
                setRiceItems((p) => [
                  ...p,
                  { id: `r-${Date.now()}`, name: '', reach: 0, impact: 1, confidence: 50, effort: 1 },
                ])
              }
              className="ed-btn-dark inline-flex items-center gap-1 px-3.5 py-1.5 text-[12px] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add row
            </button>
          </div>
          <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            Score = (Reach × Impact × Confidence%) ÷ Effort. Saved locally in your browser.
          </p>

          {riceItems.length === 0 ? (
            <div className="rounded-[16px] py-10 text-center text-[13px]" style={{ backgroundColor: 'var(--bg-card-soft)', color: 'var(--text-muted)' }}>
              No features added yet. Click <strong>Add row</strong> to score real Delizoo, CodeTracker, or CareerOS ideas.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b text-[11px] font-bold" style={{ borderColor: 'var(--border-hair)', color: 'var(--text-soft)' }}>
                  <th className="py-2.5 px-3">Feature</th>
                  <th className="py-2.5 px-3">Reach</th>
                  <th className="py-2.5 px-3">Impact (1–3)</th>
                  <th className="py-2.5 px-3">Confidence %</th>
                  <th className="py-2.5 px-3">Effort (mo)</th>
                  <th className="py-2.5 px-3 text-right">RICE Score</th>
                  <th className="py-2.5 px-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-hair)' }}>
                {[...riceItems].sort((a, b) => riceScore(b) - riceScore(a)).map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-3">
                      <input value={item.name} placeholder="Feature name" onChange={(e) => updateRice(item.id, 'name', e.target.value)} className="ed-input w-full px-2.5 py-1 text-[12.5px] font-semibold" />
                    </td>
                    <td className="py-2.5 px-3">
                      <input type="number" min="0" value={item.reach} onChange={(e) => updateRice(item.id, 'reach', Number(e.target.value))} className="ed-input w-24 px-2 py-1 text-[12.5px] tabular-nums" />
                    </td>
                    <td className="py-2.5 px-3">
                      <input type="number" step="0.5" min="0.5" max="3" value={item.impact} onChange={(e) => updateRice(item.id, 'impact', Number(e.target.value))} className="ed-input w-20 px-2 py-1 text-[12.5px] tabular-nums" />
                    </td>
                    <td className="py-2.5 px-3">
                      <input type="number" min="10" max="100" value={item.confidence} onChange={(e) => updateRice(item.id, 'confidence', Number(e.target.value))} className="ed-input w-20 px-2 py-1 text-[12.5px] tabular-nums" />
                    </td>
                    <td className="py-2.5 px-3">
                      <input type="number" step="0.5" min="0.5" value={item.effort} onChange={(e) => updateRice(item.id, 'effort', Number(e.target.value))} className="ed-input w-20 px-2 py-1 text-[12.5px] tabular-nums" />
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="inline-block rounded-full px-3 py-1 text-[12.5px] font-extrabold tabular-nums" style={{ backgroundColor: 'var(--pm-bg)', color: 'var(--pm-ink)' }}>
                        {riceScore(item).toLocaleString()}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-right">
                      <button
                        onClick={() => setRiceItems((prev) => prev.filter((it) => it.id !== item.id))}
                        className="opacity-60 hover:opacity-100 hover:text-[#D94862] cursor-pointer"
                        aria-label="Delete feature row"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};
