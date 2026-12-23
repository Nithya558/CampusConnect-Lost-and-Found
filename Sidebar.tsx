import { useState } from 'react';
import {
  LayoutDashboard,
  Grid3X3,
  Search,
  PackageOpen,
  HandHeart,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PageId = 'dashboard' | 'browse' | 'search' | 'report-lost' | 'report-found';

interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
}

const NAV: { section: string; items: NavItem[] }[] = [
  {
    section: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'browse', label: 'Browse Items', icon: Grid3X3 },
      { id: 'search', label: 'Search', icon: Search },
    ],
  },
  {
    section: 'Report',
    items: [
      { id: 'report-lost', label: 'Report Lost Item', icon: PackageOpen },
      { id: 'report-found', label: 'Report Found Item', icon: HandHeart },
    ],
  },
];

interface SidebarProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  counts: { lost: number; found: number };
}

function NavList({ page, onNavigate }: Pick<SidebarProps, 'page' | 'onNavigate'>) {
  return (
    <nav className="space-y-6">
      {NAV.map((group) => (
        <div key={group.section}>
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {group.section}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const active = page === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-navy-800 text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-navy-800'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <item.icon
                      className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-indigo-300' : 'text-slate-400'}`}
                    />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-800 to-indigo-600 shadow-md">
        <GraduationCap className="h-5 w-5 text-white" />
      </div>
      <div>
        <p className="font-display text-base font-bold leading-tight text-navy-900">
          CampusConnect
        </p>
        <p className="text-xs font-medium text-slate-400">Lost &amp; Found Portal</p>
      </div>
    </div>
  );
}

export default function Sidebar({ page, onNavigate, counts }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (p: PageId) => {
    onNavigate(p);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="px-5 py-6">
          <Brand />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6">
          <NavList page={page} onNavigate={onNavigate} />
        </div>
        <div className="mx-3 mb-6 rounded-2xl bg-gradient-to-br from-navy-900 to-indigo-800 p-4 text-white">
          <p className="font-display text-sm font-semibold">Currently listed</p>
          <div className="mt-3 flex gap-4 text-sm">
            <div>
              <p className="text-xl font-bold text-rose-300">{counts.lost}</p>
              <p className="text-xs text-indigo-200">Lost</p>
            </div>
            <div>
              <p className="text-xl font-bold text-emerald-300">{counts.found}</p>
              <p className="text-xs text-indigo-200">Found</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <Brand />
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4">
              <Brand />
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 pb-6">
              <NavList page={page} onNavigate={go} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
