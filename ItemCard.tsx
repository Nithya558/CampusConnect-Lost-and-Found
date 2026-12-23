import { MapPin, CalendarDays, Mail, Phone, User, Trash2 } from 'lucide-react';
import type { LostFoundItem } from '@/types';
import { STATUS_STYLES, formatDate } from '@/lib/categories';

interface ItemCardProps {
  item: LostFoundItem;
  onDelete?: (id: string) => void;
}

export default function ItemCard({ item, onDelete }: ItemCardProps) {
  const style = STATUS_STYLES[item.status];
  const initials = item.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ring-1 ${
              item.status === 'lost'
                ? 'bg-rose-50 text-rose-600 ring-rose-200'
                : 'bg-emerald-50 text-emerald-600 ring-emerald-200'
            }`}
          >
            {initials}
          </div>
          <div>
            <h3 className="font-display font-semibold leading-snug text-navy-900">{item.name}</h3>
            <span className="text-xs font-medium text-slate-400">{item.category}</span>
          </div>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${style.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
          {item.status === 'lost' ? 'Lost' : 'Found'}
        </span>
      </div>

      <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>

      <div className="mb-4 space-y-1.5 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-navy-400" />
          <span className="truncate">{item.location}</span>
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 shrink-0 text-navy-400" />
          {formatDate(item.date)}
        </p>
      </div>

      <div className="mt-auto rounded-xl bg-slate-50 p-3 text-sm">
        <p className="mb-2 flex items-center gap-2 font-medium text-slate-700">
          <User className="h-4 w-4 shrink-0 text-navy-400" />
          {item.contactName}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500">
          <a
            href={`mailto:${item.contactEmail}`}
            className="flex items-center gap-1.5 transition hover:text-navy-600"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="truncate">{item.contactEmail}</span>
          </a>
          {item.contactPhone && (
            <a
              href={`tel:${item.contactPhone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 transition hover:text-navy-600"
            >
              <Phone className="h-3.5 w-3.5" />
              {item.contactPhone}
            </a>
          )}
        </div>
      </div>

      {onDelete && (
        <button
          onClick={() => onDelete(item.id)}
          className="mt-3 inline-flex items-center gap-1.5 self-start rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      )}
    </article>
  );
}
