import { CornerCircle } from '@/components/circle';
import { HelpForm } from '@/components/help-form';
import { Partners } from '@/components/partners';
import { ReadyToStart } from '@/components/site-footer';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/contact', title: t('nav.contact'), description: t('contact.heading') });
};

export default async function ContactPage({ params }: Props) {
  const { lang, t } = await languageOf(params);
  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <CornerCircle />
      </div>
      <div className="frame pt-12 pb-20 md:pt-18 md:pb-24 lg:pt-20 lg:pb-18">
        <h1 className="mx-auto text-center title-page md:max-w-120 lg:mx-0 lg:max-w-182.5 lg:text-start">
          {t('contact.heading')}
        </h1>
        <div className="mt-10 flex flex-col items-center justify-between gap-16 lg:flex-row">
          <HelpForm />
          <div className="flex w-full max-w-136 flex-col gap-10 text-center lg:w-134 lg:text-start">
            <h2 className="mx-auto max-w-111.25 font-display text-[24px] leading-8 text-fg-muted lg:mx-0">
              {t('contact.join')}
            </h2>
            <Partners className="text-fg" />
          </div>
        </div>
      </div>
      <ReadyToStart lang={lang} />
    </>
  );
}
