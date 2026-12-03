'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BARANGA_PHOTOS } from '@/data/barangaSite';
import { normalizeSlideIndex } from '@/lib/introSession';

const photos = Object.values(BARANGA_PHOTOS);
const previews = [BARANGA_PHOTOS.arrival, BARANGA_PHOTOS.edges, BARANGA_PHOTOS.plots];
const controlClass = 'inline-flex size-11 shrink-0 items-center justify-center border border-stone-border text-[#24271D] transition-colors hover:border-terracotta hover:text-terracotta focus-visible:outline-2 focus-visible:outline-terracotta';

export default function BarangaPhotoGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photo = activeIndex === null ? null : photos[activeIndex];

  const stepPhoto = (delta: number) => {
    setActiveIndex((index) => normalizeSlideIndex(index ?? 0, delta, photos.length));
  };

  return (
    <>
      <div data-home-reveal className="grid grid-cols-2 gap-2 md:aspect-[3/1] md:grid-cols-3 md:grid-rows-2 lg:gap-3">
        {previews.map((preview, index) => {
          const featured = index === 0;

          return (
            <button
              key={preview.src}
              type="button"
              aria-haspopup="dialog"
              aria-label={featured ? `View all ${photos.length} photos` : `View photo: ${preview.caption}`}
              className={`group relative isolate min-w-0 cursor-pointer overflow-hidden bg-[#262d1e] text-left text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                featured ? 'col-span-2 aspect-[4/3] sm:aspect-[16/9] md:row-span-2 md:aspect-auto' : 'aspect-[4/3] md:aspect-auto'
              }`}
              onClick={() => {
                setActiveIndex(photos.indexOf(preview));
                dialogRef.current?.showModal();
              }}
            >
              <Image
                src={preview.src}
                alt={preview.alt}
                fill
                sizes={featured ? '(min-width: 1376px) 846px, (min-width: 768px) 66vw, 100vw' : '(min-width: 1376px) 420px, (min-width: 768px) 33vw, 50vw'}
                className="object-cover object-[center_74%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/85 via-black/55 to-transparent px-3 pt-10 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
                <span className="text-xs font-semibold sm:text-sm">{featured ? 'Approach road' : preview.caption}</span>
                {featured ? (
                  <span className="inline-flex shrink-0 items-center gap-2 bg-ivory px-3 py-2 text-xs font-semibold text-charcoal transition-colors group-hover:bg-sandstone sm:text-sm">
                    View all {photos.length} photos <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                ) : (
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="baranga-gallery-title"
        className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-4xl overflow-y-auto border border-stone-border bg-ivory p-4 text-[#24271D] backdrop:bg-[#171a12]/80 sm:p-6"
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="baranga-gallery-title" className="font-editorial text-3xl leading-none sm:text-4xl">
            Baranga site photos
          </h2>
          <form method="dialog">
            <button className={controlClass} aria-label="Close site photos">
              <X className="size-5" aria-hidden="true" />
            </button>
          </form>
        </div>

        {photo && activeIndex !== null && (
          <figure>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1280}
              height={960}
              sizes="(min-width: 896px) 864px, calc(100vw - 4rem)"
              loading="eager"
              className="mx-auto max-h-[65dvh] w-full bg-sandstone object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-3">
              <div className="text-xs leading-snug sm:text-sm" aria-live="polite">
                <span className="block font-semibold">{photo.caption}</span>
                <span className="text-muted-earth">{activeIndex + 1} of {photos.length}</span>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" aria-label="Previous site photo" className={controlClass} onClick={() => stepPhoto(-1)}>
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next site photo" className={controlClass} onClick={() => stepPhoto(1)}>
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
