import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavHandlers } from '../navContext';

// Overview sections added to the home page between the hero and the existing carousels

const pillGlass =
  'inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl text-foreground text-xs font-medium tracking-wide border border-white/25 transition-all hover:scale-105 whitespace-nowrap';
// The single solid-blue call to action allowed per view (10% accent budget)
const pillAccent =
  'inline-flex items-center gap-2 px-7 py-3 rounded-full text-white text-xs font-semibold tracking-wider uppercase transition-all hover:scale-105 shadow-lg whitespace-nowrap';

// Section header matching MissionBanner / PlatformsCarousel
function SectionHeader({ title, text }) {
  return (
    <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 px-4">
      <h2 className={`font-normal text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-foreground`}>{title}</h2>
      {text && <p className={`text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed text-muted`}>{text}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nethawk Labs — building UAV solutions for the mission               */
/* ------------------------------------------------------------------ */
const LAB_STEPS = [
  { title: 'Design', text: 'Airframes and mission systems engineered in CAD and simulation.' },
  { title: 'Build', text: 'Prototyping, composites and in-house avionics under one roof.' },
  { title: 'Prove', text: 'Bench, ground and flight tested before any hand-over.' },
];

export function LabsFeature(props) {
  const { onNavigateManufacturing } = useNavHandlers(props);

  return (
    <section className="relative w-full bg-page atmos px-4 sm:px-8 lg:px-12 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        <SectionHeader
          title="Building UAV Solutions For The Mission"
          text="We don't just operate unmanned systems, we design, build and qualify them in-house, tailoring every aircraft and payload to the operation it supports."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Image mosaic */}
          <div className="lg:col-span-7 grid grid-cols-2 grid-rows-2 gap-4 sm:gap-5 h-[420px] sm:h-[520px]">
            <div className="relative col-span-2 row-span-1 lg:col-span-1 lg:row-span-2 rounded-[28px] overflow-hidden group card-lift border border-white/10">
              <img loading="lazy" decoding="async" src="/assets/images/manufacturing/IMG_6648.jpg" alt="Engineers inspecting a UAV airframe" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-[28px] overflow-hidden group card-lift border border-white/10">
              <img loading="lazy" decoding="async" src="/assets/images/manufacturing/NETHAWK_29.jpg" alt="Avionics soldering" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-[28px] overflow-hidden group card-lift border border-white/10">
              <img loading="lazy" decoding="async" src="/assets/images/manufacturing/IMG_6555.jpg" alt="CAD design work" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>

          {/* Copy card */}
          <div className="brand-panel lg:col-span-5 rounded-[28px] bg-page border border-accent-wash p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="font-medium text-xl sm:text-2xl text-foreground tracking-tight leading-snug">
                From first sketch to flight-ready system
              </h3>
              <ul className="space-y-5">
                {LAB_STEPS.map(({ title, text }) => (
                  <li key={title} className="border-l-2 border-accent-bright pl-4">
                    <p className="text-sm font-semibold text-foreground">{title}</p>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={onNavigateManufacturing} className={`${pillAccent} bg-accent hover:bg-blue-600 shadow-accent/30`}>
                Explore Nethawk Labs <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. NATI — the training institute                                    */
/* ------------------------------------------------------------------ */
const PROGRAMMES = [
  { weeks: '8', label: 'Weeks', title: 'Basic UAS Operations' },
  { weeks: '4', label: 'Weeks', title: 'Advanced Operations' },
  { weeks: '3', label: 'Weeks', title: 'Mission Qualification' },
];

export function AcademyFeature(props) {
  const { onNavigateAcademy } = useNavHandlers(props);

  return (
    <section className="relative w-full bg-page atmos px-4 sm:px-8 lg:px-12 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        <SectionHeader
          title="Training Africa's Next Generation Of Aviators"
          text="NATI bridges traditional manned aviation and advanced Unmanned Aircraft Systems training, producing certified pilots, operators and technicians for Nigeria and across Africa."
        />

        <div className="photo-surface relative w-full min-h-[560px] sm:min-h-[600px] rounded-[28px] overflow-hidden shadow-xl group">
          <div
            className="absolute inset-0 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-1000"
            style={{ backgroundImage: "url('/assets/images/nati/nati-trainee-drone.webp')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end gap-6 sm:gap-8">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl">
              {PROGRAMMES.map((p) => (
                <div key={p.title} className="rounded-2xl bg-accent-wash backdrop-blur-md border border-accent-bright/25 p-3 sm:p-5">
                  <p className="text-2xl sm:text-4xl font-extrabold text-foreground leading-none">
                    {p.weeks}<span className="text-xs sm:text-sm font-medium text-copy ml-1.5">{p.label}</span>
                  </p>
                  <p className="text-[11px] sm:text-sm text-zinc-200 mt-2 leading-snug">{p.title}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={onNavigateAcademy} className={`${pillAccent} bg-accent-navy shadow-accent-navy/30`}>
                Visit NATI Academy <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a href="/academy/index.html#course-architecture" className={pillGlass}>View Programmes</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
