export const CATEGORIES = [
  'Electronics',
  'Wallet / ID',
  'Keys',
  'Bag',
  'Books & Stationery',
  'Bottle',
  'Clothing',
  'Jewellery / Watch',
  'Other',
] as const;

export const STATUS_STYLES = {
  lost: {
    badge: 'bg-rose-50 text-rose-700 ring-rose-200',
    dot: 'bg-rose-500',
  },
  found: {
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
} as const;

export function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
