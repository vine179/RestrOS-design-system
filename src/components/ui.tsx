import {
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { avatarTone, cn, initials } from '../lib/utils';

/* ---------------------------------------------------------------- surfaces */

export function Card({
  children,
  className,
  style,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn('rounded-lg border', className)}
      style={{
        background: 'var(--panel)',
        borderColor: 'var(--border)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
  bodyClassName,
  titleSize = 'sm',
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  titleSize?: 'sm' | 'md';
}) {
  return (
    <Card className={cn('flex min-w-0 flex-col', className)}>
      {(title || action || subtitle) && (
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 sm:px-6">
          <div className="min-w-0">
            {title && (
              <h3
                className={cn(
                  'font-medium leading-tight',
                  titleSize === 'sm'
                    ? 'text-[12px] uppercase tracking-[0.13em]'
                    : 'text-[15px] tracking-[-0.01em]',
                )}
                style={{ color: 'var(--text)' }}
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-1 text-[12px] leading-snug" style={{ color: 'var(--muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={cn('min-w-0 flex-1', bodyClassName)}>{children}</div>
    </Card>
  );
}

export function PageHeader({
  actions,
  className,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}) {
  if (!actions) return null;
  return (
    <div className={cn('mb-2 flex flex-wrap items-center justify-end gap-2', className)}>
      {actions}
    </div>
  );
}

/* ---------------------------------------------------------------- buttons */

type ButtonVariant = 'primary' | 'accent' | 'soft' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'xs' | 'sm' | 'md';

const BUTTON_SIZES: Record<ButtonSize, string> = {
  xs: 'h-7 gap-1.5 rounded-lg px-2.5 text-[12px]',
  sm: 'h-9 gap-1.5 rounded-xl px-3.5 text-[13px]',
  md: 'h-10 gap-2 rounded-xl px-4 text-[13.5px]',
};

export function Btn({
  children,
  variant = 'soft',
  size = 'sm',
  className,
  icon,
  ...props
}: {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const styles: Record<ButtonVariant, CSSProperties> = {
    primary: { background: 'var(--text)', color: 'var(--panel)', borderColor: 'transparent' },
    accent: { background: 'var(--accent)', color: '#fff', borderColor: 'transparent' },
    soft: { background: 'var(--panel-2)', color: 'var(--text)', borderColor: 'var(--border)' },
    outline: { background: 'transparent', color: 'var(--text)', borderColor: 'var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--text-soft)', borderColor: 'transparent' },
    danger: { background: 'var(--danger-soft)', color: 'var(--danger)', borderColor: 'transparent' },
  };

  return (
    <button
      {...props}
      className={cn(
        'inline-flex select-none items-center justify-center border font-medium transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45',
        BUTTON_SIZES[size],
        className,
      )}
      style={{ ...styles[variant], ...props.style }}
    >
      {icon}
      {children}
    </button>
  );
}

export function IconBtn({
  children,
  label,
  active,
  size = 'md',
  className,
  ...props
}: {
  children: ReactNode;
  label: string;
  active?: boolean;
  size?: 'sm' | 'md';
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const sizes = { sm: 'h-7 w-7', md: 'h-9 w-9' };
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center rounded-full transition-colors',
        sizes[size],
        className,
      )}
      style={{
        background: active ? 'var(--panel-2)' : 'transparent',
        color: active ? 'var(--text)' : 'var(--muted)',
        border: '1px solid transparent',
      }}
    >
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------- inputs */

const FIELD_BASE =
  'w-full rounded-xl border px-3.5 text-[13.5px] outline-none transition-colors placeholder:opacity-60';

function fieldStyle(): CSSProperties {
  return {
    background: 'var(--panel-2)',
    borderColor: 'var(--border)',
    color: 'var(--text)',
    height: 40,
  };
}

export function Input({ className, style, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(FIELD_BASE, className)}
      style={{ ...fieldStyle(), ...style }}
    />
  );
}

export function Textarea({
  className,
  style,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(FIELD_BASE, 'resize-none py-2.5', className)}
      style={{ ...fieldStyle(), height: 'auto', ...style }}
    />
  );
}

export function Select({
  className,
  style,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(FIELD_BASE, 'appearance-none pr-9', className)}
        style={{ ...fieldStyle(), ...style }}
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        style={{ color: 'var(--muted)' }}
      />
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn('flex flex-col gap-1.5', className)}>
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.1em]"
        style={{ color: 'var(--muted)' }}
      >
        {label}
      </span>
      {children}
      {hint && (
        <span className="text-[11.5px]" style={{ color: 'var(--muted-2)' }}>
          {hint}
        </span>
      )}
    </label>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn('relative', className)}>
      <Search
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        style={{ color: 'var(--muted)' }}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(FIELD_BASE, 'pl-9')}
        style={fieldStyle()}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2"
          style={{ color: 'var(--muted)' }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  size = 'md',
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  size?: 'sm' | 'md';
}) {
  const dims = size === 'sm' ? { w: 34, h: 19, knob: 15 } : { w: 42, h: 24, knob: 18 };
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      className="relative shrink-0 rounded-full transition-colors"
      style={{
        width: dims.w,
        height: dims.h,
        background: checked ? 'var(--accent)' : 'var(--border-strong)',
      }}
    >
      <span
        className="absolute top-1/2 rounded-full bg-white shadow transition-all"
        style={{
          width: dims.knob,
          height: dims.knob,
          left: checked ? dims.w - dims.knob - 3 : 3,
          transform: 'translateY(-50%)',
        }}
      />
    </button>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = 'sm',
  className,
}: {
  options: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div
      className={cn('inline-flex flex-wrap items-center gap-1 rounded-full p-1', className)}
      style={{ background: 'var(--panel-2)', border: '1px solid var(--border)' }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-full font-medium transition-all',
              size === 'sm' ? 'px-3 py-1.5 text-[12px]' : 'px-4 py-2 text-[13px]',
            )}
            style={
              selected
                ? {
                    background: 'var(--panel)',
                    color: 'var(--text)',
                  }
                : { color: 'var(--muted)' }
            }
          >
            {option.label}
            {typeof option.count === 'number' && (
              <span
                className="ml-1.5 text-[11px] tabular-nums"
                style={{ color: selected ? 'var(--muted)' : 'var(--muted-2)' }}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- feedback */

export type Tone = 'neutral' | 'success' | 'warn' | 'danger' | 'accent';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: 'var(--panel-2)', fg: 'var(--muted)' },
  success: { bg: 'var(--success-soft)', fg: 'var(--success)' },
  warn: { bg: 'var(--warn-soft)', fg: 'var(--warn)' },
  danger: { bg: 'var(--danger-soft)', fg: 'var(--danger)' },
  accent: { bg: 'var(--accent-soft)', fg: 'var(--accent-text)' },
};

export function Badge({
  children,
  tone = 'neutral',
  dot,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize',
        className,
      )}
      style={{ background: t.bg, color: t.fg }}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.fg }} />}
      {children}
    </span>
  );
}

