import React, { useEffect, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';
import { ANIMATION_CONFIG } from '../config/animations.config';

interface PreloaderProps {
  onComplete: () => void;
  criticalAssets: string[];
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, criticalAssets }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const doneRef = useRef(false);

  const finishPreloader = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    setTimeout(onComplete, 650);
  };

  // Real asset preloading for critical hero & first scene images
  useEffect(() => {
    let loaded = 0;
    const total = Math.max(criticalAssets.length, 1);
    const startTime = performance.now();

    const updateProgress = () => {
      loaded += 1;
      const pct = Math.min(100, Math.round((loaded / total) * 100));
      setProgress(pct);
      if (loaded >= total) {
        const elapsed = performance.now() - startTime;
        const remaining = Math.max(0, ANIMATION_CONFIG.preloader.minDisplayMs - elapsed);
        setTimeout(finishPreloader, remaining);
      }
    };

    criticalAssets.forEach((src) => {
      const img = new Image();
      img.onload = updateProgress;
      img.onerror = updateProgress;
      img.src = src;
    });

    // Safety fallback so user is never stuck
    const fallbackTimer = setTimeout(finishPreloader, 3500);
    return () => clearTimeout(fallbackTimer);
  }, [criticalAssets]);

  // Subtle glowing embers & floating dust particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.8 + Math.random() * 2.2,
      vy: -(0.25 + Math.random() * 0.65),
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.15 + Math.random() * 0.65,
      isEmber: Math.random() > 0.35,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isEmber
          ? `rgba(243, 148, 50, ${p.alpha})`
          : `rgba(245, 232, 208, ${p.alpha * 0.45})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] transition-opacity duration-700 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />

      {/* Center Amber Spotlight */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl transition-transform duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(243,148,50,0.22) 0%, rgba(212,166,74,0.06) 50%, transparent 75%)',
          transform: `scale(${0.8 + (progress / 100) * 0.9})`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A64A]/40 bg-[#151310]/80 shadow-[0_0_40px_rgba(243,148,50,0.25)]">
          <Flame className="h-6 w-6 text-[#F39432] animate-pulse" />
        </div>

        <h1 className="font-display text-3xl sm:text-5xl tracking-[0.22em] text-[#F5E8D0] font-semibold">
          {RESTAURANT_CONFIG.brandName}
        </h1>
        <p className="mt-3 font-italicSerif italic text-lg sm:text-xl text-[#D4A64A]">
          Preparing something extraordinary.
        </p>

        {/* Progress Bar & Percentage */}
        <div className="mt-8 w-56">
          <div className="h-[1px] w-full bg-[#F5E8D0]/15 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D4A64A] to-[#F39432] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#C2BAAC]">
            <span>Igniting Charcoal</span>
            <span className="tabular-nums text-[#F5E8D0]">{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={finishPreloader}
          className="mt-10 text-xs uppercase tracking-[0.22em] text-[#C2BAAC] hover:text-[#D4A64A] underline underline-offset-4 transition-colors focus:outline-none focus:ring-1 focus:ring-[#D4A64A] px-3 py-1"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
};
