import React, { useEffect, useState } from 'react';
import { Flame, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../config/navigation.config';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = [...NAVIGATION_ITEMS.map((i) => i.id), 'reservation'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 100) {
          setActiveId(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-[#080808]/88 backdrop-blur-md border-[#D4A64A]/25 py-3.5'
            : 'bg-transparent border-[#D4A64A]/10 py-5'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          {/* Left: Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A64A]/40 bg-[#151310]/70 group-hover:border-[#F39432] transition-colors">
              <Flame className="h-4 w-4 text-[#F39432]" />
            </span>
            <span className="font-display text-lg sm:text-xl tracking-[0.18em] text-[#F5E8D0] font-semibold">
              {RESTAURANT_CONFIG.brandName}
            </span>
          </a>

          {/* Centre: Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`relative py-1 text-xs uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'text-[#D4A64A]' : 'text-[#F5E8D0]/80 hover:text-[#F5E8D0]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1px] bg-[#D4A64A] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Book a Table + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleLinkClick('#reservation')}
              className="hidden sm:inline-flex items-center gap-2 border border-[#D4A64A]/60 bg-[#D4A64A]/10 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-all duration-300"
            >
              Book a Table
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex h-10 w-10 items-center justify-center border border-[#D4A64A]/30 text-[#F5E8D0] hover:border-[#D4A64A]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Editorial Mobile Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 py-8 lg:hidden"
        >
          <img
            src="/assets/images/restaurant-interior.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/75 to-[#080808]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-display text-lg tracking-[0.2em] text-[#D4A64A]">
              {RESTAURANT_CONFIG.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[#D4A64A]/40 text-[#F5E8D0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="relative z-10 space-y-5 my-auto">
            {NAVIGATION_ITEMS.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex items-baseline gap-4 font-display text-3xl sm:text-4xl text-[#F5E8D0] hover:text-[#D4A64A] transition-colors"
                >
                  <span className="font-sans text-xs tracking-[0.2em] text-[#D4A64A]">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="relative z-10 space-y-4 border-t border-[#D4A64A]/20 pt-5">
            <button
              type="button"
              onClick={() => handleLinkClick('#reservation')}
              className="w-full bg-[#D4A64A] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808]"
            >
              Reserve Your Table
            </button>
            <p className="text-center font-italicSerif italic text-sm text-[#C2BAAC]">
              {RESTAURANT_CONFIG.tagline}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
