'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INFRASTRUCTURE_PHASES } from '@/lib/landValueProjection';
import SocietyTransformationCanvas from '@/components/property/SocietyTransformationCanvas';
import { QuadrantWatermarkCorner, SphereCrestDivider } from '@/components/ui/BrandMotifs';
import { EditorialHeadingReveal, EditorialReveal } from '@/components/ui/ScrollReveal';

export default function LandTransformationSection() {
  const router = useRouter();
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);

  const activePhase =
    INFRASTRUCTURE_PHASES[activePhaseIndex] ?? INFRASTRUCTURE_PHASES[0]!;

  const handleEnquire = () => {
    const summaryLabel = 'Land Infrastructure & Growth Walkthrough';
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      window.history.replaceState(null, '', `/?interest=${encodeURIComponent(summaryLabel)}#contact`);
      window.dispatchEvent(new CustomEvent('3veni:select-interest', { detail: summaryLabel }));
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(`/contact?interest=${encodeURIComponent(summaryLabel)}`);
    }
  };

  return (
    <section
      id="land-transformation"
      aria-label="Land to Infrastructure Society Transformation Flow"
      className="relative bg-[#EDE5D6] text-[#24221E] py-24 lg:py-32 border-b border-[#D8CEBC]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SphereCrestDivider
          tone="light"
          folioLabel="CHAPTER 06 · INFRASTRUCTURE EVOLUTION"
          className="mb-12"
        />

        {/* Editorial Header */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#C8BCA9]">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#98400F] mb-3">
              06. Transformation Flow
            </p>
            <EditorialHeadingReveal
              as="h2"
              segments={[
                { text: 'See how normal land evolves into a' },
                { text: 'better infrastructure society.', italic: true, className: 'text-[#98400F]' },
              ]}
              className="font-editorial text-[clamp(2.2rem,3.9vw,3.55rem)] leading-[1.04] font-normal tracking-[-0.015em] text-balance"
            />
          </div>

          <p className="max-w-md text-sm text-[#493023] leading-relaxed">
            Follow the natural progression from open contoured earth to stone-curbed avenues,
            landscaped community greens, and contemporary courtyard homes.
          </p>
        </EditorialReveal>

        {/* 4-Step Transformation Flow */}
        <div
          role="tablist"
          aria-label="Society transformation flow stages"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-10"
        >
          {INFRASTRUCTURE_PHASES.map((phase, idx) => {
            const isActive = activePhaseIndex === idx;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePhaseIndex(idx)}
                className={`relative text-left p-4 sm:p-5 border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98400F] ${
                  isActive
                    ? 'bg-[#F6F1E7] border-[#98400F] text-[#24221E] shadow-sm'
                    : 'bg-[#F6F1E7]/55 border-[#D8CEBC] text-[#493023] hover:bg-[#F6F1E7] hover:border-[#C8BCA9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="transformation-phase-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#98400F]"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#98400F] font-medium">
                    STAGE 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-[#41490D] font-medium tabular-nums">
                    {phase.readinessPercent}% Ready
                  </span>
                </div>
                <p className="mt-2 font-editorial text-xl font-medium text-[#24221E]">
                  {phase.shortTitle}
                </p>
                <p className="mt-1 text-xs text-[#5E554B] leading-relaxed line-clamp-2">
                  {phase.valueDriver}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Split: Smooth 3D Evolution & Active Stage Details */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <SocietyTransformationCanvas
              activePhaseIndex={activePhaseIndex}
              onPhaseSync={setActivePhaseIndex}
            />
          </div>

          <div className="lg:col-span-4 relative bg-[#F6F1E7] text-[#24221E] border border-[#D8CEBC] p-6 sm:p-7 overflow-hidden">
            <QuadrantWatermarkCorner
              tone="terracotta"
              className="absolute top-2 right-2"
            />

            <div className="relative z-10">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#98400F]">
                Stage 0{activePhase.phaseIndex + 1} · Infrastructure Detail
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-[26px] font-normal text-[#24221E] leading-snug">
                {activePhase.title}
              </h3>
              <p className="mt-3 text-sm text-[#493023] leading-relaxed">
                {activePhase.summary}
              </p>

              <div className="mt-5 space-y-2.5">
                {activePhase.infrastructureLayers.map((layer) => {
                  const cardStyle =
                    layer.status === 'commissioned'
                      ? 'bg-[#EDE5D6]/65 border-[#C8BCA9] text-[#24221E]'
                      : layer.status === 'progressing'
                        ? 'bg-[#F6F1E7] border-[#98400F]/45 text-[#24221E]'
                        : 'bg-[#EDE5D6]/30 border-[#D8CEBC] text-[#5E554B]';

                  const pillStyle =
                    layer.status === 'commissioned'
                      ? 'bg-[#41490D] text-[#F6F1E7]'
                      : layer.status === 'progressing'
                        ? 'bg-[#98400F] text-[#F6F1E7]'
                        : 'bg-[#D8CEBC] text-[#493023]';

                  const pillLabel =
                    layer.status === 'commissioned'
                      ? 'Active'
                      : layer.status === 'progressing'
                        ? 'In Progress'
                        : 'Upcoming';

                  return (
                    <div key={layer.label} className={`p-3 border ${cardStyle} transition-colors`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wide">{layer.label}</span>
                        <span
                          className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider shrink-0 ${pillStyle}`}
                        >
                          {pillLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5E554B] leading-snug">{layer.detail}</p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleEnquire}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#98400F] text-[#F6F1E7] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#7A310A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98400F]"
              >
                <span>Schedule Site Walkthrough</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
