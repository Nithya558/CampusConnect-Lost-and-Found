import type { LostFoundItem } from '@/types';

const daysAgo = (n: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

const stamp = (n: number): string => {
  const d = new Date();
  d.setHours(d.getHours() - n);
  return d.toISOString();
};

export const sampleItems: LostFoundItem[] = [
  {
    id: 'sample-1',
    name: 'Black Leather Wallet',
    category: 'Wallet / ID',
    description:
      'Bifold wallet with a maroon college ID inside. Has a small scratch near the stitching. Contains no cash, cards intact.',
    location: 'Main Library, 2nd floor study lounge',
    date: daysAgo(1),
    contactName: 'Alex Demo',
    contactEmail: 'alex.demo@campusconnect.example',
    contactPhone: '+91 90000 00001',
    status: 'lost',
    createdAt: stamp(3),
  },
  {
    id: 'sample-2',
    name: 'Silver Water Bottle',
    category: 'Bottle',
    description:
      'Steel insulated bottle with a black cap and a hiking sticker on the side. Found near the fountain after the morning lecture.',
    location: 'Science Block, main fountain',
    date: daysAgo(1),
    contactName: 'Priya Demo',
    contactEmail: 'priya.demo@campusconnect.example',
    contactPhone: '+91 90000 00002',
    status: 'found',
    createdAt: stamp(8),
  },
  {
    id: 'sample-3',
    name: 'Blue Jansport Backpack',
    category: 'Bag',
    description:
      'Navy blue backpack with textbooks inside. Front pocket has a chemistry lab manual with handwritten notes.',
    location: 'Hostel B common room',
    date: daysAgo(2),
    contactName: 'Jordan Demo',
    contactEmail: 'jordan.demo@campusconnect.example',
    contactPhone: '+91 90000 00003',
    status: 'lost',
    createdAt: stamp(26),
  },
  {
    id: 'sample-4',
    name: 'Wireless Earbuds (White Case)',
    category: 'Electronics',
    description:
      'White TWS earbuds in a charging case. Case lid is slightly loose. Found on a bench beside the basketball court.',
    location: 'Sports Complex, east bench',
    date: daysAgo(3),
    contactName: 'Sam Demo',
    contactEmail: 'sam.demo@campusconnect.example',
    contactPhone: '+91 90000 00004',
    status: 'found',
    createdAt: stamp(40),
  },
  {
    id: 'sample-5',
    name: 'Gold-Tone Analog Watch',
    category: 'Jewellery / Watch',
    description:
      'Slim gold-tone watch with a brown leather strap. Gift engraving on the back, sentimental value. Likely left in a washroom.',
    location: 'Arts Faculty, Block C washroom',
    date: daysAgo(4),
    contactName: 'Isha Demo',
    contactEmail: 'isha.demo@campusconnect.example',
    contactPhone: '+91 90000 00005',
    status: 'lost',
    createdAt: stamp(52),
  },
  {
    id: 'sample-6',
    name: 'Grey Wool Scarf',
    category: 'Clothing',
    description:
      'Soft grey wool scarf with green fringe. Neatly folded and handed to the front desk staff by another student.',
    location: 'Auditorium, front-desk lost and found',
    date: daysAgo(6),
    contactName: 'Leo Demo',
    contactEmail: 'leo.demo@campusconnect.example',
    contactPhone: '+91 90000 00006',
    status: 'found',
    createdAt: stamp(75),
  },
  {
    id: 'sample-7',
    name: 'Green Cycle Helmet',
    category: 'Other',
    description:
      'Matte green cycling helmet, size M, with reflective strips. Left on the rack near the cycle stand.',
    location: 'Cycle stand, Main Gate side',
    date: daysAgo(8),
    contactName: 'Maya Demo',
    contactEmail: 'maya.demo@campusconnect.example',
    contactPhone: '+91 90000 00007',
    status: 'found',
    createdAt: stamp(96),
  },
  {
    id: 'sample-8',
    name: 'Scientific Calculator fx-991EX',
    category: 'Electronics',
    description:
      'Casio fx-991EX calculator with initials "A.K." on masking tape at the back. Missing after the physics exam.',
    location: 'Examination Hall, Room 204',
    date: daysAgo(9),
    contactName: 'Arjun Demo',
    contactEmail: 'arjun.demo@campusconnect.example',
    contactPhone: '+91 90000 00008',
    status: 'lost',
    createdAt: stamp(120),
  },
];
