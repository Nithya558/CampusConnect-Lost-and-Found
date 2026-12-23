import { useState } from 'react';
import { PackageOpen, HandHeart } from 'lucide-react';
import type { LostFoundItem } from '@/types';
import ItemCard from '@/components/ItemCard';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';

type Tab = 'all' | 'lost' | 'found';

interface BrowseItemsProps {
  items: LostFoundItem[];
  onDelete: (id: string) => void;
}

const TABS: { id: Tab; label: string; icon: typeof PackageOpen }[] = [
  { id: 'all', label: 'All Items', icon: PackageOpen },
  { id: 'lost', label: 'Lost', icon: PackageOpen },
  { id: 'found', label: 'Found', icon: HandHeart },
];

export default function BrowseItems({ items, onDelete }: BrowseItemsProps) {
  const [tab, setTab] = useState<Tab>('all');

  const sorted = [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const filtered = tab === 'all' ? sorted : sorted.filter((i) => i.status === tab);

  const countFor = (t: Tab) => (t === 'all' ? items.length : items.filter((i) => i.status === t).length);

  return (
    <div>
      <PageHeader
        title="Browse Items"
        subtitle="Every lost and found report on campus, newest first. Use the tabs to focus on lost or found listings."
      />

      <div className="mb-6 flex gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-card sm:inline-flex">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition sm:flex-none ${
              tab === t.id
                ? 'bg-navy-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                tab === t.id ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {countFor(t.id)}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          message={
            tab === 'all'
              ? 'No items have been reported yet. Be the first to submit a report.'
              : `No ${tab} items right now. Check back later or switch tabs.`
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
