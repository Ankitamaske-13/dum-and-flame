import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SectionTransitionProps {
  variant: 'steam' | 'embers' | 'amber' | 'saffron';
  label?: string;
}

export const SectionTransition: React.FC<SectionTransitionProps> = ({ variant, label }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current || !glowRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { scale: 0.75, opacity: 0.2, y: 30 },
        {
          scale: 1.35,
          opacity: 0.85,
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  const gradientMap: Record<SectionTransitionProps['variant'], string> = {
    steam:
      'radial-gradient(ellipse at 50% 50%, rgba(245,232,208,0.16) 0%, rgba(212,166,74,0.08) 40%, transparent 72%)',
    embers:
      'radial-gradient(ellipse at 50% 50%, rgba(243,148,50,0.28) 0%, rgba(141,48,36,0.16) 42%, transparent 75%)',
    amber:
      'radial-gradient(ellipse at 50% 50%, rgba(212,166,74,0.24) 0%, rgba(243,148,50,0.08) 45%, transparent 75%)',
    saffron:
      'radial-gradient(ellipse at 50% 50%, rgba(243,148,50,0.22) 0%, rgba(212,166,74,0.1) 45%, transparent 75%)',
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-16 sm:h-20 w-full overflow-hidden bg-[#080808] flex items-center justify-center pointer-events-none"
    >
      <div
        ref={glowRef}
        className="absolute inset-x-0 -inset-y-12 blur-2xl"
        style={{ background: gradientMap[variant] }}
      />
      <div className="relative z-10 flex items-center gap-4 px-6 w-full max-w-4xl">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4A64A]/35" />
        {label && (
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4A64A] whitespace-nowrap">
            {label}
          </span>
        )}
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4A64A]/35" />
      </div>
    </div>
  );
};
