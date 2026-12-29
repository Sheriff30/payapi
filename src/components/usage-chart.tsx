import type { Formats } from '@/lib/formats';
import type { Translate } from '@/lib/words';

type Props = { days: { day: string; ok: number; refused: number }[]; t: Translate; formats: Formats };

/** Two weeks of requests, a bar for each day. */
export function UsageChart({ days, t, formats }: Props) {
  const most = Math.max(5, ...days.map(({ ok, refused }) => ok + refused));
  return (
    <ol className="flex h-44 items-stretch gap-1.5" aria-label={t('usage.chart')}>
      {days.map(({ day, ok, refused }, index) => {
        const about = t('usage.day', { day: formats.date(day, 'day'), ok, refused });
        return (
          <li key={day} title={about} className="group flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="sr-only">{about}</span>
            <span
              aria-hidden="true"
              className="flex grow flex-col justify-end gap-0.5 rounded-sm bg-surface-sunken group-hover:bg-hover"
            >
              {refused > 0 && (
                <span className="min-h-1 rounded-t-sm bg-accent" style={{ height: `${(refused / most) * 100}%` }} />
              )}
              {ok > 0 && <span className="min-h-1 rounded-t-sm bg-fg" style={{ height: `${(ok / most) * 100}%` }} />}
            </span>
            <span
              aria-hidden="true"
              className={`truncate text-center text-xs text-fg-muted ${index % 3 === 1 ? '' : 'max-sm:invisible'}`}
            >
              {Number(day.slice(8))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
