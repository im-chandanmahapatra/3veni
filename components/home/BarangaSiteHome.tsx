import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import BarangaPhotoGallery from '@/components/property/BarangaPhotoGallery';
import BarangaTransformation from '@/components/property/BarangaTransformation';
import { BARANGA_DIRECTIONS_HREF, BARANGA_VISIT_HREF } from '@/data/barangaSite';

const headingClass = 'font-editorial text-[clamp(2.5rem,4.7vw,4.5rem)] font-medium leading-none tracking-[-0.025em] text-balance';

export default function BarangaSiteHome() {
  return (
    <>
      <section id="plots" tabIndex={-1} className="home-section" aria-labelledby="baranga-site-title">
        <div className="site-container grid gap-5 sm:gap-6 lg:gap-8">
          <header data-home-reveal className="grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-end md:gap-6">
            <h2 id="baranga-site-title" className={headingClass}>Explore the Baranga site</h2>
            <p className="max-w-[38ch] text-base leading-relaxed text-muted-earth lg:text-lg">
              Get a ground-level view of the approach road and brick-edged plots before you visit.
            </p>
          </header>

          <BarangaPhotoGallery />

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-stone-border pt-4 sm:pt-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <MapPin className="size-5 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-muted-earth sm:text-sm">Area landmark</p>
                <p className="font-editorial text-2xl font-medium leading-tight sm:text-3xl">Baranga Police Station</p>
              </div>
            </div>
            <Link href={BARANGA_DIRECTIONS_HREF} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-terracotta underline decoration-terracotta/45 underline-offset-4 transition-colors hover:text-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta sm:text-base">
              Ask for directions <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="land-transformation" tabIndex={-1} className="home-section bg-[#262d1e] text-ivory" aria-labelledby="baranga-transformation-title">
        <div className="site-container grid gap-[var(--home-block-gap)]">
          <div data-home-reveal>
            <h2 id="baranga-transformation-title" className={headingClass}>From land to neighbourhood.</h2>
            <p className="mt-3 text-base leading-relaxed text-ivory/90 sm:text-lg">
              See the photographed site alongside one possible future.
            </p>
          </div>
          <BarangaTransformation />
        </div>
      </section>

      <section id="contact" tabIndex={-1} className="home-section border-b border-stone-border" aria-labelledby="baranga-visit-title">
        <div className="site-container flex flex-col justify-between gap-[var(--home-block-gap)] sm:flex-row sm:items-center">
          <div data-home-reveal>
            <h2 id="baranga-visit-title" className={headingClass}>Plan your site visit.</h2>
            <p className="mt-3 text-base leading-relaxed sm:text-lg">Ask about plot options, documents and directions.</p>
          </div>
          <Link href={BARANGA_VISIT_HREF} className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center bg-terracotta px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta sm:px-7 sm:text-base">
            Request a site visit
          </Link>
        </div>
      </section>
    </>
  );
}
