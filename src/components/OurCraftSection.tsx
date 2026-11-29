import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRAFT_STAGES } from '../config/craft.config';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const OurCraftSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const totalScroll = track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 0.75,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="our-craft"
      ref={sectionRef}
      className="relative bg-[#151310] overflow-hidden border-t border-[#D4A64A]/15"
    >
      {/* Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-10">
        <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
          02 / OUR CRAFT
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-5xl lg:text-6xl leading-tight text-[#F5E8D0]">
          Extraordinary food begins{' '}
          <span className="font-italicSerif italic font-normal text-[#D4A64A]">
            long before the first bite.
          </span>
        </h2>

        {/* Progress Bar */}
        <div className="mt-8 hidden lg:flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-[#F5E8D0]/15 overflow-hidden">
            <div
              className="h-full bg-[#D4A64A] transition-all duration-150"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#C2BAAC] tabular-nums">
            {Math.min(5, Math.floor(progress * 5) + 1)} / 05
          </span>
        </div>
      </div>

      {/* Desktop Horizontal Track / Mobile Vertical Stack */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-8 lg:gap-12 px-5 sm:px-8 lg:px-16 pb-20 lg:w-max"
      >
        {CRAFT_STAGES.map((stage) => (
          <article
            key={stage.id}
            className="w-full lg:w-[70vw] xl:w-[58vw] shrink-0 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border border-[#D4A64A]/20 bg-[#080808]/75 p-5 sm:p-8"
          >
            <div className="md:col-span-7 aspect-[16/10] overflow-hidden">
              <img
                src={stage.image}
                alt={`${stage.title} — ${stage.subtitle}`}
                loading="lazy"
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="md:col-span-5 space-y-4">
              <span className="font-display text-5xl sm:text-6xl text-[#D4A64A]/40 block">
                {stage.number}
              </span>
              <p className="text-xs uppercase tracking-[0.22em] text-[#F39432]">
                {stage.subtitle}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#F5E8D0]">
                {stage.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#C2BAAC]">
                {stage.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
