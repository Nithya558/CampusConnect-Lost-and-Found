import { LayoutDashboard, PackageOpen, HandHeart, CalendarClock, ArrowRight } from 'lucide-react';
import type { LostFoundItem } from '@/types';
import StatCard from '@/components/StatCard';
import ItemCard from '@/components/ItemCard';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import type { PageId } from '@/components/Sidebar';

interface DashboardProps {
  items: LostFoundItem[];
  onNavigate: (page: PageId) => void;
}

export default function Dashboard({ items, onNavigate }: DashboardProps) {
  const lostCount = items.filter((i) => i.status === 'lost').length;
  const foundCount = items.filter((i) => i.status === 'found').length;
  const recoveryRate =
    foundCount + lostCount > 0
      ? Math.round((foundCount / (foundCount + lostCount)) * 100)
      : 0;

  const recent = [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="A quick overview of everything reported on campus. Submit a report or browse what has been lost and found."
      >
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('report-lost')}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-navy-700 hover:shadow-lg"
          >
            <PackageOpen className="h-4 w-4" />
            Report Lost Item
          </button>
          <button
            onClick={() => onNavigate('report-found')}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg"
          >
            <HandHeart className="h-4 w-4" />
            Report Found Item
          </button>
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={PackageOpen}
          label="Total Lost Items"
          value={lostCount}
          accent="bg-rose-50 text-rose-600"
        />
        <StatCard
          icon={HandHeart}
          label="Total Found Items"
          value={foundCount}
          accent="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          icon={LayoutDashboard}
          label="Total Reports"
          value={items.length}
          accent="bg-navy-50 text-navy-600"
        />
        <StatCard
          icon={CalendarClock}
          label="Recovery Rate"
          value={`${recoveryRate}%`}
          accent="bg-indigo-50 text-indigo-600"
        />
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-navy-900">Recently Reported</h2>
          <button
            onClick={() => onNavigate('browse')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 transition hover:text-navy-800"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            title="No reports yet"
            message="Once someone reports a lost or found item, it will show up here."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {recent.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-gradient-to-br from-navy-900 to-indigo-800 p-6 text-white sm:p-8">
        <h2 className="font-display text-lg font-bold">How CampusConnect works</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: '1',
              title: 'Report it',
              text: 'Lost something or found an item on campus? Fill the short report form with details and contact info.',
            },
            {
              step: '2',
              title: 'Get listed',
              text: 'Your report appears instantly in the portal, so others can browse and search through the listings.',
            },
            {
              step: '3',
              title: 'Reunite',
              text: 'Spotted a match? Reach out using the contact details on the card and get the item back home.',
            },
          ].map((s) => (
            <div key={s.step}>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 font-display text-sm font-bold text-indigo-200 ring-1 ring-white/20">
                {s.step}
              </span>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-indigo-200">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
