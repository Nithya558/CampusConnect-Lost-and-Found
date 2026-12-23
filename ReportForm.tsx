import { useState } from 'react';
import type { ItemFormData, ItemStatus } from '@/types';
import { CATEGORIES } from '@/lib/categories';

const EMPTY_FORM: ItemFormData = {
  name: '',
  category: '',
  description: '',
  location: '',
  date: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
};

interface ReportFormProps {
  status: ItemStatus;
  onSubmit: (data: ItemFormData) => { ok: boolean; message: string };
}

export default function ReportForm({ status, onSubmit }: ReportFormProps) {
  const [form, setForm] = useState<ItemFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ItemFormData, string>>>({});

  const set = (field: keyof ItemFormData) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof ItemFormData, string>> = {};

    if (!form.name.trim()) next.name = 'Please enter the item name.';
    if (!form.category) next.category = 'Please choose a category.';
    if (!form.description.trim()) {
      next.description = 'Please add a short description.';
    } else if (form.description.trim().length < 15) {
      next.description = 'Description should be at least 15 characters.';
    }
    if (!form.location.trim()) next.location = 'Please enter a location.';
    if (!form.date) next.date = 'Please pick a date.';
    else {
      const d = new Date(`${form.date}T00:00:00`);
      if (Number.isNaN(d.getTime()) || d > new Date()) {
        next.date = 'Date cannot be in the future.';
      }
    }
    if (!form.contactName.trim()) next.contactName = 'Please enter your name.';
    if (!form.contactEmail.trim()) {
      next.contactEmail = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) {
      next.contactEmail = 'Please enter a valid email address.';
    }
    if (form.contactPhone.trim() && !/^[+\d][\d\s\-()]{6,}$/.test(form.contactPhone.trim())) {
      next.contactPhone = 'Please enter a valid phone number.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const result = onSubmit(form);
    if (result.ok) {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  };

  const label = status === 'lost' ? 'lost' : 'found';
  const errorText = (field: keyof ItemFormData) =>
    errors[field] ? <p className="mt-1 text-xs font-medium text-rose-600">{errors[field]}</p> : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="rf-name" className="input-label">
            Item name <span className="text-rose-500">*</span>
          </label>
          <input
            id="rf-name"
            type="text"
            value={form.name}
            onChange={(e) => set('name')(e.target.value)}
            placeholder={status === 'lost' ? 'e.g. Black Leather Wallet' : 'e.g. Blue Jansport Backpack'}
            className={`input-field ${errors.name ? 'border-rose-400' : ''}`}
          />
          {errorText('name')}
        </div>

        <div>
          <label htmlFor="rf-category" className="input-label">
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="rf-category"
            value={form.category}
            onChange={(e) => set('category')(e.target.value)}
            className={`input-field ${errors.category ? 'border-rose-400' : ''}`}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errorText('category')}
        </div>

        <div>
          <label htmlFor="rf-date" className="input-label">
            Date {status === 'lost' ? 'lost' : 'found'} <span className="text-rose-500">*</span>
          </label>
          <input
            id="rf-date"
            type="date"
            value={form.date}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => set('date')(e.target.value)}
            className={`input-field ${errors.date ? 'border-rose-400' : ''}`}
          />
          {errorText('date')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rf-location" className="input-label">
            Location <span className="text-rose-500">*</span>
          </label>
          <input
            id="rf-location"
            type="text"
            value={form.location}
            onChange={(e) => set('location')(e.target.value)}
            placeholder="e.g. Main Library, 2nd floor study lounge"
            className={`input-field ${errors.location ? 'border-rose-400' : ''}`}
          />
          {errorText('location')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rf-description" className="input-label">
            Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="rf-description"
            value={form.description}
            onChange={(e) => set('description')(e.target.value)}
            rows={4}
            placeholder="Describe the item in detail — colour, brand, identifying marks, contents... This helps others recognise it."
            className={`input-field resize-y ${errors.description ? 'border-rose-400' : ''}`}
          />
          {errorText('description')}
        </div>
      </div>

      <div className="border-t border-slate-100 pt-5">
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-slate-500">
          Your contact details
        </h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="rf-cname" className="input-label">
              Your name <span className="text-rose-500">*</span>
            </label>
            <input
              id="rf-cname"
              type="text"
              value={form.contactName}
              onChange={(e) => set('contactName')(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className={`input-field ${errors.contactName ? 'border-rose-400' : ''}`}
            />
            {errorText('contactName')}
          </div>

          <div>
            <label htmlFor="rf-cemail" className="input-label">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="rf-cemail"
              type="email"
              value={form.contactEmail}
              onChange={(e) => set('contactEmail')(e.target.value)}
              placeholder="you@college.edu"
              className={`input-field ${errors.contactEmail ? 'border-rose-400' : ''}`}
            />
            {errorText('contactEmail')}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="rf-cphone" className="input-label">
              Phone number <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="rf-cphone"
              type="tel"
              value={form.contactPhone}
              onChange={(e) => set('contactPhone')(e.target.value)}
              placeholder="+91 98450 55678"
              className={`input-field ${errors.contactPhone ? 'border-rose-400' : ''}`}
            />
            {errorText('contactPhone')}
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-slate-100 pt-5">
        <button
          type="submit"
          className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${
            status === 'lost'
              ? 'bg-rose-600 hover:bg-rose-700'
              : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          Submit {label} report
        </button>
      </div>
    </form>
  );
}
