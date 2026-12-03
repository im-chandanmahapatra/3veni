import Link from 'next/link';
import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { BARANGA_VISIT_HREF } from '@/data/barangaSite';

export default function HomeHero() {
  return (
    <section id="home" tabIndex={-1} className="home-hero" aria-labelledby="baranga-hero-title">
      <div className="home-hero-scene relative grid min-h-svh place-items-center text-ivory">
        <div className="site-container py-16 text-center sm:py-20">
          <div>
            <p data-home-hero-enter className="mb-3 text-sm font-semibold sm:text-base">{SITE_CONFIG.tagline}</p>
            <h1 data-home-hero-enter id="baranga-hero-title" className="mx-auto max-w-[18ch] font-editorial text-[clamp(2.9rem,6.2vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.028em] text-balance">
              A clearer way to buy residential land.
            </h1>
            <p data-home-hero-enter className="mx-auto mt-4 max-w-[48ch] text-sm leading-relaxed sm:text-lg">
              Explore residential plots with {SITE_CONFIG.brandName} and get guidance on site access and the documents to ask for.
            </p>
          </div>
          <div data-home-hero-enter className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={BARANGA_VISIT_HREF} className="inline-flex min-h-12 items-center justify-center bg-ivory px-5 py-3 text-sm font-semibold text-[#24271D] transition-colors hover:bg-sandstone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory sm:px-7 sm:text-base">
              Request a site visit
            </Link>
            <a href="#plots" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ivory underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory">
              See site photos <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="site-container pointer-events-none absolute bottom-4 inset-x-0">
          <p className="text-xs text-ivory text-shadow-sm">Illustrative landscape</p>
        </div>
      </div>
    </section>
  );
}
