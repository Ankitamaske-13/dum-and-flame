import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface DiningExperienceSectionProps {
  onExploreClick: () => void;
}

export const DiningExperienceSection: React.FC<DiningExperienceSectionProps> = ({
  onExploreClick,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: 0.2 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [reducedMotion]);

  const moments = [
    'Carved Brass Entrance',
    'Warm Pendant Dining Hall',
    'Intimate Tables for Two',
    'Family Feast Settings',
    'Table-Side Handi Unsealing',
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="relative min-h-[92svh] w-full overflow-hidden bg-[#080808] flex items-center py-28 px-5 sm:px-8"
    >
      {reducedMotion ? (
        <img
          src="/assets/images/restaurant-interior.jpg"
          alt="Warm dark-wood and brass dining room concept visual"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
      ) : (
        <video
          ref={videoRef}
          src="/assets/videos/dining-interior.mp4"
          poster="/assets/images/restaurant-interior.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Walkthrough of warm dark-wood and brass dining room concept visual"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/60 to-[#080808]/85" />

      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
            06 / DINING EXPERIENCE
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-tight text-[#F5E8D0]">
            Come for the food.
            <br />
            <span className="font-italicSerif italic font-normal text-[#D4A64A]">
              Stay for the feeling.
            </span>
          </h2>
          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#C2BAAC]">
            Rich dark timber, hand-pierced brass jaali screens, warm pendant light, and the gentle crackle of the kitchen — designed for unhurried evenings.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreClick}
              className="bg-[#D4A64A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808] hover:bg-[#F39432] transition-colors"
            >
              Experience DUM &amp; FLAME
            </button>
            <span className="text-[11px] text-[#C2BAAC]">
              * Interior shown is a concept visual; replace with venue photography before launch.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#D4A64A]/25 bg-[#080808]/80 backdrop-blur-sm p-6 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4A64A] block">
            Evening Moments
          </span>
          <ul className="divide-y divide-[#D4A64A]/15">
            {moments.map((m, i) => (
              <li key={m} className="py-2.5 flex items-center justify-between text-sm text-[#F5E8D0]">
                <span>{m}</span>
                <span className="text-xs text-[#D4A64A]/70">0{i + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
