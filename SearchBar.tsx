import { Search, FilterX } from 'lucide-react';
import { CATEGORIES } from '@/lib/categories';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function SearchBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  onReset,
}: SearchBarProps) {
  const hasFilters = query !== '' || category !== 'All' || status !== 'All';

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by item name or description..."
          className="input-field pl-10"
          aria-label="Search items"
        />
      </div>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="input-field sm:w-48"
        aria-label="Filter by category"
      >
        <option value="All">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="input-field sm:w-40"
        aria-label="Filter by status"
      >
        <option value="All">All statuses</option>
        <option value="lost">Lost</option>
        <option value="found">Found</option>
      </select>

      <button
        onClick={onReset}
        disabled={!hasFilters}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FilterX className="h-4 w-4" />
        Reset
      </button>
    </div>
  );
}
