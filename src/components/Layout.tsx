import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clapperboard,
  Github,
  GraduationCap,
  Home,
  Languages,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { NavSection, TrackId } from '../types';
import { calcTrackStats, cn } from '../lib/utils';
import { useCharanStore } from '../store/useCharanStore';
import { useTheme } from '../store/useTheme';

interface LayoutProps {
  active: NavSection;
  onNavigate: (section: NavSection) => void;
  children: React.ReactNode;
}

const MAIN_MENU: {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'roadmap', label: 'Schedule', icon: CalendarDays },
  { id: 'reviews', label: 'Reviews', icon: CheckCircle2 },
  { id: 'resources', label: 'Resources', icon: BookOpen },
];

const TRACK_MENU: {
  id: NavSection;
  track: TrackId;
  label: string;
  bgVar: string;
  inkVar: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'pm', track: 'pm', label: 'PM & Career', bgVar: 'var(--pm-bg)', inkVar: 'var(--pm-ink)', icon: Briefcase },
  { id: 'english', track: 'english', label: 'English Gym', bgVar: 'var(--en-bg)', inkVar: 'var(--en-ink)', icon: MessageSquareText },
  { id: 'german', track: 'german', label: 'German A1', bgVar: 'var(--de-bg)', inkVar: 'var(--de-ink)', icon: Languages },
  { id: 'youtube', track: 'youtube', label: 'BC by Charan', bgVar: 'var(--yt-bg)', inkVar: 'var(--yt-ink)', icon: Clapperboard },
];

const QUICK_LINKS: { label: string; url: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: 'GitHub', url: 'https://github.com/Charantej111', icon: Github },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/', icon: Linkedin },
  { label: 'Coursera', url: 'https://www.coursera.org/', icon: GraduationCap },
  { label: 'Personal', url: 'https://mail.google.com/mail/u/0/', icon: Mail },
  { label: 'Career', url: 'https://mail.google.com/mail/u/2/#inbox', icon: Mail },
  { label: 'ChatGPT', url: 'https://chatgpt.com/', icon: MessageSquareText },
  { label: 'Gemini', url: 'https://gemini.google.com/', icon: Sparkles },
];

