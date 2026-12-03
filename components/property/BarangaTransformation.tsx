'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeftRight } from 'lucide-react';
import { BARANGA_PHOTOS } from '@/data/barangaSite';

export default function BarangaTransformation() {
  const [split, setSplit] = useState(50);
  const current = BARANGA_PHOTOS.roadside;

  return (
    <figure className="min-w-0">
      <div className="mb-3 flex justify-between gap-4 text-xs font-semibold text-ivory sm:text-sm">
        <span>Site as photographed</span>
        <span className="text-right">Illustrative concept</span>
      </div>
      <div className="relative isolate aspect-[4/3] bg-olive-deep sm:aspect-[2/1] lg:aspect-[2.4/1]">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1400px) 92vw, 1280px"
          draggable={false}
          className="pointer-events-none object-cover object-[center_78%]"
        />
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <Image
            src="/images/baranga/neighbourhood-concept.webp"
            alt="Illustrative view of the same road paved, with young trees and low-rise homes"
            fill
            sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1400px) 92vw, 1280px"
            draggable={false}
            className="object-cover object-[center_78%]"
          />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
          aria-label="Compare the photographed site with the illustrative concept"
          aria-valuetext={`${split}% photographed site, ${100 - split}% illustrative concept`}
          className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ivory"
          style={{ left: `${split}%` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-ivory text-[#24271D] shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ivory sm:size-12"
          style={{ left: `clamp(1.5rem, ${split}%, 100% - 1.5rem)` }}
        >
          <ArrowLeftRight className="size-5" />
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-ivory/80 sm:text-sm">
        Drag to compare, or use the arrow keys with the slider focused.
      </figcaption>
    </figure>
  );
}
