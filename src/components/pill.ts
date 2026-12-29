import { cva } from 'class-variance-authority';

/** The site's round buttons, for a button or a link. */
export const pill = cva(
  'inline-flex h-12.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold whitespace-nowrap focus-ring transition-colors aria-busy:pointer-events-none aria-busy:opacity-70 max-md:h-12',
  {
    variants: {
      look: {
        solid: 'bg-accent text-accent-fg shadow-float hover:bg-accent-soft',
        line: 'border-2 border-fg bg-transparent text-fg hover:bg-fg hover:text-fg-inverse',
        light: 'border border-night-fg text-night-fg hover:bg-night-fg hover:text-night',
      },
    },
    defaultVariants: { look: 'solid' },
  },
);
