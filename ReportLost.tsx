import { PackageOpen } from 'lucide-react';
import type { ItemFormData, LostFoundItem } from '@/types';
import ReportForm from '@/components/ReportForm';
import PageHeader from '@/components/PageHeader';

interface ReportLostProps {
  onSubmit: (item: LostFoundItem) => void;
  nextId: () => string;
}

export default function ReportLost({ onSubmit, nextId }: ReportLostProps) {
  const handleSubmit = (data: ItemFormData) => {
    onSubmit({
      ...data,
      id: nextId(),
      status: 'lost',
      createdAt: new Date().toISOString(),
    });
    return { ok: true, message: 'Lost item reported successfully.' };
  };

  return (
    <div>
      <PageHeader
        title="Report a Lost Item"
        subtitle="Left something behind on campus? Fill in the details below and your report will appear in the portal right away, so others can help you find it."
      >
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <PackageOpen className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
          <p className="leading-relaxed">
            Tip: the more detail you give — colour, brand, marks, what was inside — the easier it is
            for someone to recognise and return your item.
          </p>
        </div>
      </PageHeader>

      <div className="max-w-3xl">
        <ReportForm status="lost" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
