import { HandHeart } from 'lucide-react';
import type { ItemFormData, LostFoundItem } from '@/types';
import ReportForm from '@/components/ReportForm';
import PageHeader from '@/components/PageHeader';

interface ReportFoundProps {
  onSubmit: (item: LostFoundItem) => void;
  nextId: () => string;
}

export default function ReportFound({ onSubmit, nextId }: ReportFoundProps) {
  const handleSubmit = (data: ItemFormData) => {
    onSubmit({
      ...data,
      id: nextId(),
      status: 'found',
      createdAt: new Date().toISOString(),
    });
    return { ok: true, message: 'Found item reported successfully.' };
  };

  return (
    <div>
      <PageHeader
        title="Report a Found Item"
        subtitle="Found something that belongs to someone else? List it here so the owner can reach you and get it back."
      >
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <HandHeart className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p className="leading-relaxed">
            Tip: keep the item safe with you or hand it to the campus lost-and-found desk, and
            mention where you did in the description.
          </p>
        </div>
      </PageHeader>

      <div className="max-w-3xl">
        <ReportForm status="found" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