export function Avatar({
  name,
  size = 36,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const [bg, fg] = avatarTone(name);
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold',
        className,
      )}
      style={{
        width: size,
        height: size,
        background: bg,
        color: fg,
        fontSize: Math.max(10, size * 0.34),
        letterSpacing: '0.01em',
      }}
      aria-hidden
    >
      {initials(name) || '?'}
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 py-14 text-center', className)}>
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{ background: 'var(--panel-2)', color: 'var(--muted)' }}
      >
        {icon}
      </div>
      <p className="text-[14px] font-medium">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-[12.5px]" style={{ color: 'var(--muted)' }}>
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Progress({
  value,
  tone = 'accent',
  className,
}: {
  value: number;
  tone?: 'accent' | 'success' | 'warn' | 'danger' | 'text';
  className?: string;
}) {
  const color =
    tone === 'accent'
      ? 'var(--accent)'
      : tone === 'success'
        ? 'var(--success)'
        : tone === 'warn'
          ? 'var(--warn)'
          : tone === 'danger'
            ? 'var(--danger)'
            : 'var(--text)';
  return (
    <div
      className={cn('h-1.5 w-full overflow-hidden rounded-full', className)}
      style={{ background: 'var(--border)' }}
    >
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }}
      />
    </div>
  );
}

