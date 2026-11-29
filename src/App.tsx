import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { OurCraftSection } from './components/OurCraftSection';
import { FullscreenRevealSection } from './components/FullscreenRevealSection';
import { InteractiveMenuSection } from './components/InteractiveMenuSection';
import { TandoorFireSection } from './components/TandoorFireSection';
import { PhilosophySection } from './components/PhilosophySection';
import { DiningExperienceSection } from './components/DiningExperienceSection';
import { ChefsSpecialSection } from './components/ChefsSpecialSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationSection } from './components/LocationSection';
import { CinematicFooter } from './components/CinematicFooter';
import { GlobalCinematicOverlays } from './components/CustomEffects';
import { SectionTransition } from './components/SectionTransition';
import { DishModal, ModalDishData } from './components/DishModal';
import { ANIMATION_CONFIG } from './config/animations.config';
import { SignatureDish } from './config/dishes.config';
import { MenuItem } from './config/menu.config';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeModalDish, setActiveModalDish] = useState<ModalDishData | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: ANIMATION_CONFIG.lenis.duration,
      smoothWheel: ANIMATION_CONFIG.lenis.smoothWheel,
      wheelMultiplier: ANIMATION_CONFIG.lenis.wheelMultiplier,
      touchMultiplier: ANIMATION_CONFIG.lenis.touchMultiplier,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Mobile sticky CTA: hidden over the hero and booking form, and while scrolling down,
  // so it does not cover the content being read.
  const [showStickyCta, setShowStickyCta] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      const scrollingUp = y < lastY;
      lastY = y;
      const hero = document.getElementById('hero')?.getBoundingClientRect();
      const form = document.getElementById('reservation')?.getBoundingClientRect();
      const overHero = !!hero && hero.bottom > window.innerHeight * 0.5;
      const overForm = !!form && form.top < window.innerHeight && form.bottom > 0;
      setShowStickyCta(scrollingUp && !overHero && !overForm);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openSignatureDish = (dish: SignatureDish) => {
    setActiveModalDish({
      name: dish.dishName,
      category: dish.category,
      price: dish.price,
      dietary: dish.dietary,
      spiceLevel: dish.spiceLevel,
      description: `${dish.description} ${dish.story}`,
      ingredients: dish.ingredients,
      allergens: dish.allergensNote,
      portion: dish.portion,
      chefRecommended: true,
      image: dish.image,
    });
  };

  const openMenuItem = (item: MenuItem) => {
    setActiveModalDish({
      name: item.name,
      category: item.category,
      price: item.price,
      dietary: item.dietary,
      spiceLevel: item.spiceLevel,
      description: item.shortDescription,
      ingredients: item.ingredients,
      allergens: item.allergens,
      portion: item.portion,
      chefRecommended: item.chefRecommended,
      image: item.image,
    });
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5E8D0]">
      {!preloaderDone && (
        <Preloader
          criticalAssets={[
            '/assets/sequences/hero/frame_001.jpg',
            '/assets/sequences/hero/frame_024.jpg',
            '/assets/images/biryani-open.jpg',
          ]}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <GlobalCinematicOverlays />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <SectionTransition variant="steam" label="Expanding Steam · Seven Signature Scenes" />
        <SignatureDishesSection onSelectDish={openSignatureDish} />
        <SectionTransition variant="saffron" label="Spices & Craft · Five Stages" />
        <OurCraftSection />
        <FullscreenRevealSection />
        <SectionTransition variant="steam" label="Curated Offerings" />
        <InteractiveMenuSection onSelectMenuItem={openMenuItem} />
        <SectionTransition variant="embers" label="Charcoal & Live Flame" />
        <TandoorFireSection onSelectDish={openSignatureDish} />
        <SectionTransition variant="amber" label="Golden Ghee & Patience" />
        <PhilosophySection />
        <SectionTransition variant="amber" label="Step Inside the Dining Room" />
        <DiningExperienceSection onExploreClick={() => handleNavigate('#reservation')} />
        <ChefsSpecialSection
          onExploreMenu={() => handleNavigate('#menu')}
          onBookTable={() => handleNavigate('#reservation')}
        />
        <TestimonialsSection />
        <SectionTransition variant="amber" label="Your Candlelit Table Awaits" />
        <ReservationSection />
        <LocationSection />
      </main>

      <CinematicFooter onNavigate={handleNavigate} />

      {/* Mobile Sticky Book a Table CTA */}
      <div
        className={`fixed bottom-4 inset-x-4 z-30 sm:hidden transition-all duration-300 ${
          showStickyCta ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavigate('#reservation')}
          className="w-full bg-[#D4A64A] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808] shadow-2xl"
        >
          Book a Table
        </button>
      </div>

      <DishModal
        dish={activeModalDish}
        onClose={() => setActiveModalDish(null)}
        onReserve={() => handleNavigate('#reservation')}
      />
    </div>
  );
}

export default App;
