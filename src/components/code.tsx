import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type Props = { code: string; label: string; actions?: ReactNode; className?: string; isTyped?: boolean };

/** A window with code in it. Code reads from the left in every language. */
export const Code = ({ code, label, actions, className, isTyped }: Props) => (
  <figure
    dir="ltr"
    aria-label={label}
    className={cn('overflow-hidden rounded-lg bg-night text-start text-night-fg shadow-window', className)}
  >
    <div className="flex min-h-10 items-center gap-1.5 bg-night-raised px-4">
      <span aria-hidden="true" className="size-4 rounded-full bg-accent-night" />
      <span aria-hidden="true" className="size-4 rounded-full bg-[#54789a]" />
      <span aria-hidden="true" className="size-4 rounded-full bg-[#36536b]" />
      <div className="ms-auto flex items-center gap-1">{actions}</div>
    </div>
    {/* A keyboard has to be able to scroll it. */}
    {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
    <pre tabIndex={0} className="overflow-x-auto p-5 font-mono text-[11px]/5 focus-ring md:p-8 md:text-[13px]/5">
      <code>
        {code.split('\n').map((line, row) => (
          <span
            key={`${row}${line}`}
            className={cn('block min-h-5', isTyped && 'typed')}
            style={isTyped ? { animationDelay: `${row * 90}ms` } : undefined}
          >
            {line}
          </span>
        ))}
      </code>
    </pre>
  </figure>
);
