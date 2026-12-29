'use client';

import { useState } from 'react';
import Link from 'next/link';
import * as Radix from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

import { cn } from '@/lib/cn';
import { to } from '@/lib/lang';
import { useLanguage } from '@/lib/words-context';

import { NAV } from './nav';
import { pill } from './pill';

type Props = { user: { name: string; isGuest: boolean } | null };

/** On a phone: the pages, on a dark sheet over the side. */
export function MobileMenu({ user }: Props) {
  const { t, lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const link = 'focus-ring rounded-md text-[15px] font-bold text-night-muted hover:text-night-fg';
  const handleLeave = () => setIsOpen(false);
  return (
    <Radix.Root open={isOpen} onOpenChange={setIsOpen}>
      <Radix.Trigger
        aria-label={t('site.menu')}
        className="ms-auto flex size-11 cursor-pointer flex-col items-center justify-center gap-1.25 rounded-md focus-ring md:hidden"
      >
        {['a', 'b', 'c'].map((line) => (
          <span key={line} aria-hidden="true" className="h-0.75 w-7 bg-fg" />
        ))}
      </Radix.Trigger>
      <Radix.Portal>
        <Radix.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Radix.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 end-0 z-50 flex w-75 flex-col items-center gap-9 overflow-y-auto bg-night px-6 pt-9 pb-8 outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right rtl:data-[state=open]:slide-in-from-left"
        >
          <Radix.Title className="sr-only">{t('site.menu')}</Radix.Title>
          <Radix.Close
            aria-label={t('common.close')}
            className="-m-1.5 cursor-pointer self-end rounded-md p-1.5 text-night-fg focus-ring"
          >
            <X aria-hidden="true" className="size-6" />
          </Radix.Close>
          <nav
            aria-label={t('site.main')}
            className="flex w-full flex-col items-center gap-9 border-t border-night-line pt-10"
          >
            {NAV.map(({ path, label }) => (
              <Link key={path} href={to(lang, path)} className={link} onClick={handleLeave}>
                {t(label)}
              </Link>
            ))}
            <Link href={to(lang, '/contact')} className={cn(pill(), 'w-full')} onClick={handleLeave}>
              {t('demo.go')}
            </Link>
            <Link href={to(lang, user ? '/dashboard' : '/login')} className={link} onClick={handleLeave}>
              {t(user ? 'account.dashboard' : 'auth.login.title')}
            </Link>
            {(!user || user.isGuest) && (
              <Link href={to(lang, '/sign-up')} className={link} onClick={handleLeave}>
                {t('auth.signUp.title')}
              </Link>
            )}
          </nav>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}
