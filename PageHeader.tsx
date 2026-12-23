import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export default function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
        {subtitle}
      </p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
