'use client';

import { useEffect, useRef } from 'react';
import {
  INFRASTRUCTURE_PHASES,
  type InfrastructurePhase,
} from '@/lib/landValueProjection';

interface SocietyTransformationCanvasProps {
  activePhaseIndex: number;
  onPhaseSync?: (phaseIndex: number) => void;
}

const PHASE_TO_VIDEO_SECONDS: Record<number, number> = {
  0: 0.2,
  1: 2.5,
  2: 5.0,
  3: 8.6,
};

function getPhaseIndexForVideoTime(seconds: number): number {
  if (seconds < 1.7) return 0;
  if (seconds < 4.2) return 1;
  if (seconds < 7.3) return 2;
  return 3;
}

export default function SocietyTransformationCanvas({
  activePhaseIndex,
  onPhaseSync,
}: SocietyTransformationCanvasProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSyncedPhaseRef = useRef<number>(activePhaseIndex);

  const activePhase: InfrastructurePhase =
    INFRASTRUCTURE_PHASES[activePhaseIndex] ?? INFRASTRUCTURE_PHASES[0]!;

  // When the user clicks a stage card directly, jump the continuous video to that stage
  useEffect(() => {
    if (activePhaseIndex === lastSyncedPhaseRef.current) return;
    lastSyncedPhaseRef.current = activePhaseIndex;
    const video = videoRef.current;
    if (!video) return;
    const targetTime = PHASE_TO_VIDEO_SECONDS[activePhaseIndex] ?? 0.2;
    if (video.readyState >= 1) {
      video.currentTime = targetTime;
    }
  }, [activePhaseIndex]);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (!onPhaseSync) return;
    const mappedPhase = getPhaseIndexForVideoTime(e.currentTarget.currentTime);
    if (mappedPhase !== lastSyncedPhaseRef.current) {
      lastSyncedPhaseRef.current = mappedPhase;
      onPhaseSync(mappedPhase);
    }
  };

  return (
    <div className="bg-[#F6F1E7] text-[#24221E] border border-[#D8CEBC] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#D8CEBC] bg-[#F6F1E7]">
        <span className="inline-flex items-center px-2.5 py-1 bg-[#98400F] text-[#F6F1E7] font-mono text-[10px] tracking-[0.15em] uppercase">
          STAGE 0{activePhase.phaseIndex + 1} · {activePhase.shortTitle}
        </span>
        <span className="font-mono text-[11px] text-[#493023] tracking-[0.08em] uppercase tabular-nums">
          INFRASTRUCTURE READINESS {activePhase.readinessPercent}%
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full bg-[#1C1A16] overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/land-evolution.mp4"
          poster={activePhase.image}
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          aria-label="3D transformation flow showing normal land evolving into an infrastructure residential society"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-1 w-full bg-[#EDE5D6]" aria-hidden="true">
        <div
          className="h-full bg-[#41490D] transition-all duration-300 ease-out"
          style={{ width: `${activePhase.readinessPercent}%` }}
        />
      </div>
    </div>
  );
}
