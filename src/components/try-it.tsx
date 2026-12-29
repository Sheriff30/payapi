'use client';

import { useState, useSyncExternalStore } from 'react';
import { Copy, Play } from 'lucide-react';

import { cn } from '@/lib/cn';
import { PRODUCTS, type Product } from '@/lib/plans';
import { SNIPPETS, type Snippet } from '@/lib/sandbox';
import { SITE_URL } from '@/lib/site';
import { readKey } from '@/lib/test-key';
import { useLanguage } from '@/lib/words-context';
import { CONTROL, Spinner, useToast } from '@/ui';

import { Code } from './code';
import { NewKeyButton } from './new-key';
import { pill } from './pill';

type Answer = { status: number; ms: number; left: string | null; body: string };

const never = () => () => undefined;

/** Sends a real request to the real API, and shows what came back. */
export function TryIt() {
  const { t } = useLanguage();
  const toast = useToast();
  const [product, setProduct] = useState<Product>('transactions');
  const [language, setLanguage] = useState<Snippet>('curl');
  // The key made a moment ago, kept for this tab only, until another is written over it.
  const kept = useSyncExternalStore(never, readKey, () => '');
  const [typed, setKey] = useState<string | null>(null);
  const key = typed ?? kept;
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  const handleSend = async () => {
    setIsAsking(true);
    const start = performance.now();
    try {
      const reply = await fetch(`/api/v1/${product}`, { headers: { Authorization: `Bearer ${key.trim()}` } });
      setAnswer({
        status: reply.status,
        ms: Math.round(performance.now() - start),
        left: reply.headers.get('X-Left'),
        body: JSON.stringify(await reply.json(), null, 2),
      });
    } catch {
      toast(t('errors.connection'), 'danger');
    } finally {
      setIsAsking(false);
    }
  };
  const snippet = SNIPPETS[language](`${SITE_URL}/api/v1/${product}`, key.trim() || 'test_…');
  const handleCopy = () => void navigator.clipboard.writeText(snippet).then(() => toast(t('keys.copied')));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-5">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="pb-2.5 text-sm font-bold text-fg">{t('try.product')}</legend>
          {PRODUCTS.map((each) => (
            <label
              key={each}
              className="cursor-pointer rounded-full border border-border-strong bg-surface px-4 py-1.5 text-[15px] text-fg outline-offset-2 outline-ring transition-colors hover:border-fg has-checked:border-fg has-checked:bg-fg has-checked:text-fg-inverse has-focus-visible:outline-2"
            >
              <input
                type="radio"
                name="product"
                value={each}
                checked={each === product}
                onChange={() => setProduct(each)}
                className="sr-only"
              />
              {t(`products.${each}`)}
            </label>
          ))}
        </fieldset>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="try-key" className="text-sm font-bold text-fg">
            {t('try.key')}
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="try-key"
              dir="ltr"
              value={key}
              onChange={(event) => setKey(event.target.value)}
              placeholder="test_…"
              autoComplete="off"
              spellCheck={false}
              className={cn(CONTROL, 'min-w-0 flex-1 basis-60 font-mono')}
            />
            <NewKeyButton onMade={setKey} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => void handleSend()}
          aria-busy={isAsking || undefined}
          className={cn(pill(), 'self-start')}
        >
          {isAsking ? <Spinner /> : <Play aria-hidden="true" className="size-4 fill-current rtl:-scale-x-100" />}
          {t('try.send')}
        </button>
        <Code
          code={snippet}
          label={t('try.request')}
          className="shadow-none"
          actions={
            <>
              {(Object.keys(SNIPPETS) as Snippet[]).map((each) => (
                <button
                  key={each}
                  type="button"
                  aria-pressed={each === language}
                  onClick={() => setLanguage(each)}
                  className="cursor-pointer rounded-md px-2 py-1 text-xs text-night-muted focus-ring hover:text-night-fg aria-pressed:text-night-fg aria-pressed:underline"
                >
                  {each}
                </button>
              ))}
              <button
                type="button"
                aria-label={t('keys.copy')}
                onClick={handleCopy}
                className="cursor-pointer rounded-md p-1.5 text-night-muted focus-ring hover:text-night-fg"
              >
                <Copy aria-hidden="true" className="size-4" />
              </button>
            </>
          }
        />
      </div>
      <div aria-live="polite" className="flex min-w-0 flex-col gap-3">
        <h3 className="text-sm font-bold text-fg">{t('try.answer')}</h3>
        {answer ? (
          <>
            <p className="flex flex-wrap gap-x-5 text-[15px] text-fg-muted">
              <span className={cn('font-bold', answer.status === 200 ? 'text-success' : 'text-danger')}>
                {answer.status}
              </span>
              <span>{t('try.took', { ms: answer.ms })}</span>
              {answer.left !== null && <span>{t('try.left', { count: Number(answer.left) })}</span>}
            </p>
            <Code code={answer.body} label={t('try.answer')} className="shadow-none" />
          </>
        ) : (
          <p className="flex min-h-60 grow items-center justify-center rounded-lg border border-dashed border-border-strong p-6 text-center text-fg-muted">
            {t('try.nothing')}
          </p>
        )}
      </div>
    </div>
  );
}
