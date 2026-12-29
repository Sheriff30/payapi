import { Circle, CornerCircle } from '@/components/circle';
import { CountUp } from '@/components/count-up';
import { ReadyToStart } from '@/components/site-footer';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/about', title: t('nav.about'), description: t('about.title') });
};

const STATS = [
  { key: 'members', value: 300, suffix: '+' },
  { key: 'offices', value: 3, suffix: '' },
  { key: 'analyzed', value: 10, suffix: 'M+' },
];

const Row = ({ title, text }: { title: string; text: string }) => (
  <div className="grid gap-4 text-center md:grid-cols-[190px_1fr] md:gap-10 md:text-start lg:grid-cols-[255px_1fr] lg:gap-7.5">
    <h2 className="font-display text-[24px] leading-8 text-fg md:text-[32px] md:leading-10">{title}</h2>
    <p className="text-[15px] leading-7 text-fg-muted">{text}</p>
  </div>
);

export default async function AboutPage({ params }: Props) {
  const { lang, t } = await languageOf(params);
  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <CornerCircle />
        <Circle className="start-1/2 top-155 -ms-310 max-lg:hidden" />
      </div>
      <div className="mx-auto max-w-250 px-6 pt-12 md:px-10 md:pt-18 lg:pt-20">
        <h1 className="mx-auto text-center title-page md:max-w-145 lg:mx-0 lg:max-w-182.5 lg:text-start">
          {t('about.title')}
        </h1>
        <div className="mt-13 flex flex-col gap-14">
          <Row title={t('about.vision')} text={t('about.visionText')} />
          <Row title={t('about.business')} text={t('about.businessText')} />
        </div>
      </div>
      <picture>
        <source media="(width < 48rem)" srcSet="/images/team-small.webp" />
        {/* oxlint-disable-next-line nextjs/no-img-element -- two crops of one photo, already small */}
        <img
          src="/images/team.webp"
          alt={t('about.photo')}
          width={1330}
          height={480}
          className="mt-18 h-75 w-full object-cover md:h-67 lg:mt-25 lg:h-125"
        />
      </picture>
      <dl className="frame mt-12 grid md:mt-18 md:grid-cols-3 md:gap-7.5">
        {STATS.map(({ key, value, suffix }) => (
          <div
            key={key}
            className="border-line/60 py-5 text-center max-md:first:border-t max-md:last:border-b md:border-y md:text-start"
          >
            <dt className="text-[15px] leading-7 text-fg-muted">{t(`about.${key}`)}</dt>
            <dd className="mt-2 font-display text-[56px] leading-14 text-accent">
              <CountUp to={value} suffix={suffix} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="mx-auto mt-14 flex max-w-250 flex-col gap-14 px-6 pb-16 md:px-10 md:pb-25 lg:mt-18">
        <Row title={t('about.culture')} text={t('about.cultureText')} />
        <Row title={t('about.people')} text={t('about.peopleText')} />
      </div>
      <ReadyToStart lang={lang} />
    </>
  );
}
