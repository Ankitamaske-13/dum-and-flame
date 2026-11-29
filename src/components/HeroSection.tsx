import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

const TOTAL_FRAMES = 48;
const frameSrc = (i: number) =>
  `/assets/sequences/hero/frame_${String(i + 1).padStart(3, '0')}.jpg`;

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stageLabel, setStageLabel] = useState('Sealed Brass Handi');
  const [scrollPct, setScrollPct] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frames: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let progressVal = reducedMotion ? 0.72 : 0;

    const drawCoverImage = (img: HTMLImageElement, scale: number, alpha: number) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const winRatio = w / h;
      let drawW = w;
      let drawH = h;
      if (winRatio > imgRatio) {
        drawW = w * scale;
        drawH = drawW / imgRatio;
      } else {
        drawH = h * scale;
        drawW = drawH * imgRatio;
      }
      const dx = (w - drawW) / 2;
      const dy = (h - drawH) / 2;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();

      // Brand seal over the star mark baked into the frames. Position is a fraction of the
      // frame (1160, 600 on 1280x720), so it follows the picture at every screen size.
      const unit = drawW / 1280;
      drawBrandSeal(dx + 1160 * unit, dy + 600 * unit, 34 * unit);
    };

    const drawBrandSeal = (x: number, y: number, r: number) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#0f0d0a';
      ctx.fill();
      ctx.strokeStyle = '#D4A64A';
      ctx.lineWidth = r * 0.04;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, r * 0.82, 0, Math.PI * 2);
      ctx.lineWidth = r * 0.02;
      ctx.stroke();
      ctx.fillStyle = '#D4A64A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${r * 0.56}px Fraunces, serif`;
      ctx.fillText('D&F', x, y - r * 0.08);
      ctx.font = `600 ${r * 0.18}px Manrope, sans-serif`;
      ctx.fillText('SLOW DUM', x, y + r * 0.38);
      ctx.restore();
    };

    const renderFrame = (p: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, w, h);

      const targetIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(p * (TOTAL_FRAMES - 1))));
      // Find nearest loaded frame so scrubbing is never blank while streaming
      let img = frames[targetIdx];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
          const prev = frames[targetIdx - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = frames[targetIdx + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      if (img) {
        drawCoverImage(img, 1.02 + p * 0.06, 1);
      }

      // Editorial dark gradient scrim on left & bottom
      const leftGrad = ctx.createLinearGradient(0, 0, w * 0.68, 0);
      leftGrad.addColorStop(0, 'rgba(8,8,8,0.88)');
      leftGrad.addColorStop(0.55, 'rgba(8,8,8,0.42)');
      leftGrad.addColorStop(1, 'rgba(8,8,8,0.08)');
      ctx.fillStyle = leftGrad;
      ctx.fillRect(0, 0, w, h);

      // Narrow screens: the copy sits directly over the handi, so darken the top too
      if (w < 1024) {
        const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.75);
        topGrad.addColorStop(0, 'rgba(8,8,8,0.7)');
        topGrad.addColorStop(0.6, 'rgba(8,8,8,0.6)');
        topGrad.addColorStop(1, 'rgba(8,8,8,0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // 85-100%: Expanding steam transition veil into Signature Dishes
      if (p > 0.85) {
        const veil = (p - 0.85) / 0.15;
        ctx.fillStyle = `rgba(245, 232, 208, ${veil * 0.14})`;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(progressVal);
    };
    resize();
    window.addEventListener('resize', resize);

    // Progressive loading: load frame 0 + every 4th keyframe first, then remaining frames
    const loadFrame = (idx: number) => {
      if (frames[idx]) return;
      const im = new Image();
      im.onload = () => {
        if (idx === 0 || Math.abs(idx - Math.round(progressVal * (TOTAL_FRAMES - 1))) < 3) {
          renderFrame(progressVal);
        }
      };
      im.src = frameSrc(idx);
      frames[idx] = im;
    };

    for (let i = 0; i < TOTAL_FRAMES; i += 4) loadFrame(i);
    const restTimer = setTimeout(() => {
      for (let i = 0; i < TOTAL_FRAMES; i += 1) loadFrame(i);
    }, 150);

    if (reducedMotion) {
      setStageLabel('Royal Chicken Dum Biryani');
      setScrollPct(100);
      return () => {
        clearTimeout(restTimer);
        window.removeEventListener('resize', resize);
      };
    }

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=1500',
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        progressVal = self.progress;
        setScrollPct(Math.round(progressVal * 100));
        if (progressVal < 0.15) setStageLabel('Sealed Brass Handi');
        else if (progressVal < 0.30) setStageLabel('Dough Seal Separating · Steam Escaping');
        else if (progressVal < 0.45) setStageLabel('Lid Lifting · Dense Steam Rising');
        else if (progressVal < 0.65) setStageLabel('Saffron, Chicken & Basmati Suspended');
        else if (progressVal < 0.85) setStageLabel('Chicken Dum Biryani · ₹349');
        else setStageLabel('Entering Signature Collection');
        requestAnimationFrame(() => renderFrame(progressVal));
      },
    });

    return () => {
      clearTimeout(restTimer);
      st.kill();
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-[#080808]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 sm:px-8 pt-28 pb-8">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.28em] text-[#D4A64A]">
            01 / THE SIGNATURE COLLECTION
          </p>
          <h1 className="mt-4font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#F5E8D0] font-semibold">
            Great food <br />
            <span className="font-italicSerif italic font-normal text-[#D4A64A]">
              takes time.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#C2BAAC]">
            Discover the soul of Indian cooking, where every spice tells a story and every dish is worth the wait.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('#menu')}
              className="bg-[#D4A64A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808] hover:bg-[#F39432] transition-colors"
            >
              Explore Our Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#reservation')}
              className="border border-[#D4A64A]/60 bg-[#080808]/60 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5E8D0] hover:border-[#D4A64A] hover:bg-[#D4A64A]/15 transition-colors"
            >
              Reserve Your Table
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="select-none pointer-events-none">
            <span
              className="oversized-food-title block font-bold text-[#F5E8D0]/90 mix-blend-lighten transition-opacity duration-500"
              style={{ opacity: scrollPct > 55 ? 0.95 : 0.25 }}
            >
              BIRYANI
            </span>
          </div>

          <div className="hidden md:flex flex-col items-end gap-2 text-right pb-2 lg:pr-28">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4A64A]">
              {stageLabel}
            </span>
            <div className="flex items-center gap-2 text-xs text-[#C2BAAC]">
              <span>Scroll to unseal handi</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D4A64A] animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
