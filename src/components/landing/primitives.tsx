import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1180px] px-5 sm:px-8', className)}>{children}</div>;
}

export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p
      className={cn(
        'flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]',
        tone === 'dark' ? 'text-brand-muted' : 'text-white/60',
      )}
    >
      <span
        className={cn('h-[2px] w-6', tone === 'dark' ? 'bg-brand-azure' : 'bg-brand-mint')}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      <div className={cn(align === 'center' && 'flex justify-center')}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </div>
      <h2
        id={id}
        className={cn(
          'mt-5 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[38px] lg:text-[44px]',
          tone === 'dark' ? 'text-brand-ink' : 'text-white',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 text-[16px] leading-[1.7] sm:text-[17px]',
            tone === 'dark' ? 'text-brand-muted' : 'text-white/70',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export const actionVariants = {
  primary:
    'bg-brand-ink text-white shadow-[0_12px_26px_-16px_rgba(10,23,48,0.9)] hover:bg-brand-navy hover:-translate-y-0.5',
  azure:
    'bg-brand-azure text-white shadow-[0_14px_30px_-14px_rgba(43,107,255,0.75)] hover:bg-brand-azureDeep hover:-translate-y-0.5',
  whatsapp:
    'bg-brand-emerald text-[#03231B] ring-1 ring-inset ring-white/20 shadow-[0_16px_34px_-14px_rgba(0,195,137,0.85)] hover:bg-brand-mint hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-14px_rgba(0,224,164,0.9)]',
  secondary:
    'bg-white text-brand-ink border border-brand-line hover:border-brand-azure/35 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-24px_rgba(10,23,48,0.45)]',
  light: 'bg-white text-brand-ink hover:bg-brand-fog hover:-translate-y-0.5',
  'outline-light':
    'border border-white/25 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/10 hover:-translate-y-0.5',
} as const;

export type ActionVariant = keyof typeof actionVariants;

const baseClasses =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2';

type ActionLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: ActionVariant;
  size?: 'md' | 'lg';
};

export function ActionLink({ variant = 'primary', size = 'md', className, children, ...props }: ActionLinkProps) {
  return (
    <a
      className={cn(
        baseClasses,
        size === 'lg' ? 'min-h-[54px] px-6 text-[15px]' : 'min-h-[44px] px-5 text-[14px]',
        actionVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'button'> & { variant?: ActionVariant; size?: 'md' | 'lg' }) {
  return (
    <button
      className={cn(
        baseClasses,
        size === 'lg' ? 'min-h-[54px] px-6 text-[15px]' : 'min-h-[44px] px-5 text-[14px]',
        actionVariants[variant],
        'disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn('h-[18px] w-[18px] shrink-0', className)}
    >
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.19-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.46s1.06 2.86 1.21 3.06c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.93L2 22l5.36-1.4a9.84 9.84 0 0 0 4.68 1.19h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 17.94h-.01a8.2 8.2 0 0 1-4.16-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.36 8.2 8.2 0 0 1 8.19-8.19c2.19 0 4.25.85 5.79 2.4a8.14 8.14 0 0 1 2.4 5.8 8.2 8.2 0 0 1-8.19 8.19Z" />
    </svg>
  );
}