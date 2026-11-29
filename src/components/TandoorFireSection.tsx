import React, { useEffect, useRef } from 'react';
import { Flame } from 'lucide-react';
import { SIGNATURE_DISHES, SignatureDish } from '../config/dishes.config';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TandoorFireSectionProps {
  onSelectDish: (dish: SignatureDish) => void;
}

export const TandoorFireSection: React.FC<TandoorFireSectionProps> = ({ onSelectDish }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  const tandoorDishes = SIGNATURE_DISHES.filter((d) =>
    ['tandoori-chicken', 'seekh-kebab', 'paneer-tikka'].includes(d.id)
  );

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: 0.15 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const sparks = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height * (0.4 + Math.random() * 0.6),
      vy: -(0.5 + Math.random() * 1.4),
      vx: (Math.random() - 0.5) * 0.5,
      r: 1 + Math.random() * 2,
      a: 0.25 + Math.random() * 0.65,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of sparks) {
        s.y += s.vy;
        s.x += s.vx;
        if (s.y < 0) {
          s.y = canvas.height;
          s.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 148, 50, ${s.a})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <section className="relative bg-[#080808] py-28 px-5 sm:px-8 overflow-hidden">
      {/* Real Charcoal Tandoor Background Video */}
      {!reducedMotion && (
        <video
          ref={videoRef}
          src="/assets/videos/tandoor-fire.mp4"
          poster="/assets/images/tandoori-chicken.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 80%, rgba(141,48,36,0.34) 0%, rgba(243,148,50,0.1) 35%, rgba(8,8,8,0.94) 75%)',
        }}
      />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#F39432]">
              <Flame className="h-4 w-4" /> 04 / THE TANDOOR
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl lg:text-7xl text-[#F5E8D0]">
              Fire does{' '}
              <span className="font-italicSerif italic font-normal text-[#F39432]">
                the talking.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#C2BAAC] leading-relaxed">
            Forged iron skewers suspended inside 480°C tamarind-charcoal clay ovens — locking smoky juices beneath blistered spice crusts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tandoorDishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => onSelectDish(dish)}
              className="group relative aspect-[3/4] overflow-hidden border border-[#D4A64A]/25 bg-[#151310]/85 text-left focus:outline-none focus:ring-2 focus:ring-[#F39432]"
            >
              <img
                src={dish.image}
                alt={dish.dishName}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F39432]">
                  {dish.category} · ₹{dish.price}
                </span>
                <h3 className="font-display text-3xl text-[#F5E8D0] group-hover:text-[#D4A64A] transition-colors">
                  {dish.dishName}
                </h3>
                <p className="text-xs text-[#C2BAAC] line-clamp-2">{dish.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
