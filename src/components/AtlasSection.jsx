import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavHandlers } from '../navContext';
import useReducedMotion from '../useReducedMotion';

const SLIDES = [
  {
    image: '/assets/images/missions/data-intelligence-map.webp',
    position: '45% center',
    title: 'Intelligent Systems',
    subtitle: 'Turning Data into Useful Intelligence',
    description: 'Machine learning, computer vision, automated data processing, and predictive decision-support systems.',
    cta: 'Explore AI & Data',
    action: 'onNavigatePlatforms'
  },
  {
    image: '/assets/images/missions/nethawk-command-center.jpg',
    position: '48% center',
    title: 'SkyGrid GCS',
    subtitle: 'Tactical Command & Real-Time Geospatial C2',
    description: 'Autonomous waypoint flight plans, precision corridor inspection, high-resolution GIS integration, and BVLOS control.',
    cta: 'Explore GCS & Missions',
    action: 'onNavigateMissions'
  },
  {
    image: '/assets/gallery/ops-joint-security-overwatch.jpg',
    position: '75% center',
    title: 'Mission Operations',
    subtitle: 'Fleet Management & Tactical Telemetry',
    description: 'Live aircraft readiness, pilot dispatch, multi-payload sensor telemetry, and situational awareness dashboards.',
    cta: 'View Platform Capabilities',
    action: 'onNavigatePlatforms'
  }
];

export default function AtlasSection(props) {
  const handlers = useNavHandlers(props);
  const runSlideAction = (slide) => (handlers[slide.action] || handlers.onOpenContact)?.();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, reducedMotion]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      id="ai-systems"
      className="photo-surface relative w-full min-h-[75vh] lg:min-h-[640px] overflow-hidden flex flex-col justify-between items-center bg-page atmos text-center pt-4 sm:pt-8 pb-10 sm:pb-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false); }}
    >
      {/* 1. Full-Bleed Background Images taking 100% View Width */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
            backgroundPosition: slide.position,
          }}
        >
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0, 20, 35, .78) 0%, rgba(0, 20, 35, .5) 52%, rgba(0, 20, 35, .4) 100%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001421]/80 via-transparent to-[#001421]/25" />
        </div>
      ))}

      {/* Top spacer / header alignment */}
      <div className="pt-2 sm:pt-4"></div>

      {/* 2. Central AI, Data & Intelligent Systems Typography */}
      <div className="relative z-10 space-y-4 px-6 max-w-3xl mx-auto my-auto transition-all duration-500">
        <h2 className="font-normal text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight drop-shadow-2xl">
          {SLIDES[currentIndex].title}
        </h2>
        
        <p className="text-xs sm:text-sm font-mono text-foreground tracking-widest uppercase font-semibold drop-shadow">
          {SLIDES[currentIndex].subtitle}
        </p>

        <p className="text-xs sm:text-sm text-foreground max-w-lg mx-auto drop-shadow leading-relaxed hidden sm:block">
          {SLIDES[currentIndex].description}
        </p>

        <div className="pt-4">
          <button
            onClick={() => runSlideAction(SLIDES[currentIndex])}
            className="px-8 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl text-foreground text-xs font-medium tracking-wide border border-white/25 transition-all hover:scale-105 shadow-xl"
          >
            {SLIDES[currentIndex].cta}
          </button>
        </div>
      </div>

      {/* 3. Bottom Slide Indicator Dots */}
      <div className="relative z-20 pb-12 sm:pb-16 lg:pb-20 flex items-center space-x-2.5">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-white shadow-[0_0_8px] shadow-white/60' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-page/40 hover:bg-page/70 backdrop-blur-md border border-white/20 text-foreground transition-all hover:scale-110 opacity-70 hover:opacity-100 shadow-xl"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-page/40 hover:bg-page/70 backdrop-blur-md border border-white/20 text-foreground transition-all hover:scale-110 opacity-70 hover:opacity-100 shadow-xl"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
}
