import Link from 'next/link';

import { type Lang, to } from '@/lib/lang';
import { getUser } from '@/server/user';
import { languageOf } from '@/server/words';

import { AccountMenu } from './account-menu';
import { Logo } from './logo';
import { MobileMenu } from './mobile-menu';
import { NAV } from './nav';
import { pill } from './pill';

export async function SiteHeader({ lang }: { lang: Lang }) {
  const { t } = await languageOf(Promise.resolve({ lang }));
  const user = await getUser();
  return (
    <header className="relative z-20 frame flex items-center pt-10">
      <a href="#main" className="sr-only z-50 rounded-md bg-surface p-3 focus-ring focus:not-sr-only focus:absolute">
        {t('site.skip')}
      </a>
      <Logo lang={lang} name={t('site.name')} />
      <nav aria-label={t('site.main')} className="ms-16 flex gap-10 max-lg:ms-8 max-lg:gap-6 max-md:hidden">
        {NAV.map(({ path, label }) => (
          <Link
            key={path}
            href={to(lang, path)}
            className="rounded-md text-[15px] font-bold text-fg-muted focus-ring transition-colors hover:text-fg"
          >
            {t(label)}
          </Link>
        ))}
      </nav>
      <div className="ms-auto flex items-center gap-3 max-md:hidden">
        <AccountMenu user={user} />
        <Link href={to(lang, '/contact')} className={pill()}>
          {t('demo.go')}
        </Link>
      </div>
      <MobileMenu user={user} />
    </header>
  );
}
