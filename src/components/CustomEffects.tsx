import React from 'react';

export const GlobalCinematicOverlays: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {/* Subtle Film Grain */}
      <div className="film-grain absolute inset-0 opacity-35 mix-blend-overlay" />
      {/* Soft Radial Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 58%, rgba(8,8,8,0.52) 100%)',
        }}
      />
    </div>
  );
};

export const DietaryBadge: React.FC<{ type: 'veg' | 'non-veg' }> = ({ type }) => {
  const isVeg = type === 'veg';
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] ${
        isVeg ? 'text-emerald-400' : 'text-[#D45B47]'
      }`}
    >
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center border ${
          isVeg ? 'border-emerald-400' : 'border-[#D45B47]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isVeg ? 'bg-emerald-400' : 'bg-[#D45B47]'
          }`}
        />
      </span>
      {isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    </span>
  );
};

export const SpiceIndicator: React.FC<{ level: number }> = ({ level }) => {
  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Spice level ${level} out of 5`}>
      <span className="text-[11px] uppercase tracking-[0.18em] text-[#C2BAAC] mr-1">Spice</span>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-3 rounded-full transition-colors ${
            i <= level ? 'bg-[#F39432]' : 'bg-[#F5E8D0]/15'
          }`}
        />
      ))}
    </div>
  );
};
