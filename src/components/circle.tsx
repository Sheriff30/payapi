import { cn } from '@/lib/cn';

/** One of the big pale discs behind the pages. It drifts a little as the page scrolls. */
export const Circle = ({ className }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={cn('disc pointer-events-none absolute size-195 rounded-full bg-disc', className)}
  />
);

/** Where the disc is on every page but the first. */
export const CornerCircle = () => (
  <Circle className="start-18.5 -top-161 md:start-126 md:-top-116 lg:start-[calc(50%+5rem)] lg:-top-132" />
);
