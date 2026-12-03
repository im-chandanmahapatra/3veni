'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { BARANGA_VISIT_HREF } from '@/data/barangaSite';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'guide', label: 'Buyer Guide', href: '/guides/land-buying-checklist' },
  { id: 'future-homes', label: 'Future Homes', href: '/future-homes' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

const HOME_NAV_ITEMS = [
  { label: 'The site', href: '#plots' },
  { label: 'Transformation', href: '#land-transformation' },
  { label: 'Buyer guide', href: '/guides/land-buying-checklist' },
];

export default function Navbar() {
  const pathname = usePathname() || '/';
  const prefersReducedMotion = useReducedMotion();
  const headerRowRef = useRef<HTMLDivElement>(null);
  const [homeStage, setHomeStage] = useState<'opening' | 'hero' | 'content'>('opening');
  const [openedPathname, setOpenedPathname] = useState<string | null>(null);

  const isHomeRoute = pathname === '/';
  const navHidden = isHomeRoute && homeStage === 'opening';
  const mobileOpen = !navHidden && openedPathname === pathname;
  const overVideo = isHomeRoute && homeStage === 'hero' && !mobileOpen;
  const navItems = isHomeRoute ? HOME_NAV_ITEMS : NAV_ITEMS;
  const enquiryHref = isHomeRoute ? BARANGA_VISIT_HREF : '/contact';
  const focusOutline = overVideo ? 'focus-visible:outline-ivory' : 'focus-visible:outline-terracotta';

  useEffect(() => {
    if (!isHomeRoute) return;

    const opening = document.querySelector('[data-home-opening]');
    const videoSection = document.querySelector('[data-home-video-section]');
    const headerRow = headerRowRef.current;
    if (!opening || !videoSection || !headerRow) return;

    let sectionObserver: IntersectionObserver | undefined;
    const observeSections = () => {
      sectionObserver?.disconnect();
      const headerHeight = headerRow.getBoundingClientRect().height + 1;
      const updateNavigation = () => {
        if (opening.getBoundingClientRect().bottom > headerHeight) {
          setHomeStage('opening');
          setOpenedPathname(null);
        } else {
          setHomeStage(videoSection.getBoundingClientRect().bottom > headerHeight ? 'hero' : 'content');
        }
      };

      updateNavigation();
      sectionObserver = new IntersectionObserver(updateNavigation, { rootMargin: `-${headerHeight}px 0px 0px` });
      sectionObserver.observe(opening);
      sectionObserver.observe(videoSection);
    };

    observeSections();
    const headerResizeObserver = new ResizeObserver(observeSections);
    headerResizeObserver.observe(headerRow);

    return () => {
      sectionObserver?.disconnect();
      headerResizeObserver.disconnect();
    };
  }, [isHomeRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenedPathname(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const checkItemActive = (itemHref: string): boolean => {
    if (itemHref === '/') return pathname === '/';
    return pathname === itemHref || pathname.startsWith(`${itemHref}/`);
  };

  return (
    <header
      inert={navHidden}
      data-video-nav={overVideo ? '' : undefined}
      className={`fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,color,opacity,translate] duration-240 ease-out motion-reduce:transition-none ${
        overVideo ? 'border-ivory/25 bg-[#171A10]/65 text-ivory' : 'border-stone-border bg-ivory/95 text-charcoal'
      } ${
        navHidden ? 'pointer-events-none -translate-y-2 opacity-0' : ''
      }`}
    >
      <div ref={headerRowRef} className={`site-container flex items-center justify-between gap-4 lg:gap-8 ${
        isHomeRoute ? 'h-[calc(var(--home-header-height)_-_1px)]' : 'h-20'
      }`}>
        <Link
          href={isHomeRoute ? '#home' : '/'}
          className={`group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 ${focusOutline}`}
          aria-label="3VENI SPHERE Home"
        >
          <span className="w-10 h-10 rounded-full overflow-hidden bg-white border border-[#C49A50]/65 p-0.5 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={SITE_CONFIG.emblemPath}
              alt="3VENI SPHERE circular emblem"
              width={40}
              height={40}
              className="w-full h-full object-contain rounded-full"
            />
          </span>
          <span className={isHomeRoute ? 'font-editorial text-xl font-semibold leading-none sm:text-2xl' : 'font-semibold tracking-[0.16em] text-sm uppercase whitespace-nowrap'}>
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = checkItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative shrink-0 py-1.5 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${focusOutline} ${
                  overVideo ? '' : isActive ? 'text-terracotta' : 'text-earth hover:text-terracotta'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-terracotta"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none ${overVideo ? 'bg-ivory/70' : 'bg-terracotta/65'}`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={enquiryHref}
            className={`group hidden shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-5 py-2.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:inline-flex ${focusOutline} ${
              isHomeRoute
                ? overVideo
                  ? 'border border-ivory/65 text-sm text-ivory hover:bg-ivory hover:text-charcoal'
                  : 'border border-terracotta text-sm text-terracotta hover:bg-terracotta hover:text-ivory'
                : 'bg-terracotta text-xs tracking-[0.1em] text-ivory uppercase hover:bg-terracotta-dark'
            }`}
          >
            <span>{isHomeRoute ? 'Request a visit' : 'Enquire'}</span>
            {!isHomeRoute && <ArrowUpRight className="size-3.5" aria-hidden="true" />}
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenedPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex size-11 items-center justify-center transition-colors focus-visible:outline-2 lg:hidden ${focusOutline} ${overVideo ? 'hover:bg-ivory/15' : 'hover:bg-sandstone'}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="site-container bg-ivory py-4 text-charcoal lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = checkItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenedPathname(null)}
                    className={`py-3 text-base font-medium border-b border-[#EDE5D6] transition-colors flex items-center justify-between ${
                      isActive ? 'text-[#98400F]' : 'text-[#24221E] hover:text-[#98400F]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C49A50]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
              <Link
                href={enquiryHref}
                onClick={() => setOpenedPathname(null)}
                className="mt-4 inline-flex items-center justify-center px-5 py-3.5 bg-[#98400F] text-[#F6F1E7] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#7A310A] transition-colors"
              >
                {isHomeRoute ? 'Request a site visit' : 'Enquire Now'}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