/* ---------------------------------------------------------------- overlays */

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 560,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
      <div
        className="fixed inset-0"
        style={{ background: 'rgba(8, 8, 10, 0.55)', backdropFilter: 'blur(3px)' }}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="animate-pop relative z-10 my-auto w-full rounded-lg border p-6"
        style={{
          maxWidth: width,
          background: 'var(--panel)',
          borderColor: 'var(--border)',
          boxShadow: '0 40px 80px -32px rgba(0,0,0,0.6)',
        }}
      >
        <div className="mb-5 flex items-start justify-between gap-6">
          <div>
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.01em]">{title}</h2>
            {description && (
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--muted)' }}>
                {description}
              </p>
            )}
          </div>
          <IconBtn label="Close dialog" onClick={onClose}>
            <X size={17} />
          </IconBtn>
        </div>
        <div className="flex flex-col gap-4">{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

export function Popover({
  trigger,
  children,
  align = 'right',
  placement = 'bottom',
  width = 320,
  panelClassName,
}: {
  trigger: (open: boolean, toggle: () => void) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: 'left' | 'right';
  placement?: 'top' | 'bottom';
  width?: number;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      {trigger(open, () => setOpen((o) => !o))}
      {open && (
        <div
          className={cn(
            'animate-pop absolute z-50 overflow-hidden rounded-2xl border',
            placement === 'top' ? 'bottom-full mb-2' : 'mt-2',
            align === 'right' ? 'right-0' : 'left-0',
            panelClassName,
          )}
          style={{
            width,
            maxWidth: 'calc(100vw - 32px)',
            background: 'var(--panel)',
            borderColor: 'var(--border-strong)',
            boxShadow: '0 32px 64px -24px rgba(0,0,0,0.5)',
          }}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function MenuItem({
  children,
  onClick,
  icon,
  trailing,
  danger,
}: {
  children: ReactNode;
  onClick?: () => void;
  icon?: ReactNode;
  trailing?: ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] transition-colors hover:bg-[var(--panel-2)]"
      style={{ color: danger ? 'var(--danger)' : 'var(--text-soft)' }}
    >
      {icon}
      <span className="flex-1 truncate">{children}</span>
      {trailing}
    </button>
  );
}

export function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span
      className="flex h-4 w-4 items-center justify-center rounded-full"
      style={{
        background: checked ? 'var(--accent)' : 'transparent',
        border: checked ? 'none' : '1px solid var(--border-strong)',
        color: '#fff',
      }}
    >
      {checked && <Check size={11} strokeWidth={3} />}
    </span>
  );
}

/* ---------------------------------------------------------------- table bits */

export const TH =
  'px-4 py-3 text-left text-[10.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap';
export const TD = 'px-4 py-3.5 align-middle text-[13px]';

export function TableShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full min-w-[640px] border-collapse">{children}</table>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  badge,
  actions,
  children,
  footer,
  width = 420,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[75] flex justify-end">
      <div
        className="animate-fade absolute inset-0"
        style={{ background: 'rgba(8, 8, 10, 0.5)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Details'}
        className="animate-drawer relative flex h-full w-full flex-col border-l"
        style={{ maxWidth: width, background: 'var(--panel)', borderColor: 'var(--border)' }}
      >
        <div
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display truncate text-[18px] font-semibold tracking-[-0.01em]">
                {title}
              </h2>
              {badge}
              {actions}
            </div>
            {subtitle && (
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <IconBtn label="Close panel" onClick={onClose}>
            <X size={17} />
          </IconBtn>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && (
          <div className="border-t px-5 py-4" style={{ borderColor: 'var(--border)' }}>
            {footer}
          </div>
        )}
      </aside>
    </div>,
    document.body,
  );
}
