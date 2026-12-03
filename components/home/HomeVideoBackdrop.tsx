'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { HOME_VIDEO_POSTER } from '@/config/siteConfig';

const motionQuery = '(prefers-reduced-motion: no-preference)';
const crop = 'object-cover object-[58%_center] sm:object-center';

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function allowsMotion() {
  return window.matchMedia(motionQuery).matches;
}

function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playingFrame, setPlayingFrame] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const track = video?.closest('[data-home-video-section]');
    if (!video || !track) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void video.play().catch(() => {
          // The poster stays visible when autoplay is unavailable.
        });
      } else {
        video.pause();
      }
    });
    observer.observe(track);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src="/videos/landing-landscape.mp4"
      muted
      playsInline
      loop
      preload="none"
      onPlaying={() => setPlayingFrame(true)}
      onError={() => setPlayingFrame(false)}
      className={`absolute inset-0 size-full ${crop} transition-opacity duration-500 ${playingFrame ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

export default function HomeVideoBackdrop() {
  const motionAllowed = useSyncExternalStore(subscribeToMotionPreference, allowsMotion, () => false);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div data-home-video-backdrop className="sticky top-0 h-svh overflow-hidden">
        <Image
          src={HOME_VIDEO_POSTER.src}
          alt=""
          fill
          sizes="(max-aspect-ratio: 16/9) 178svh, 100vw"
          loading="eager"
          fetchPriority="high"
          className={crop}
        />
        {motionAllowed && <BackgroundVideo />}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(21,24,15,0.72)_0%,rgba(21,24,15,0.50)_50%,rgba(21,24,15,0.16)_100%)]" />
      </div>
    </div>
  );
}
