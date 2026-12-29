'use client';

import { useEffect, useRef, useState } from 'react';

const LASTS_MS = 1100;

/** A number that counts up to itself the first time it is seen. */
export function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const place = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(to);
  useEffect(() => {
    if (!place.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      watcher.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const done = Math.min(1, (now - start) / LASTS_MS);
        setShown(Math.round(to * (1 - (1 - done) ** 3)));
        if (done < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    watcher.observe(place.current);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);
  return (
    <span ref={place} dir="ltr" className="inline-block">
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  );
}
