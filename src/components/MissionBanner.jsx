import React, { useState, useEffect, useRef } from 'react';
import { MISSIONS_LIST } from '../data/tekeverContent';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import useReducedMotion from '../useReducedMotion';

export default function MissionBanner({ onOpenContact, onNavigateMissions }) {
  const [activeIdx, setActiveIdx] = useState(0); // 'ISR & Aerial Surveillance'
  const [isPaused, setIsPaused] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const activeMission = MISSIONS_LIST[activeIdx];

  const closeVideo = () => {
    const video = videoRef.current;
    video?.pause();
    if (video) video.currentTime = 0;
    setShowVideo(false);
  };

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    setShowVideo(true);
    video.play().catch(() => setShowVideo(false));
  };

  // Auto-slide every 5s, pause on hover
  useEffect(() => {
    if (isPaused || showVideo || reducedMotion) return undefined;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MISSIONS_LIST.length);
    }, 5000);
    return () => clearInterval(id);
  }, [isPaused, showVideo, reducedMotion]);

  return (
    <section
      className="relative w-full pt-12 sm:pt-16 flex flex-col items-center bg-page atmos overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false); }}
    >
      {/* Subtle Orbital Curved White Line */}
      <div className="absolute inset-0 pointer-events-none opacity-15 z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 700" fill="none">
          <path d="M -50 650 Q 800 150 1550 450" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="w-full relative z-10 space-y-6 sm:space-y-8 flex flex-col items-center justify-center">
        
        {/* 1. Header Text positioned cleanly ABOVE the image card */}
        <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 px-4">
          <h2 className="font-normal text-2xl sm:text-4xl lg:text-5xl text-foreground tracking-tight leading-tight drop-shadow-md">
            Securing Africa’s Critical Infrastructures
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-copy/90 max-w-2xl mx-auto leading-relaxed drop-shadow">
            Persistent operational intelligence, tactical integration, and sovereign defence capabilities across air, land, and sea.
          </p>
        </div>

        {/* 2. Full-bleed, full-viewport slideshow (matches the hero) */}
        <div className="photo-surface relative w-full h-screen min-h-[600px] overflow-hidden group">
          
          {/* Mission Background Image Slides */}
          {MISSIONS_LIST.map((mission, idx) => (
            <div
              key={mission.id}
              className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out ${
                idx === activeIdx ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none'
              }`}
              style={{
                backgroundImage: `url('${mission.image}')`,
              }}
            >
              {/* Cinematic gradient at the bottom of the card for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>
            </div>
          ))}

          {/* Add a captions track when a transcript is available for this video. */}
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={videoRef}
            className={`absolute inset-0 z-20 h-full w-full object-cover bg-black ${showVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            src="/assets/video/operations-v2.mp4"
            poster="/assets/video/operations-v2-poster.jpg"
            preload="none"
            playsInline
            controls={showVideo}
            aria-label="Nethawk Solutions in action"
            aria-hidden={!showVideo}
            onEnded={closeVideo}
          />

          {showVideo ? (
            <button
              type="button"
              onClick={closeVideo}
              aria-label="Close video and return to mission slideshow"
              className="absolute top-6 right-6 z-30 flex items-center justify-center w-11 h-11 rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={playVideo}
              aria-label="Play Nethawk Solutions video"
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 p-4 text-white hover:scale-105 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white/90 text-[#002039] shadow-[0_8px_28px_rgba(0,0,0,0.45)]" aria-hidden="true">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1 fill-current" />
              </span>
              <span className="text-sm sm:text-base font-semibold tracking-[0.12em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] whitespace-nowrap">
                See us in action
              </span>
            </button>
          )}

          {/* Prev / Next arrows (desktop only) */}
          <button
            type="button"
            aria-label="Previous mission"
            onClick={() => setActiveIdx((prev) => (prev - 1 + MISSIONS_LIST.length) % MISSIONS_LIST.length)}
            className={`${showVideo ? 'hidden' : 'hidden lg:flex'} absolute left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass-pill hover:bg-white/20 text-foreground transition-all`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next mission"
            onClick={() => setActiveIdx((prev) => (prev + 1) % MISSIONS_LIST.length)}
            className={`${showVideo ? 'hidden' : 'hidden lg:flex'} absolute right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass-pill hover:bg-white/20 text-foreground transition-all`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Content overlay at the bottom, aligned to the page gutters */}
          <div className={`${showVideo ? 'hidden' : 'absolute flex'} inset-0 px-6 sm:px-12 lg:px-20 pb-12 sm:pb-16 flex-col justify-end z-10 text-left max-w-[1600px] mx-auto`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
              
              <div className="space-y-3 max-w-xl">
                <h3 className="font-medium text-2xl sm:text-3xl md:text-4xl text-foreground tracking-tight drop-shadow-md">
                  {activeMission.title}
                </h3>
                
                {/* 4 Pagination Dots Indicator */}
                <div className="flex items-center space-x-2 pt-2">
                  {MISSIONS_LIST.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeIdx === i ? 'w-8 bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                      aria-label={`Go to mission ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onNavigateMissions || onOpenContact}
                className="px-8 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl text-foreground text-xs font-medium tracking-wide border border-white/25 transition-all hover:scale-105 shadow-2xl whitespace-nowrap"
              >
                Explore Missions
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
