import React from 'react';
import {
  Compass,
  GraduationCap,
  Building2,
  Mail,
  KanbanSquare,
  Route,
  BookOpen,
  X,
  Sparkles,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { ApplicationRecord } from '../types';

const TODAY_ISO = new Date().toISOString().split('T')[0];

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  applications: ApplicationRecord[];
  savedCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tag?: string | null;
  badge?: number | null;
  alert?: number | null;
}

interface NavSection {
  heading: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  applications,
  savedCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const pendingFollowups = applications.filter(
    (a) =>
      ['Applied', 'Follow-up sent'].includes(a.status) &&
      a.nextActionDate &&
      a.nextActionDate <= TODAY_ISO
  ).length;

  const sections: NavSection[] = [
    {
      heading: 'Discovery & Directories',
      items: [
        {
          id: 'start',
          label: 'Start Here',
          icon: Compass,
          tag: null,
        },
        {
          id: 'faculty',
          label: 'Faculty Directory',
          icon: GraduationCap,
          tag: '1,610',
        },
        {
          id: 'drdo',
          label: 'DRDO Directory',
          icon: Building2,
          tag: '50 Labs',
        },
        {
          id: 'trending',
          label: 'Trending Opportunities',
          icon: Flame,
          tag: 'Live 2026',
        },
      ],
    },
    {
      heading: 'Outreach & Workspace',
      items: [
        {
          id: 'email',
          label: 'Email Studio',
          icon: Mail,
          tag: '5 Templates',
        },
        {
          id: 'tracker',
          label: 'My Applications',
          icon: KanbanSquare,
          badge: applications.length > 0 ? applications.length : null,
          alert: pendingFollowups > 0 ? pendingFollowups : null,
        },
      ],
    },
    {
      heading: 'Preparation & Guides',
      items: [
        {
          id: 'roadmap',
          label: 'Research Roadmap',
          icon: Route,
          tag: '6 Weeks',
        },
        {
          id: 'resources',
          label: 'Resources & Guides',
          icon: BookOpen,
          tag: 'Curated',
        },
      ],
    },
  ];

  const handleNavClick = (id: string) => {
    onSelectTab(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-ink-primary/30 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-canvas-sidebar border-r border-stone-line flex flex-col z-50 transition-transform duration-200 ease-in-out md:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-float' : '-translate-x-full'
        }`}
      >
        {/* App Logo & Header */}
        <div className="p-4 sm:p-5 border-b border-stone-line flex items-center justify-between bg-white/70 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center font-serif text-xl font-bold shadow-subtle shrink-0">
              W
            </div>
            <div>
              <span className="font-serif-title text-base sm:text-lg font-bold text-ink-primary tracking-tight leading-tight block">
                Winter Research Desk
              </span>
              <span className="text-xs text-teal-800 tracking-wider uppercase font-semibold font-mono">
                WRID Portal • 2026
              </span>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 text-ink-muted hover:text-ink-primary rounded-lg"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List by Sections */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {sections.map((sec, secIdx) => (
            <div key={secIdx} className="space-y-1.5">
              <div className="px-3 pt-1 pb-1 text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted/90">
                {sec.heading}
              </div>
              <div className="space-y-1">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                        isActive
                          ? 'bg-white text-ink-primary shadow-subtle border border-stone-line font-semibold ring-1 ring-teal-700/10'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-stone-hover'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4.5 h-4.5 shrink-0 transition-colors ${
                            isActive ? 'text-teal-700' : 'text-ink-muted group-hover:text-ink-primary'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.alert && (
                          <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                            {item.alert} due
                          </span>
                        )}
                        {item.badge !== undefined && item.badge !== null && !item.alert && (
                          <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded bg-stone-hover text-ink-secondary border border-stone-line">
                            {item.badge}
                          </span>
                        )}
                        {item.tag && (
                          <span className="text-xs text-ink-muted font-mono font-medium">
                            {item.tag}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Workspace Status Box */}
        <div className="p-3.5 border-t border-stone-line bg-stone-hover/40">
          <div className="rounded-xl bg-white border border-stone-line p-3.5 shadow-subtle">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="text-ink-muted flex items-center gap-1.5 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                Local Workspace
              </span>
              <span className="text-xs font-mono text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200 font-semibold">
                Saved Offline
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-2 bg-stone-hover/40 rounded-lg border border-stone-line/60">
                <span className="block text-xs text-ink-muted">Applications</span>
                <span className="text-sm font-bold text-ink-primary font-mono">{applications.length}</span>
              </div>
              <div className="p-2 bg-stone-hover/40 rounded-lg border border-stone-line/60">
                <span className="block text-xs text-ink-muted">Saved Contacts</span>
                <span className="text-sm font-bold text-ink-primary font-mono">{savedCount}</span>
              </div>
            </div>

            <p className="mt-2.5 text-xs text-ink-muted leading-tight text-center">
              100% Client-Side. No servers or accounts needed.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
