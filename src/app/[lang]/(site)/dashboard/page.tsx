import Link from 'next/link';

import { CornerCircle } from '@/components/circle';
import { KeyList } from '@/components/key-list';
import { NewKeyButton } from '@/components/new-key';
import { pill } from '@/components/pill';
import { UsageChart } from '@/components/usage-chart';
import { cn } from '@/lib/cn';
import { to } from '@/lib/lang';
import { PLANS } from '@/lib/plans';
import { getDashboard, getPlan } from '@/server/api';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({
    lang,
    path: '/dashboard',
    title: t('account.dashboard'),
    description: t('dashboard.empty'),
    isPrivate: true,
  });
};

export default async function DashboardPage({ params }: Props) {
  const { lang, t, formats } = await languageOf(params);
  const plan = await getPlan();
  const panel = 'rounded-lg bg-surface p-6 shadow-float';
  if (!plan)
    return (
      <div className="mx-auto flex max-w-140 flex-col items-center gap-6 px-6 py-24 text-center">
        <h1 className="title-page">{t('dashboard.emptyTitle')}</h1>
        <p className="text-[15px] leading-7 text-fg-muted">{t('dashboard.empty')}</p>
        <Link href={to(lang, '/pricing')} className={pill()}>
          {t('dashboard.choose')}
        </Link>
      </div>
    );
  const { keys, calls, usage, used } = await getDashboard();
  const { limit } = PLANS[plan];
  // oxlint-disable-next-line react/purity -- a server component runs once for each request
  const now = Date.now();
  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <CornerCircle />
      </div>
      <div className="frame pt-12 pb-24 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h1 className="title-page">{t('account.dashboard')}</h1>
          <Link href={to(lang, '/docs')} className={pill({ look: 'line' })}>
            {t('dashboard.docs')}
          </Link>
        </div>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
          <section aria-labelledby="plan" className={cn(panel, 'flex flex-col gap-4')}>
            <h2 id="plan" className="font-display text-[28px] leading-9 text-accent">
              {t(`plans.${plan}.name`)}
            </h2>
            <p className="text-[15px] leading-6 text-fg">
              {limit ? t('usage.of', { used, limit }) : t('usage.month', { count: used })}
            </p>
            {limit && (
              <div className="h-2.5 overflow-hidden rounded-full bg-surface-sunken" aria-hidden="true">
                <div
                  className={cn('h-full rounded-full', used >= limit ? 'bg-danger' : 'bg-fg')}
                  style={{ width: `${Math.min(100, (used / limit) * 100)}%` }}
                />
              </div>
            )}
            <Link
              href={to(lang, '/pricing')}
              className="self-start rounded-sm text-[15px] text-fg underline underline-offset-4 focus-ring hover:text-accent"
            >
              {t('dashboard.change')}
            </Link>
          </section>
          <section aria-labelledby="usage" className={cn(panel, 'flex flex-col gap-5')}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="usage" className="text-lg font-bold text-fg">
                {t('usage.title')}
              </h2>
              <p className="flex gap-4 text-sm text-fg-muted">
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2.5 rounded-xs bg-fg" />
                  {t('usage.ok')}
                </span>
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2.5 rounded-xs bg-accent" />
                  {t('usage.refused')}
                </span>
              </p>
            </div>
            <UsageChart days={usage} t={t} formats={formats} />
          </section>
          <section aria-labelledby="keys" className={cn(panel, 'lg:col-span-2')}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="keys" className="text-lg font-bold text-fg">
                {t('keys.title')}
              </h2>
              <NewKeyButton />
            </div>
            <KeyList keys={keys} now={now} />
          </section>
          <section aria-labelledby="calls" className={cn(panel, 'lg:col-span-2')}>
            <h2 id="calls" className="text-lg font-bold text-fg">
              {t('calls.title')}
            </h2>
            {calls.length === 0 ? (
              <p className="py-6 text-fg-muted">{t('calls.none')}</p>
            ) : (
              <ul className="mt-2 divide-y divide-border">
                {calls.map(({ id, product, status, at, keys: key }) => (
                  <li key={id} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3 text-[15px]">
                    <span className={cn('w-10 font-mono font-medium', status === 200 ? 'text-success' : 'text-danger')}>
                      {status}
                    </span>
                    <code dir="ltr" className="font-mono text-base text-fg">
                      /v1/{product}
                    </code>
                    <span className="text-fg-muted">{key?.name}</span>
                    <time dateTime={at} className="ms-auto text-sm text-fg-muted">
                      {formats.ago(at, now)}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
