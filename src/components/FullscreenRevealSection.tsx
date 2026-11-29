import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const FullscreenRevealSection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.18, y: -45 },
          {
            scale: 1,
            y: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={ref}
      className="relative h-[85svh] min-h-[540px] w-full overflow-hidden bg-[#080808] flex items-center justify-center border-t border-[#D4A64A]/15"
    >
      <img
        ref={imgRef}
        src="/assets/images/biryani-open.jpg"
        alt="Deconstructed Chicken Dum Biryani settling into brass handi"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/45 to-[#080808]" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-xs uppercase tracking-[0.3em] text-[#D4A64A] mb-4">
          THE REVEAL
        </p>
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-tight text-[#F5E8D0]">
          Made with patience.
          <br />
          <span className="font-italicSerif italic font-normal text-[#D4A64A]">
            Served with pride.
          </span>
        </h2>
      </div>
    </section>
  );
};
