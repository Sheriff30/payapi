import Link from 'next/link';

import { Circle } from '@/components/circle';
import { Code } from '@/components/code';
import { EmailForm } from '@/components/email-form';
import { Partners } from '@/components/partners';
import { pill } from '@/components/pill';
import { ReadyToStart } from '@/components/site-footer';
import { to } from '@/lib/lang';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return {
    ...metadataOf({ lang, path: '/', title: t('site.name'), description: t('site.description') }),
    title: { absolute: `${t('site.name')} · ${t('home.title')}` },
  };
};

const EXAMPLE = `<form id="form-id" method="GET"> </form>
<script
  src="https://loremipsum.com/api.js"
  data-client-name="Your Company's Name"
  data-form-id="form-id"
  data-key="test_key"
  data-product="transactions"
  data-env="sandbox">
</script>`;
const FEATURES = ['finances', 'banking', 'payments'];

export default async function HomePage({ params }: Props) {
  const { lang, t } = await languageOf(params);
  const link = 'focus-ring rounded-sm underline decoration-1 underline-offset-4 hover:text-fg';
  return (
    <>
      <Circle className="start-1/2 -top-137.5 -z-10 -translate-x-1/2 md:-top-125 md:size-237 lg:-top-43 lg:ms-117.5 lg:size-195 rtl:translate-x-1/2" />
      <section className="frame flex flex-col items-center justify-between gap-6 pb-20 text-center md:gap-10 md:pb-24 lg:flex-row lg:pt-18 lg:pb-19 lg:text-start">
        <div className="flex flex-col items-center max-lg:order-2 lg:items-start">
          <h1 className="font-display text-[32px] leading-9 text-fg md:max-w-130 md:text-[48px] md:leading-14 lg:max-w-136.5 lg:text-[72px] lg:leading-18">
            {t('home.title')}
          </h1>
          <EmailForm className="mt-7 lg:mt-9" />
          <p className="mt-4 text-[15px] leading-7 text-fg-muted lg:ps-7">
            {t('home.questions')}{' '}
            <Link href={to(lang, '/contact')} className={link}>
              {t('home.contact')}
            </Link>
          </p>
        </div>
        <div
          className="relative aspect-262/499 w-31 shrink-0 max-lg:mt-4 md:mt-8 md:w-39 lg:me-24 lg:mt-0 lg:w-65.5"
          aria-hidden="true"
        >
          {/* oxlint-disable-next-line nextjs/no-img-element -- a drawing has nothing to optimise */}
          <img
            src="/images/phone.svg"
            alt=""
            width={419}
            height={660}
            className="phone drawing left-[-20.2%] w-[159.9%]"
          />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-night text-night-fg">
        <Circle className="start-1/2 -top-150 -z-10 -translate-x-1/2 bg-night-disc md:-top-137 lg:-top-90 lg:-ms-142 rtl:translate-x-1/2" />
        <div className="frame flex flex-col items-center justify-between gap-14 py-20 text-center lg:flex-row lg:py-25 lg:text-start">
          <Partners className="max-lg:w-full max-lg:max-w-136 lg:order-2 lg:w-134" />
          <div className="flex max-w-111.25 flex-col items-center lg:items-start">
            <h2 className="title-section text-night-fg">{t('home.who')}</h2>
            <p className="mt-6 text-[15px] leading-7 text-night-muted">{t('home.whoText')}</p>
            <Link href={to(lang, '/about')} className={`${pill({ look: 'light' })} mt-8`}>
              {t('home.about')}
            </Link>
          </div>
        </div>
      </section>

      <section className="frame grid items-center gap-10 pt-20 text-center md:pt-25 lg:grid-cols-[445px_445px] lg:gap-31 lg:pt-37 lg:text-start">
        <Code code={EXAMPLE} label={t('home.code')} isTyped className="mx-auto w-full max-w-111.25" />
        <div className="mx-auto max-w-140">
          <h2 className="title-section">{t('home.easy')}</h2>
          <p className="mt-6 text-[15px] leading-7 text-fg-muted">
            {t('home.easyText')}{' '}
            <Link href={to(lang, '/docs')} className={link}>
              {t('home.docs')}
            </Link>
          </p>
        </div>
      </section>

      <section className="relative">
        <Circle className="start-1/2 top-60 -z-10 ms-82 max-lg:hidden" />
        <div className="frame flex flex-col items-center gap-10 pt-20 text-center lg:flex-row lg:justify-between lg:pt-37 lg:text-start">
          <div className="max-w-140 max-lg:order-2 lg:max-w-111.25">
            <h2 className="title-section">{t('home.simple')}</h2>
            <p className="mt-6 text-[15px] leading-7 text-fg-muted">{t('home.simpleText')}</p>
          </div>
          <div className="relative aspect-565/499 w-full max-w-90 shrink-0 lg:max-w-141.25">
            {/* oxlint-disable-next-line nextjs/no-img-element -- a drawing has nothing to optimise */}
            <img
              src="/images/phones.svg"
              alt={t('home.phones')}
              width={722}
              height={660}
              className="drawing left-[-9.4%] w-[127.8%]"
            />
          </div>
        </div>
      </section>

      <ul className="frame grid gap-16 py-20 md:grid-cols-3 md:gap-4 lg:gap-7.5 lg:pt-37 lg:pb-21">
        {FEATURES.map((feature) => (
          <li key={feature} className="flex flex-col items-center text-center">
            {/* oxlint-disable-next-line nextjs/no-img-element -- a drawing has nothing to optimise */}
            <img src={`/images/icon-${feature}.svg`} alt="" width={106} height={106} className="md:max-lg:size-22" />
            <h3 className="mt-8 text-lg font-bold text-fg">{t(`features.${feature}.title`)}</h3>
            <p className="mt-4 text-[15px] leading-7 text-fg-muted">{t(`features.${feature}.text`)}</p>
          </li>
        ))}
      </ul>
      <ReadyToStart lang={lang} />
    </>
  );
}
