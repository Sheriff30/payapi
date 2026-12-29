import { Check } from 'lucide-react';

import { CornerCircle } from '@/components/circle';
import { PlanButton } from '@/components/plan-button';
import { ReadyToStart } from '@/components/site-footer';
import { cn } from '@/lib/cn';
import { has, PLAN_NAMES, PLANS, PRODUCTS } from '@/lib/plans';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/pricing', title: t('nav.pricing'), description: t('plans.free.text') });
};

export default async function PricingPage({ params }: Props) {
  const { lang, t } = await languageOf(params);
  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <CornerCircle />
      </div>
      <div className="frame pt-12 pb-14 text-center md:pt-18 md:pb-24 lg:pt-20 lg:text-start">
        <h1 className="title-page">{t('nav.pricing')}</h1>
        <div className="mt-11 grid gap-16 md:mt-16 md:grid-cols-3 md:gap-2 lg:gap-7.5">
          {PLAN_NAMES.map((plan) => (
            <section key={plan} aria-labelledby={plan} className="flex flex-col items-center lg:items-start">
              <h2 id={plan} className="font-display text-[24px] leading-10 text-accent lg:text-[32px]">
                {t(`plans.${plan}.name`)}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-fg-muted md:min-h-21 lg:min-h-14">
                {t(`plans.${plan}.text`)}
              </p>
              <p dir="ltr" className="mt-4 font-display text-[56px] leading-14 text-fg md:max-lg:text-[48px]">
                ${(PLANS[plan].price / 100).toFixed(2)}
              </p>
              <ul className="mt-6 flex w-full flex-col gap-2 border-y border-line/60 py-6 max-lg:items-center">
                {PRODUCTS.map((product, index) => (
                  <li
                    key={product}
                    className={cn(
                      'flex w-34 items-center gap-6 text-[15px] leading-7 text-fg',
                      !has(plan, product) && 'text-fg-muted',
                    )}
                  >
                    {has(plan, product) ? (
                      <Check
                        aria-hidden="true"
                        strokeWidth={3}
                        className="tick size-3.5 shrink-0 text-accent"
                        style={{ animationDelay: `${index * 70}ms` }}
                      />
                    ) : (
                      <span className="size-3.5 shrink-0">
                        <span className="sr-only">{t('plans.without')}</span>
                      </span>
                    )}
                    {t(`products.${product}`)}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <PlanButton plan={plan} label={t('plans.go')} name={t(`plans.${plan}.name`)} />
              </div>
            </section>
          ))}
        </div>
      </div>
      <ReadyToStart lang={lang} />
    </>
  );
}
