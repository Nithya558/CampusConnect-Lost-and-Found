export type ItemStatus = 'lost' | 'found';

export interface LostFoundItem {
  id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  date: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  status: ItemStatus;
  createdAt: string;
}

export interface ItemFormData {
  name: string;
  category: string;
  description: string;
  location: string;
  date: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}
