"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Teks yang angkanya menghitung naik dari 0 saat pertama terlihat. */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const calm = useReducedMotion();

  useEffect(() => {
    if (!inView || calm || !ref.current) return;
    const numbers = [...ref.current.querySelectorAll<HTMLElement>("[data-count] > span")];
    const ends = numbers.map((number) => Number(number.parentElement?.dataset.count));
    const controls = animate(0, 1, {
      duration: 1.6,
      ease: (progress) => 1 - (1 - progress) ** 3,
      onUpdate: (progress) =>
        numbers.forEach((number, index) => {
          number.textContent = String(Math.round(ends[index] * progress));
        }),
    });
    return () => controls.stop();
  }, [inView, calm]);

  return (
    <span ref={ref}>
      {text.split(/(\d+)/).map((part, index) =>
        // Hasil split bergantian: teks, angka, teks, ...
        index % 2 ? (
          <span key={index} className="count" data-count={part}>
            <span>{part}</span>
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
