import Link from 'next/link';

import { cn } from '@/lib/cn';
import { type Lang, to } from '@/lib/lang';

import { Mark } from './mark';

export const Logo = ({ lang, name, className }: { lang: Lang; name: string; className?: string }) => (
  <Link href={to(lang, '/')} aria-label={name} className={cn('shrink-0 rounded-md text-fg focus-ring', className)}>
    <Mark src="/images/logo.svg" width={135} height={38} />
  </Link>
);
