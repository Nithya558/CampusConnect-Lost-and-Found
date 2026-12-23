import { useCallback, useState } from 'react';
import Sidebar, { type PageId } from '@/components/Sidebar';
import Toast, { type ToastState } from '@/components/Toast';
import ConfirmDialog from '@/components/ConfirmDialog';
import Dashboard from '@/pages/Dashboard';
import BrowseItems from '@/pages/BrowseItems';
import SearchItems from '@/pages/SearchItems';
import ReportLost from '@/pages/ReportLost';
import ReportFound from '@/pages/ReportFound';
import { useItems } from '@/hooks/useItems';
import type { LostFoundItem } from '@/types';

const VALID_PAGES: PageId[] = [
  'dashboard',
  'browse',
  'search',
  'report-lost',
  'report-found',
];

function readHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'dashboard';
}

function App() {
  const [page, setPage] = useState<PageId>(readHash);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [pendingDelete, setPendingDelete] = useState<LostFoundItem | null>(null);
  const { items, addItem, deleteItem } = useItems();

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAdd = useCallback(
    (item: LostFoundItem) => {
      addItem(item);
      setToast({
        type: 'success',
        message:
          item.status === 'lost'
            ? `Your lost report for “${item.name}” has been posted. Check Browse Items to see it live.`
            : `Your found report for “${item.name}” has been posted. Thank you for helping out!`,
      });
      navigate('browse');
    },
    [addItem, navigate]
  );

  const handleDelete = useCallback(
    (id: string) => {
      const target = items.find((item) => item.id === id);
      if (target) setPendingDelete(target);
    },
    [items]
  );

  const confirmDelete = useCallback(() => {
    if (!pendingDelete) return;
    deleteItem(pendingDelete.id);
    setToast({ type: 'success', message: `The report for “${pendingDelete.name}” was removed from the portal.` });
    setPendingDelete(null);
  }, [pendingDelete, deleteItem]);

  const counts = {
    lost: items.filter((i) => i.status === 'lost').length,
    found: items.filter((i) => i.status === 'found').length,
  };

  const nextId = () =>
    `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar page={page} onNavigate={navigate} counts={counts} />

      <main className="px-4 py-8 sm:px-8 lg:ml-64 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {page === 'dashboard' && <Dashboard items={items} onNavigate={navigate} />}
          {page === 'browse' && <BrowseItems items={items} onDelete={handleDelete} />}
          {page === 'search' && <SearchItems items={items} onDelete={handleDelete} />}
          {page === 'report-lost' && <ReportLost onSubmit={handleAdd} nextId={nextId} />}
          {page === 'report-found' && <ReportFound onSubmit={handleAdd} nextId={nextId} />}
        </div>
      </main>

      <Toast toast={toast} onDismiss={() => setToast(null)} />

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Remove this report?"
        message={`“${pendingDelete?.name ?? ''}” will be permanently removed from the portal. This cannot be undone.`}
        confirmLabel="Remove report"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

export default App;
