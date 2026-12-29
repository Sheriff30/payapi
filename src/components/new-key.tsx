'use client';

import { useActionState, useEffect, useState } from 'react';
import { Copy, Plus } from 'lucide-react';

import { createKey, type NewKey } from '@/actions/payapi';
import { keepKey } from '@/lib/test-key';
import { useLanguage } from '@/lib/words-context';
import { Alert, Button, CONTROL, Dialog, SubmitButton, useToast } from '@/ui';

type FormProps = { onMade?: (key: string) => void; onDone: () => void };
function KeyForm({ onMade, onDone }: FormProps) {
  const { t } = useLanguage();
  const toast = useToast();
  const [state, run] = useActionState<NewKey, FormData>(createKey, {});
  const { key, problem, errors, values } = state;
  useEffect(() => {
    if (!key) return;
    keepKey(key);
    onMade?.(key);
    // oxlint-disable-next-line react/exhaustive-deps -- once for each key
  }, [key]);

  if (key)
    return (
      <div className="flex flex-col gap-4">
        <Alert tone="success">{t('keys.once')}</Alert>
        <code dir="ltr" className="rounded-md bg-surface-sunken p-3 font-mono text-sm break-all text-fg select-all">
          {key}
        </code>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => void navigator.clipboard.writeText(key).then(() => toast(t('keys.copied')))}
          >
            <Copy aria-hidden="true" />
            {t('keys.copy')}
          </Button>
          <Button onClick={onDone}>{t('keys.kept')}</Button>
        </div>
      </div>
    );
  return (
    <form action={run} noValidate className="flex flex-col gap-4">
      {problem && <Alert tone="danger">{t(problem)}</Alert>}
      <label className="flex flex-col gap-1.5 text-sm font-medium text-fg">
        {t('keys.name')}
        <input
          name="name"
          defaultValue={values?.name ?? t('keys.example')}
          maxLength={40}
          aria-invalid={errors?.name ? true : undefined}
          className={CONTROL}
        />
      </label>
      {errors?.name && <p className="text-sm text-danger">{t(errors.name)}</p>}
      <SubmitButton size="lg">{t('keys.make')}</SubmitButton>
    </form>
  );
}

/** Makes a key, and shows it the only time it can be seen. */
export function NewKeyButton({ onMade }: Pick<FormProps, 'onMade'>) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      title={t('keys.new')}
      text={t('keys.newText')}
      trigger={
        <Button variant="outline" className="h-11">
          <Plus aria-hidden="true" />
          {t('keys.new')}
        </Button>
      }
    >
      <KeyForm onMade={onMade} onDone={() => setIsOpen(false)} />
    </Dialog>
  );
}
