import type { ReactNode } from 'react';

export function Block({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-2">
      <header className="mb-4">
        <h2 className="font-display text-[17px] font-semibold tracking-[-0.01em]">{title}</h2>
        {description && (
          <p className="mt-1 max-w-[70ch] text-[12.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {description}
          </p>
        )}
      </header>
      <div
        className="rounded-lg border p-5 sm:p-6"
        style={{ background: 'var(--panel)', borderColor: 'var(--border)' }}
      >
        {children}
      </div>
    </section>
  );
}

export function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-wrap items-center gap-2 ${className ?? ''}`}>{children}</div>;
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--muted-2)' }}>
      {children}
    </p>
  );
}

export function Swatch({ name, token }: { name: string; token: string }) {
  return (
    <div className="min-w-0">
      <div
        className="mb-2 h-14 w-full rounded-lg border"
        style={{ background: `var(${token})`, borderColor: 'var(--border)' }}
      />
      <p className="truncate text-[12px] font-medium">{name}</p>
      <p className="truncate font-mono text-[10.5px]" style={{ color: 'var(--muted-2)' }}>
        {token}
      </p>
    </div>
  );
}

export function SwatchGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{children}</div>;
}
