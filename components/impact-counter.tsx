"use client";

import { useEffect, useRef, useState } from "react";

export function ImpactCounter({ value, suffix = "%" }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = Number(value);
    if (!Number.isFinite(target) || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let startedAt = 0;
    let started = false;
    const animate = (time: number) => {
      if (!startedAt) startedAt = time;
      const progress = Math.min(1, (time - startedAt) / 850);
      setDisplayValue(String(Math.round(target * progress)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      setDisplayValue("0");
      frame = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.6 });

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <strong aria-label={`${value}${suffix}`}>
      <span aria-hidden="true" className="metric-number" ref={ref}>{displayValue}</span>
      {suffix && <span aria-hidden="true" className="metric-suffix">{suffix}</span>}
    </strong>
  );
}
