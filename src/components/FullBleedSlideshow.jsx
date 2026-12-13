import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useReducedMotion from '../useReducedMotion';

// SpaceX-style full-width slideshow: one image per slide with text on the left,
// side arrows, dots, 6s autoplay (paused on hover) and swipe on touch screens.
// slides: [{ id, title, text, points?, image }]
export default function FullBleedSlideshow({ slides, label, children, heightClass = "h-[620px] sm:h-[720px]" }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [isPaused, reducedMotion, next]);

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      className={`photo-surface relative ${heightClass} w-full overflow-hidden bg-page`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false); }}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label={label}
    >
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-hidden={i !== index}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${s.image}')`, backgroundPosition: s.position || 'center' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-page/95 via-page/65 to-transparent" />
          {!children && <div className="relative z-10 h-full max-w-6xl mx-auto px-14 sm:px-20 flex items-center">
            <div className="max-w-md space-y-4">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight leading-[1.05] text-foreground">{s.title}</h2>
              <p className="text-sm text-copy font-light leading-relaxed">{s.text}</p>
              {s.points && (
                <ul className="pt-2 divide-y divide-white/15 border-y border-white/15">
                  {s.points.map((pt) => (
                    <li key={pt} className="py-2.5 text-[11px] uppercase tracking-wider text-zinc-200">{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>}
        </div>
      ))}
      {children}

      <button onClick={prev} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2 text-foreground/80 hover:text-foreground" aria-label="Previous slide">
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button onClick={next} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2 text-foreground/80 hover:text-foreground" aria-label="Next slide">
        <ChevronRight className="w-7 h-7" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-white scale-125' : 'bg-white/35 hover:bg-white/70'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
