'use client';

import { useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useCookieConsent } from '@/context/CookieConsentContext';

const motionQuery = '(prefers-reduced-motion: no-preference)';

function scrollToHero(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const hero = document.getElementById('home');
  if (!hero) return;

  event.preventDefault();
  if (window.location.hash !== '#home') window.history.pushState(null, '', '#home');
  hero.focus({ preventScroll: true });
  hero.scrollIntoView({ block: 'start', behavior: window.matchMedia(motionQuery).matches ? 'smooth' : 'instant' });
}

export default function LandingOpening() {
  const { bannerVisible } = useCookieConsent();
  const sectionRef = useRef<HTMLElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollLinkRef = useRef<HTMLAnchorElement>(null);
  const scrollLabelRef = useRef<HTMLSpanElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const identity = identityRef.current;
    const hero = section?.closest('[data-home-video-section]')?.querySelector<HTMLElement>('#home');
    const heroContent = hero?.querySelectorAll<HTMLElement>('[data-home-hero-enter]');
    if (!section || !identity) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(motionQuery, () => {
      if (!window.location.hash && section.getBoundingClientRect().top >= -2) {
        gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
          .fromTo(
            emblemRef.current,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 }
          )
          .fromTo(
            wordmarkRef.current,
            { yPercent: 105 },
            { yPercent: 0, duration: 0.85 },
            0.12
          )
          .fromTo(
            taglineRef.current,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 },
            0.32
          )
          .fromTo(
            scrollLabelRef.current,
            { opacity: 0.65 },
            { opacity: 1, duration: 0.5 },
            0.38
          )
          .fromTo(
            scrollLineRef.current,
            { scaleY: 0.2 },
            { scaleY: 1, duration: 0.65 },
            0.42
          );
      }

      if (hero && heroContent?.length) {
        gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: section, start: 'top top', endTrigger: hero, end: 'top top', scrub: 0.35 },
        })
          .to(identity, { yPercent: -22, opacity: 0, duration: 0.6, ease: 'power1.in' }, 0)
          .to(scrollLinkRef.current, { y: -16, duration: 0.52 }, 0)
          .fromTo(heroContent, { y: 32, opacity: 0.2 }, {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.06,
          }, 0.4);
      }
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-home-opening
      aria-label={`Welcome to ${SITE_CONFIG.brandName}`}
      className={`relative grid min-h-svh grid-rows-[1fr_auto_1fr] justify-items-center gap-y-4 px-5 pt-6 sm:px-10 ${
        bannerVisible ? 'pb-32 xl:pb-8' : 'pb-6 sm:pb-8'
      }`}
    >
      <div ref={identityRef} className="row-start-2 flex min-w-0 flex-col items-center text-center">
        <div ref={emblemRef} className="mb-4 rounded-full bg-ivory p-0.5 sm:mb-6">
          <Image
            src={SITE_CONFIG.emblemPath}
            alt=""
            width={112}
            height={112}
            sizes="(max-width: 639px) 72px, 112px"
            className="size-[clamp(3.5rem,10svh,7rem)] rounded-full sm:size-[clamp(4.5rem,13svh,7rem)]"
          />
        </div>
        <p className="-mb-[0.1em] overflow-clip px-[0.12em] pb-[0.1em] font-editorial whitespace-nowrap text-[clamp(1.85rem,6.4vw,6.25rem)] leading-none font-medium tracking-[0.025em] lining-nums text-shadow-sm">
          <span ref={wordmarkRef} className="block">{SITE_CONFIG.brandName}</span>
        </p>
        <p ref={taglineRef} className="mt-3 text-[clamp(1rem,1.75vw,1.5rem)] leading-snug text-shadow-sm">
          {SITE_CONFIG.tagline}
        </p>
      </div>

      <a
        ref={scrollLinkRef}
        href="#home"
        onClick={scrollToHero}
        aria-label="Scroll to homepage"
        className="group row-start-3 flex min-w-16 flex-col items-center gap-3 self-end px-3 py-2 font-mono text-xs tracking-[0.3em] text-ivory uppercase text-shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
      >
        <span ref={scrollLabelRef} className="pl-[0.3em]">Scroll</span>
        <span
          ref={scrollLineRef}
          aria-hidden="true"
          className="home-scroll-line relative h-10 w-px origin-top overflow-hidden bg-ivory/50 group-hover:bg-ivory/70 group-focus-visible:bg-ivory/70 motion-safe:transition-[scale,background-color] motion-safe:duration-300 motion-safe:group-hover:scale-y-110 motion-safe:group-focus-visible:scale-y-110"
        />
      </a>
    </section>
  );
}
