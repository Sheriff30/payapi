import { BookOpen, KeyRound, type LucideIcon } from 'lucide-react';

/** A person's own pages. */
export const ACCOUNT_LINKS: { path: string; label: string; Icon: LucideIcon }[] = [
  { path: '/dashboard', label: 'account.dashboard', Icon: KeyRound },
  { path: '/docs', label: 'account.docs', Icon: BookOpen },
];