export const Layout: React.FC<LayoutProps> = ({ active, onNavigate, children }) => {
  const { state, syncing } = useCharanStore();
  const { theme, setTheme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((p) => {
        if (p <= 1) {
          setTimerRunning(false);
          return 25 * 60;
        }
        return p - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const cloudReady = Boolean(state.supabase.enabled && state.supabase.url && state.supabase.anonKey);

  const go = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const SidebarBody = (
    <div className="flex h-full flex-col justify-between px-4 py-5 overflow-y-auto gap-4">
      <div className="space-y-6">
        {/* Brand */}
        <button
          onClick={() => go('overview')}
          className="flex items-center gap-2.5 px-1.5 cursor-pointer group"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-[13px] font-extrabold text-[15px] shadow-sm transition-transform group-hover:scale-105"
            style={{ backgroundColor: 'var(--bg-pill-active)', color: 'var(--text-pill-active)' }}
          >
            C
          </span>
          <div className="text-left">
            <div className="text-[14.5px] font-extrabold tracking-tight leading-none" style={{ color: 'var(--text-ink)' }}>
              CHARAN<span style={{ color: 'var(--pm-ring)' }}> OS</span>
            </div>
            <div className="mt-1 text-[10.5px] font-semibold leading-none" style={{ color: 'var(--text-soft)' }}>
              90-Day Sprint
            </div>
          </div>
        </button>

        {/* Sun / Moon Pill Toggle (EDUCATION.co inspired!) */}
        <div
          className="inline-flex w-full items-center rounded-full p-1"
          style={{ backgroundColor: 'var(--bg-card-soft)', border: '1px solid var(--border-hair)' }}
        >
          <button
            onClick={() => setTheme('light')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: theme === 'light' ? 'var(--bg-card)' : 'transparent',
              color: theme === 'light' ? 'var(--text-ink)' : 'var(--text-soft)',
              boxShadow: theme === 'light' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            <Sun className="h-3.5 w-3.5" />
            Light
          </button>
          <button
            onClick={() => setTheme('dark')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: theme === 'dark' ? '#282A3A' : 'transparent',
              color: theme === 'dark' ? '#FFFFFF' : 'var(--text-soft)',
              boxShadow: theme === 'dark' ? '0 1px 4px rgba(0,0,0,0.35)' : 'none',
            }}
          >
            <Moon className="h-3.5 w-3.5" />
            Dark
          </button>
        </div>

        {/* Main Menu */}
        <div className="space-y-1">
          <div className="px-2.5 pb-1 text-[11px] font-semibold" style={{ color: 'var(--text-soft)' }}>
            Main menu
          </div>
          {MAIN_MENU.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-[13px] transition-all cursor-pointer',
                  isActive
                    ? 'font-bold shadow-[0_6px_18px_-8px_rgba(38,32,70,0.22)]'
                    : 'font-medium opacity-80 hover:opacity-100'
                )}
                style={{
                  backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                  color: isActive ? 'var(--text-ink)' : 'var(--text-muted)',
                  border: isActive ? '1px solid var(--border-hair)' : '1px solid transparent',
                }}
              >
                <Icon className="h-[17px] w-[17px]" strokeWidth={isActive ? 2.2 : 1.8} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Learning Tracks */}
        <div className="space-y-1">
          <div className="px-2.5 pb-1 text-[11px] font-semibold" style={{ color: 'var(--text-soft)' }}>
            My tracks
          </div>
          {TRACK_MENU.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            const stats = calcTrackStats(state.tasks, item.track);
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-full px-3 py-2 text-[13px] transition-all cursor-pointer',
                  isActive ? 'font-bold shadow-sm' : 'font-medium opacity-85 hover:opacity-100'
                )}
                style={{
                  backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                  color: isActive ? 'var(--text-ink)' : 'var(--text-muted)',
                  border: isActive ? '1px solid var(--border-hair)' : '1px solid transparent',
                }}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-lg shrink-0"
                    style={{ backgroundColor: item.bgVar, color: item.inkVar }}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-[10.5px] font-bold tabular-nums" style={{ color: 'var(--text-soft)' }}>
                  {stats.pct}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Access Links */}
        <div className="space-y-1.5">
          <div className="px-2.5 text-[11px] font-semibold" style={{ color: 'var(--text-soft)' }}>
            Quick access
          </div>
          <div className="grid grid-cols-2 gap-1.5 px-0.5">
            {QUICK_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[11px] px-2.5 py-1.5 text-[11px] font-bold transition-all hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-ink)',
                    border: '1px solid var(--border-hair)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5 opacity-75 shrink-0" />
                  <span className="truncate">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Focus Timer Pill + Settings */}
      <div className="space-y-2.5 pt-4">
        <div
          className="rounded-[18px] p-3.5 flex items-center justify-between shadow-lg"
          style={{ backgroundColor: '#171822', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div>
            <div className="text-[10px] font-semibold text-white/60">Focus timer</div>
            <div className="mt-0.5 text-[16px] font-extrabold tabular-nums tracking-tight">
              {mins}:{secs}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause' : 'Start'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DED6FA] text-[#17171C] hover:bg-white transition-colors cursor-pointer"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(25 * 60);
              }}
              aria-label="Reset"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={() => go('settings')}
          className={cn(
            'flex w-full items-center justify-between rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer',
            active === 'settings' ? 'shadow-sm' : 'opacity-80 hover:opacity-100'
          )}
          style={{
            backgroundColor: active === 'settings' ? 'var(--bg-card)' : 'transparent',
            color: active === 'settings' ? 'var(--text-ink)' : 'var(--text-muted)',
          }}
        >
          <span className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </span>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-bold" style={{ color: 'var(--text-soft)' }}>
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                cloudReady ? 'bg-[#2ECC87]' : 'bg-[#9B9BA8]/50'
              )}
            />
            {syncing ? 'Sync…' : cloudReady ? 'Cloud' : 'Local'}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen w-[248px] shrink-0 ed-sidebar border-r">
        {SidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 h-full w-[268px] ed-sidebar shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
              style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ink)' }}
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarBody}
          </aside>
        </div>
      )}

      {/* Main Stage */}
      <div className="ed-canvas flex flex-1 flex-col min-w-0">
        {/* Mobile Header */}
        <header
          className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between backdrop-blur-md border-b px-4"
          style={{ backgroundColor: 'var(--bg-sidebar-top)', borderColor: 'var(--border-hair)' }}
        >
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
            style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ink)' }}
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="text-[14px] font-extrabold tracking-tight" style={{ color: 'var(--text-ink)' }}>
            CHARAN<span style={{ color: 'var(--pm-ring)' }}> OS</span>
          </span>
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
            style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ink)' }}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </header>

        <main className="flex-1 px-4 sm:px-7 lg:px-8 py-6 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  );
};
