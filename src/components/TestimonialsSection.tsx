import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../config/testimonials.config';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="relative bg-[#080808] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#D4A64A]/15">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
              08 / GUEST VOICES
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F5E8D0]">
              Good food.{' '}
              <span className="font-italicSerif italic font-normal text-[#D4A64A]">
                Great memories.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#D4A64A]/40 text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#D4A64A]/40 text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <article className="border border-[#D4A64A]/20 bg-[#151310]/80 p-8 sm:p-12 space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#D4A64A] text-[#D4A64A]" />
              ))}
            </div>
            {current.isPlaceholder && (
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#F39432] border border-[#F39432]/30 px-2.5 py-1">
                {current.contextLabel}
              </span>
            )}
          </div>

          <blockquote className="font-italicSerif italic text-2xl sm:text-3xl leading-relaxed text-[#F5E8D0]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#D4A64A]/15 pt-5">
            <span className="font-display text-lg text-[#D4A64A]">
              {current.customerName}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-[#C2BAAC]">
              {current.dishOrdered}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
};
