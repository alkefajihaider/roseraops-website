'use client';

import { useEffect, useRef } from 'react';

/** Shows a rose that rises and opens as the visitor scrolls down the page. */
export default function Bloom({ markup }: { markup: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const progress = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 1;
      ref.current?.style.setProperty('--p', progress.toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', queue, { passive: true });
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      resize.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="bloom pointer-events-none fixed bottom-24 right-0 -z-10 h-[78svh] lg:bottom-0 lg:h-[96vh]"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
