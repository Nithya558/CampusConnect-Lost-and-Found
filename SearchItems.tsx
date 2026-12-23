import { useState } from 'react';
import type { LostFoundItem } from '@/types';
import SearchBar from '@/components/SearchBar';
import ItemCard from '@/components/ItemCard';
import PageHeader from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';

interface SearchItemsProps {
  items: LostFoundItem[];
  onDelete: (id: string) => void;
}

export default function SearchItems({ items, onDelete }: SearchItemsProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const reset = () => {
    setQuery('');
    setCategory('All');
    setStatus('All');
  };

  const q = query.trim().toLowerCase();
  const results = items.filter((item) => {
    const matchesQuery =
      q === '' ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    const matchesCategory = category === 'All' || item.category === category;
    const matchesStatus = status === 'All' || item.status === status;
    return matchesQuery && matchesCategory && matchesStatus;
  });

  return (
    <div>
      <PageHeader
        title="Search"
        subtitle="Find what you are looking for by keyword, category, or status. Search looks at names, descriptions, and locations."
      />

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
        onReset={reset}
      />

      <p className="mb-5 mt-6 text-sm font-medium text-slate-500">
        {results.length} {results.length === 1 ? 'result' : 'results'}
        {q && (
          <>
            {' '}for <span className="text-navy-700">“{query.trim()}”</span>
          </>
        )}
      </p>

      {results.length === 0 ? (
        <EmptyState
          title="No matching items"
          message="No items match your search. Try a different keyword, or reset the filters to see everything."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((item) => (
            <ItemCard key={item.id} item={item} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
