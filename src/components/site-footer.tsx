import Link from 'next/link';

import { type Lang, to } from '@/lib/lang';
import { languageOf } from '@/server/words';

import { Circle } from './circle';
import { EmailForm } from './email-form';
import { LanguageLink } from './language-link';
import { Logo } from './logo';
import { Mark } from './mark';
import { NAV } from './nav';
import { ThemeToggle } from './theme-toggle';

const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com', src: '/images/facebook.svg' },
  { name: 'Twitter', href: 'https://twitter.com', src: '/images/twitter.svg' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com', src: '/images/linkedin.svg' },
];

/** "Ready to start?", which closes every page of the site. */
export async function ReadyToStart({ lang }: { lang: Lang }) {
  const { t } = await languageOf(Promise.resolve({ lang }));
  return (
    <section className="relative frame flex flex-col items-center justify-between gap-7 pb-20 text-center md:pb-24 lg:flex-row lg:text-start">
      <h2 className="title-section">{t('demo.title')}</h2>
      <EmailForm />
    </section>
  );
}

export async function SiteFooter({ lang }: { lang: Lang }) {
  const { t } = await languageOf(Promise.resolve({ lang }));
  return (
    <footer className="relative isolate overflow-hidden bg-night text-night-fg">
      <Circle className="start-1/2 top-44 -z-10 -translate-x-1/2 bg-night-disc md:-top-34 md:ms-96 rtl:translate-x-1/2" />
      <div className="frame flex flex-col items-center gap-10 py-10 md:min-h-25 md:flex-row md:gap-16 md:py-5">
        <Logo lang={lang} name={t('site.name')} className="text-night-fg" />
        <nav aria-label={t('site.footer')} className="flex items-center gap-8 max-md:flex-col md:gap-10">
          {NAV.map(({ path, label }) => (
            <Link
              key={path}
              href={to(lang, path)}
              className="rounded-md text-[15px] font-bold text-night-muted focus-ring transition-colors hover:text-night-fg"
            >
              {t(label)}
            </Link>
          ))}
        </nav>
        <ul className="flex items-center gap-6 md:ms-auto">
          {SOCIAL.map(({ name, href, src }) => (
            <li key={name}>
              <a
                href={href}
                aria-label={name}
                className="block rounded-md focus-ring transition-colors hover:text-accent-night"
              >
                <Mark src={src} width={24} height={24} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-night-line py-4 text-sm text-night-muted max-md:justify-center max-md:text-center">
        <p>{t('footer.sample')}</p>
        <p lang="en" dir="ltr">
          Made with love by Sherif Fouad
        </p>
        <div className="on-night flex items-center">
          <LanguageLink />
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
