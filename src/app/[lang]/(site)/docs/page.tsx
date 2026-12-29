import { CornerCircle } from '@/components/circle';
import { TryIt } from '@/components/try-it';
import { PLAN_NAMES, PRODUCTS, has } from '@/lib/plans';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/docs', title: t('docs.title'), description: t('docs.text') });
};

const STATUSES = [200, 401, 403, 404, 429];

export default async function DocsPage({ params }: Props) {
  const { t } = await languageOf(params);
  const cell = 'border-b border-border py-3 pe-6 text-start align-top';
  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <CornerCircle />
      </div>
      <div className="frame flex flex-col gap-16 pt-12 pb-24 md:pt-18 lg:pt-20">
        <div>
          <h1 className="title-page">{t('docs.title')}</h1>
          <p className="mt-5 max-w-160 text-[15px] leading-7 text-fg-muted">{t('docs.text')}</p>
        </div>
        <section aria-labelledby="try" className="flex flex-col gap-6">
          <h2 id="try" className="title-small">
            {t('try.title')}
          </h2>
          <TryIt />
        </section>
        <section aria-labelledby="products" className="flex flex-col gap-4">
          <h2 id="products" className="title-small">
            {t('docs.products')}
          </h2>
          <ul className="border-t border-border">
            {PRODUCTS.map((product) => (
              <li
                key={product}
                className="grid gap-x-6 gap-y-1 border-b border-border py-3 text-[15px] leading-7 md:grid-cols-[16rem_1fr_auto]"
              >
                <code dir="ltr" className="font-mono text-base text-fg rtl:text-end">
                  GET /api/v1/{product}
                </code>
                <span className="text-fg-muted">{t(`docs.${product}`)}</span>
                <span className="text-fg-muted">
                  {t('docs.from', {
                    plan: t(`plans.${PLAN_NAMES.find((plan) => has(plan, product)) ?? 'premium'}.name`),
                  })}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="answers" className="flex flex-col gap-4">
          <h2 id="answers" className="title-small">
            {t('docs.answers')}
          </h2>
          <table className="w-full border-t border-border text-[15px] leading-7">
            <thead className="sr-only">
              <tr>
                <th>{t('docs.status')}</th>
                <th>{t('docs.meaning')}</th>
              </tr>
            </thead>
            <tbody>
              {STATUSES.map((status) => (
                <tr key={status}>
                  <th scope="row" className={`${cell} w-24 font-mono font-normal text-fg`}>
                    {status}
                  </th>
                  <td className={`${cell} text-fg-muted`}>{t(`docs.s${status}`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
