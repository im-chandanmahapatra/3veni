'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HomeScrollMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const item of scope.querySelectorAll<HTMLElement>('[data-home-reveal]')) {
        gsap.fromTo(item, { y: 14, opacity: 0.8 }, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 88%', once: true },
        });
      }
    });

    return () => media.revert();
  }, []);

  return <div ref={scopeRef} className="bg-ivory text-[#24271D]">{children}</div>;
}
