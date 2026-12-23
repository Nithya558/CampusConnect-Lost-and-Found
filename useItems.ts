import { useCallback, useEffect, useState } from 'react';
import type { LostFoundItem } from '@/types';
import { sampleItems } from '@/lib/sampleData';

const STORAGE_KEY = 'campusconnect:items';

function loadItems(): LostFoundItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return sampleItems;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return sampleItems;
    return parsed as LostFoundItem[];
  } catch {
    return sampleItems;
  }
}

export function useItems() {
  const [items, setItems] = useState<LostFoundItem[]>(loadItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (private mode / quota); app keeps working in memory.
    }
  }, [items]);

  const addItem = useCallback((item: LostFoundItem) => {
    setItems((prev) => [item, ...prev]);
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { items, addItem, deleteItem };
}
