import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_DISHES, SignatureDish } from '../config/dishes.config';
import { DietaryBadge, SpiceIndicator } from './CustomEffects';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DISH_VIDEO_MAP: Record<string, string> = {
  'chicken-dum-biryani': '/assets/videos/hero-handi.mp4',
  'butter-chicken': '/assets/videos/butter-chicken.mp4',
  'tandoori-chicken': '/assets/videos/tandoor-fire.mp4',
};

interface SignatureDishesSectionProps {
  onSelectDish: (dish: SignatureDish) => void;
}

const InViewVideo: React.FC<{
  src: string;
  poster: string;
  alt: string;
  reducedMotion: boolean;
}> = ({ src, poster, alt, reducedMotion }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [reducedMotion]);

  if (reducedMotion) {
    return <img src={poster} alt={alt} className="scene-food-img h-full w-full object-cover" />;
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      className="scene-food-img h-full w-full object-cover"
    />
  );
};

export const SignatureDishesSection: React.FC<SignatureDishesSectionProps> = ({
  onSelectDish,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const [inSection, setInSection] = useState(false);

  // The side dots are fixed to the viewport, so show them only while this section
  // crosses the middle of the screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setInSection(entry.isIntersecting), {
      rootMargin: '-50% 0px -50% 0px',
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.signature-scene');
      panels.forEach((panel, idx) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        const media = panel.querySelector('.scene-media-frame');
        const typo = panel.querySelector('.scene-oversized-typo');
        if (media) {
          gsap.fromTo(
            media,
            { scale: 0.9, y: 36, clipPath: 'inset(6% 4% 6% 4%)' },
            {
              scale: 1.03,
              y: -16,
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'center center',
                scrub: 0.8,
              },
            }
          );
        }
        if (typo) {
          gsap.fromTo(
            typo,
            { x: 50, opacity: 0.12 },
            {
              x: -30,
              opacity: 0.92,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'center center',
                scrub: 0.7,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToScene = (idx: number) => {
    const el = document.getElementById(`dish-scene-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="signature-dishes"
      ref={containerRef}
      className="relative bg-[#080808]"
    >
      {/* Floating Right Vertical Dish Navigator (Desktop) */}
      <div
        className={`hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 transition-all duration-300 ${
          inSection ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {SIGNATURE_DISHES.map((dish, idx) => {
          const active = activeIndex === idx;
          return (
            <button
              key={dish.id}
              type="button"
              onClick={() => scrollToScene(idx)}
              aria-label={`Jump to ${dish.dishName}`}
              className="group flex items-center gap-3 focus:outline-none"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-opacity ${
                  active
                    ? 'opacity-100 text-[#D4A64A]'
                    : 'opacity-0 group-hover:opacity-80 text-[#C2BAAC]'
                }`}
              >
                {dish.number} · {dish.typography}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-3 w-3 bg-[#D4A64A] ring-4 ring-[#D4A64A]/20'
                    : 'h-1.5 w-1.5 bg-[#F5E8D0]/30 group-hover:bg-[#F5E8D0]/70'
                }`}
              />
            </button>
          );
        })}
      </div>

      {SIGNATURE_DISHES.map((dish, idx) => {
        const videoSrc = DISH_VIDEO_MAP[dish.id];
        return (
          <article
            key={dish.id}
            id={`dish-scene-${idx}`}
            className="signature-scene relative lg:min-h-[100svh] w-full overflow-hidden border-t border-[#D4A64A]/10 flex flex-col justify-between px-5 sm:px-8 lg:px-16 pt-20 pb-6 lg:py-24"
          >
            {/* Scene Ingredient-Inspired Spotlight */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(circle at 60% 48%, ${dish.accentColor}24 0%, rgba(8,8,8,0.92) 62%, #080808 100%)`,
              }}
            />

            <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-10 my-auto">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl text-[#D4A64A]">{dish.number}</span>
                  <span className="h-[1px] w-10 bg-[#D4A64A]/40" />
                  <span className="text-xs uppercase tracking-[0.24em] text-[#C2BAAC]">
                    {dish.category}
                  </span>
                </div>

                <div>
                  <p className="font-italicSerif italic text-xl sm:text-2xl text-[#D4A64A]">
                    {dish.title}
                  </p>
                  <h3 className="mt-1 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F5E8D0]">
                    {dish.dishName}
                  </h3>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#C2BAAC]">
                  {dish.description}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <DietaryBadge type={dish.dietary} />
                  <SpiceIndicator level={dish.spiceLevel} />
                </div>

                <div className="flex items-center justify-between border-t border-[#D4A64A]/20 pt-5">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C2BAAC]">
                      Serving Price
                    </span>
                    <span className="font-display text-3xl text-[#F5E8D0]">₹{dish.price}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="inline-flex items-center gap-2.5 border border-[#D4A64A]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-all"
                  >
                    Explore Dish
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Center Video / Photorealistic Dish Composition */}
              <div className="lg:col-span-7 relative flex items-center justify-center order-1 lg:order-2">
                <div
                  className="scene-media-frame relative w-full max-w-2xl aspect-[4/3] overflow-hidden border border-[#D4A64A]/20 shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
                  style={{
                    boxShadow: `0 25px 90px -15px ${dish.accentColor}28`,
                  }}
                >
                  {videoSrc ? (
                    <InViewVideo
                      src={videoSrc}
                      poster={dish.image}
                      alt={dish.dishName}
                      reducedMotion={reducedMotion}
                    />
                  ) : (
                    <img
                      src={dish.image}
                      alt={dish.dishName}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="scene-food-img h-full w-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-[#080808]/20" />
                </div>
              </div>
            </div>

            {/* Bottom Oversized Typography + Transition Cue */}
            <div className="relative z-10 mx-auto w-full max-w-7xl flex items-end justify-between pt-8">
              <span
                className="scene-oversized-typo oversized-food-title font-bold select-none pointer-events-none"
                style={{ color: `${dish.accentColor}26` }}
              >
                {dish.typography}
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-[0.22em] text-[#C2BAAC] pb-3">
                Next: {dish.transitionLabel}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
};
