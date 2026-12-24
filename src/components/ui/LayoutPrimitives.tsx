import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export function Container({
  children,
  className,
  size = 'default',
}: {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}) {
  const max = size === 'narrow' ? 'max-w-3xl' : size === 'wide' ? 'max-w-7xl' : 'max-w-5xl';
  return <div className={cn('mx-auto w-full px-5 sm:px-6 lg:px-8', max, className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
  tone = 'page',
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: 'page' | 'surface' | 'soft';
}) {
  return (
    <section
      id={id}
      className={cn(
        'py-12 sm:py-16',
        tone === 'surface' && 'bg-surface',
        tone === 'soft' && 'bg-surface-2/40',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <span className="text-xs font-semibold text-brand-ink">{eyebrow}</span>
      ) : null}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className={cn('max-w-xl space-y-2', align === 'center' && 'mx-auto')}>
          <h2 className="text-[1.45rem] font-bold leading-snug text-ink sm:text-[1.75rem]">
            {title}
          </h2>
          {description ? (
            <p className="text-[14px] leading-relaxed text-muted">{description}</p>
          ) : null}
        </div>
        {children ? <div className="shrink-0">{children}</div> : null}
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('bg-surface-2/40', className)}>
      <Container className="py-8 sm:py-10">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold text-brand-ink">{eyebrow}</p>
          ) : null}
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-[2.6rem]">{title}</h1>
          {description ? (
            <p className="mt-4 text-[15px] leading-7 text-muted sm:text-base">{description}</p>
          ) : null}
          {children ? <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
      </Container>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <hr className={cn('border-0 border-t border-line', className)} aria-hidden="true" />;
}
