import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CountUp({
  value,
  duration = 700,
  formatter = (v: number) => Math.round(v).toString(),
}: {
  value: number;
  duration?: number;
  formatter?: (val: number) => string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const startVal = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + (value - startVal) * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, prefersReduced]);

  return <span className="tabular-nums">{formatter(display)}</span>;
}
