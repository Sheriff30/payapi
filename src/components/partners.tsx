import { cn } from '@/lib/cn';

import { Mark } from './mark';

const PARTNERS = [
  ['tesla', 'Tesla', 131, 17],
  ['microsoft', 'Microsoft', 147, 32],
  ['hewlett-packard', 'Hewlett-Packard', 142, 29],
  ['oracle', 'Oracle', 133, 18],
  ['google', 'Google', 98, 35],
  ['nvidia', 'Nvidia', 139, 26],
] as const;

export const Partners = ({ className }: { className?: string }) => (
  <ul
    className={cn(
      'grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 md:grid-cols-[auto_auto_auto] md:justify-between md:gap-y-10',
      className,
    )}
  >
    {PARTNERS.map(([file, name, width, height]) => (
      <li key={file} className="max-md:scale-80">
        <Mark src={`/images/${file}.svg`} label={name} width={width} height={height} />
      </li>
    ))}
  </ul>
);
