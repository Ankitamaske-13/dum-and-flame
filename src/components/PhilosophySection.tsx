import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const PhilosophySection: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('.phil-word', {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 65%',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  const gallery = [
    { src: '/assets/images/spices-table.jpg', label: 'Whole Spices' },
    { src: '/assets/images/garlic-naan.jpg', label: 'Handmade Breads' },
    { src: '/assets/images/sealed-handi.jpg', label: 'Brass Vessels' },
    { src: '/assets/images/dal-makhani.jpg', label: 'Slow Reduction' },
  ];

  return (
    <section
      ref={ref}
      className="relative bg-[#151310] py-28 px-5 sm:px-8 overflow-hidden border-t border-[#D4A64A]/15"
    >
      {/* Background Melted Ghee Visual */}
      <img
        src="/assets/images/ghee-pour.jpg"
        alt="Melted golden desi ghee pouring into hammered copper vessel"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#151310]/70 to-[#080808]" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A] mb-6">
            05 / PHILOSOPHY
          </p>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-[#F5E8D0]">
            <span className="phil-word block">Butter.</span>
            <span className="phil-word block text-[#D4A64A] font-italicSerif italic font-normal">
              Ghee.
            </span>
            <span className="phil-word block">Patience.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <p className="lg:col-span-5 text-base sm:text-lg leading-relaxed text-[#F5E8D0]/85">
            We believe great food cannot be rushed. It is built slowly, layer by layer, with carefully selected ingredients, traditional techniques and a deep respect for flavour.
          </p>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {gallery.map((item) => (
              <figure key={item.label} className="space-y-2">
                <div className="aspect-square overflow-hidden border border-[#D4A64A]/20">
                  <img
                    src={item.src}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="text-[11px] uppercase tracking-[0.18em] text-[#C2BAAC]">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
