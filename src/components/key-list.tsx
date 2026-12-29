'use client';

import { useState } from 'react';

import { revokeKey } from '@/actions/payapi';
import { useLanguage } from '@/lib/words-context';
import type { Dashboard } from '@/server/api';
import { ActionForm, Button, Dialog, SubmitButton } from '@/ui';

function Revoke({ id, name }: { id: string; name: string }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      title={t('keys.revokeTitle', { name })}
      text={t('keys.revokeText')}
      trigger={
        <Button variant="ghost" size="sm" aria-label={`${t('keys.revoke')}, ${name}`} className="text-danger">
          {t('keys.revoke')}
        </Button>
      }
    >
      <ActionForm action={revokeKey} onDone={() => setIsOpen(false)} className="flex justify-end gap-2">
        <input type="hidden" name="id" value={id} />
        <Button variant="outline" onClick={() => setIsOpen(false)}>
          {t('common.cancel')}
        </Button>
        <SubmitButton variant="danger">{t('keys.revoke')}</SubmitButton>
      </ActionForm>
    </Dialog>
  );
}

export function KeyList({ keys, now }: { keys: Dashboard['keys']; now: number }) {
  const { t, formats } = useLanguage();
  if (keys.length === 0) return <p className="py-6 text-fg-muted">{t('keys.none')}</p>;
  return (
    <ul className="divide-y divide-border">
      {keys.map(({ id, name, hint, used_at }) => (
        <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5">
          <span className="min-w-0 flex-1 basis-40 font-bold break-words text-fg">{name}</span>
          <code dir="ltr" className="font-mono text-sm text-fg-muted">
            {hint}
          </code>
          <span className="text-sm text-fg-muted">
            {used_at ? t('keys.used', { when: formats.ago(used_at, now) }) : t('keys.unused')}
          </span>
          <Revoke id={id} name={name} />
        </li>
      ))}
    </ul>
  );
}
