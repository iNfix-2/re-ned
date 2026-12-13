import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundVideo from '../components/BackgroundVideo';
import { WHY_US_PILLARS, VALUE_CHAIN_STAGES, VALUES_LIST, VISION_TEXT, MISSION_TEXT } from '../data/tekeverContent';
import FullBleedSlideshow from '../components/FullBleedSlideshow';
import { ArrowRight } from 'lucide-react';

// Headline counters — replace with verified company figures when available
const STATS = [
  { value: 9, suffix: '+', label: 'Training Programmes' },
  { value: 7, suffix: '', label: 'Drone Service Lines' },
  { value: VALUE_CHAIN_STAGES.length, suffix: '', label: 'Value-Chain Stages' },
];

const SHOW_TEAM_SECTION = false;

// Team grid: one photo per person in /assets/images/team. Fill in `role` (e.g. 'UAS Pilot') and it
// shows under the name; names are as given on the headshot files.
// Commented-out entries are hidden for now; uncomment to show them again.
const TEAM = [
  { name: 'Mr. Abraham', role: '', photo: 'abraham.jpg' },
  // { name: 'Mr. Ade', role: '', photo: 'ade.jpg' },  (hidden for now)
  // { name: 'Mr. Alekun Wodo', role: '', photo: 'alekun-wodo.jpg' },  (hidden for now)
  // { name: 'Mr. Ini-Essiet', role: '', photo: 'ini-essiet.jpg' },  (hidden for now)
  // { name: 'Mr. Kehinde', role: '', photo: 'kehinde.jpg' },  (hidden for now)
  { name: 'Mr. Nehemiah', role: '', photo: 'nehemiah.jpg' },
  // { name: 'Mr. Oluwatobiloba', role: '', photo: 'oluwatobiloba.jpg' },  (hidden for now)
  // { name: 'Mr. Opateyibo', role: '', photo: 'opateyibo.jpg' },  (hidden for now)
  { name: 'Mr. Oshoma', role: '', photo: 'oshoma.jpg' },
  { name: 'Ms. Baraya', role: '', photo: 'baraya.jpg' },
  // { name: 'Ms. Chori', role: '', photo: 'chori.jpg' },  (hidden for now)
  { name: 'Ms. Jemiamah', role: '', photo: 'jemiamah.jpg' },
  // { name: 'Ms. Jenifa', role: '', photo: 'jenifa.jpg' },  (hidden for now)
  { name: 'Miss Favour Elakhe', role: '', photo: 'favour-elakhe.jpg' },
  { name: 'Miss Nkem', role: '', photo: 'nkem.jpg' },
  // { name: 'Miss Patience', role: '', photo: 'patience.jpg' },  (hidden for now)
  { name: 'Miss Peace Jaro', role: '', photo: 'peace-jaro.jpg' },
  { name: 'Miss Sharon', role: '', photo: 'sharon.jpg' },
  // { name: 'Miss Tolu', role: '', photo: 'tolu.jpg' },  (hidden for now)
];

const PILLAR_IMAGES = [
  '/assets/images/manufacturing/IMG_6648.jpg',
  '/assets/images/manufacturing/NTHK-DIASPORA--8950.jpg',
  '/assets/images/manufacturing/NETHAWK_30.jpg',
  '/assets/images/missions/field-comms-operators.webp',
];

// Crop focus per pillar image (tall photos need an off-centre focus in the wide slide)
const PILLAR_POSITIONS = [undefined, undefined, undefined, 'center 72%'];

const ADVANTAGE_SLIDES = [
  ...WHY_US_PILLARS.map((p, i) => ({ id: p.id, title: p.title, text: p.description, image: PILLAR_IMAGES[i % PILLAR_IMAGES.length], position: PILLAR_POSITIONS[i] })),
  {
    id: 'vision',
    title: 'Our Vision',
    text: VISION_TEXT,
    image: '/assets/gallery/NTHK-DIASPORA--8847.jpg',
  },
  {
    id: 'mission',
    title: 'Our Mission',
    text: MISSION_TEXT,
    image: '/assets/gallery/ops-vtol-flight.jpg',
  },
];

function OutlineButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/70 text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground hover:bg-white hover:text-page transition-all"
    >
      {children}
      <ArrowRight className="w-3.5 h-3.5" />
    </button>
  );
}

// Counts up once the stats row scrolls into view
function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / 1400);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function WhyUsPage(props) {
  const { onOpenContact, onNavigateManufacturing, onNavigatePlatforms } = props;

  return (
    <div className="min-h-screen bg-page text-foreground flex flex-col font-sans selection:bg-accent selection:text-white antialiased">
      <Navbar {...props} activePage="why-us" />

      <main className="flex-grow">
        <h1 className="sr-only">Why Nethawk</h1>
        {/* Hero: quote over video */}
        <section className="photo-surface relative h-[100svh] min-h-[600px] max-h-[960px] w-full overflow-hidden flex flex-col">
          <BackgroundVideo src="/assets/video/nethawk-hero.mp4" poster="/assets/video/nethawk-hero-poster.jpg" controlClassName="bottom-6 right-6 sm:right-12" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.05)_22%,rgba(0,0,0,0.05)_75%,#000_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_center,rgba(0,0,0,0.45),transparent_70%)]" />

          <div className="relative z-10 flex-1 flex items-center justify-center px-6">
            <blockquote className="max-w-3xl text-center space-y-5">
              <p className="text-xl sm:text-3xl font-light leading-snug text-foreground">
                “Built for today’s challenges. Adaptable to tomorrow’s unknown.”
              </p>
              <p className="text-sm text-copy font-light leading-relaxed max-w-2xl mx-auto">
                Our modular systems adapt to any theater of operations. Upgrade components seamlessly without full
                redesigns—because your operational readiness depends on versatility, not just hardware.
              </p>
            </blockquote>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 sm:py-24 px-6">
          <div className="max-w-3xl mx-auto grid grid-cols-3 gap-4 sm:gap-10 text-center">
            {STATS.map((s) => (
              <div key={s.label} className="space-y-2">
                <div className="text-5xl sm:text-7xl font-light tracking-tight text-foreground tabular-nums">
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="governance" aria-labelledby="governance-title" className="scroll-mt-20 pb-16 text-center sm:pb-24">
          <h2 id="governance-title" className="mb-10 text-3xl font-bold uppercase tracking-tight text-muted sm:mb-16 sm:text-4xl">Our Governance</h2>
          <div className="relative isolate mx-auto max-w-[1440px]">
            <div className="bg-[#003c78] px-5 py-5 text-lg font-bold uppercase leading-tight text-white md:absolute md:inset-x-0 md:top-[24%] md:-z-10 md:flex md:items-center md:justify-between md:py-0 md:h-[30%] lg:text-2xl">
              <p className="md:w-1/3">Founder<br />Nethawk Solutions</p>
              <p className="mt-2 md:mt-0 md:w-1/3">Flt. Ft Adedoyin Akerele <small>(Rtd)</small></p>
            </div>
            <img src="/assets/images/governance/founder.webp" alt="Adedoyin Akerele" width="906" height="844" loading="lazy" className="mx-auto mt-6 w-4/5 max-w-[453px] rounded-t-[10px] md:mt-0 md:w-[31.5%]" />
          </div>
          <blockquote className="relative mx-auto max-w-[851px] bg-[#003c78] px-6 py-7 text-base leading-relaxed text-white md:w-[60%] md:px-12 md:py-12 md:text-xl">
            We do not merely deploy technology.<br />
            We build the intelligence, develop the people, and deliver the protection that keeps Africa working
          </blockquote>
          <div className="mx-auto mt-12 grid max-w-[968px] gap-10 px-6 sm:mt-24 sm:grid-cols-2 sm:gap-[10%]">
            {[
              ['jolasinmi', 'AVM (Rtd) AO Jolasinmi'],
              ['jemitola', 'Prof. AVM (Rtd) PO Jemitola'],
            ].map(([photo, name]) => (
              <figure key={photo} className="mx-auto w-full max-w-[411px] text-left">
                <img src={`/assets/images/governance/${photo}.webp`} alt={name} width="822" height="1020" loading="lazy" className="w-full rounded-[10px]" />
                <figcaption className="mt-5 text-lg font-bold uppercase leading-tight text-foreground sm:text-2xl">
                  {name}<br /><span className="text-base">GSS PSC NDC (BD) GSM RBM QHI MSDS</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Full-bleed statement */}
        <section className="photo-surface relative min-h-[560px] sm:min-h-[700px] w-full flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-[center_30%]" style={{ backgroundImage: "url('/assets/images/manufacturing/nethawk-labs-team.webp')" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-page/95 via-page/40 to-transparent" />
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 pb-16 sm:pb-24">
            <div className="photo-glass max-w-md space-y-4">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight leading-[1.05] text-foreground">
                Define the objective. We engineer the capability.
              </h2>
              <p className="text-sm text-copy font-light leading-relaxed">
                Future-proof by design, our architecture allows you to scale sub-systems independently. Avoid disruptive
                overhauls and maintain continuous capability where it matters most: the field.
              </p>
              <OutlineButton onClick={onNavigateManufacturing}>Explore Labs &amp; Research</OutlineButton>
            </div>
          </div>
        </section>

        {/* Advantages slideshow */}
        <FullBleedSlideshow slides={ADVANTAGE_SLIDES} label="Strategic advantages" />

        {/* Image + text */}
        <section className="max-w-6xl mx-auto px-6 sm:px-12 py-20 sm:py-32 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="aspect-square overflow-hidden">
            <img src="/assets/images/manufacturing/NTHK-DIASPORA--8980.jpg" alt="Nethawk crew preparing an aircraft" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-5 max-w-md">
            <h2 className="font-normal text-3xl sm:text-4xl tracking-tight text-foreground">Lowest Total Cost of Ownership</h2>
            <p className="text-sm text-copy font-light leading-relaxed">
              Modular, interchangeable architectures keep every system available for longer while substantially reducing
              scheduled maintenance and spares overhead.
            </p>
            <p className="text-sm text-copy font-light leading-relaxed">
              Line-replaceable units can be swapped in the field, sub-systems upgrade independently, and a single
              software ecosystem runs across the fleet — so capability grows without starting over.
            </p>
            <p className="text-sm text-copy font-light leading-relaxed">
              Choose to own the capability outright, or draw on it as a managed service and pay only for the outcome.
            </p>
          </div>
        </section>

        {/* Core values */}
        <section className="max-w-6xl mx-auto px-6 sm:px-12 pb-20 sm:pb-32 space-y-8">
          <h2 className="font-normal text-xl tracking-tight text-foreground">Our Values: LIFE</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALUES_LIST.map((v) => (
              <div key={v.name} className="rounded-2xl border border-[#dbe6ee] bg-[#f2f6fa] p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dceaf5] text-[#002039] font-sans text-2xl font-bold">
                    {v.name[0]}
                  </span>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">{v.name}</h3>
                </div>
                <p className="text-[15px] sm:text-base text-copy leading-6">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our team */}
        {SHOW_TEAM_SECTION && (
          <section id="our-team" className="max-w-6xl mx-auto px-6 sm:px-12 pb-20 sm:pb-32 space-y-8 scroll-mt-20">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight text-foreground">Our Team</h2>
              <p className="text-sm text-muted font-light leading-relaxed">
                The engineers, pilots, instructors and specialists behind every Nethawk mission.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 border-t border-white/15 pt-8">
              {TEAM.map((m) => (
                <figure key={m.photo} className="space-y-3 group">
                  <div className="aspect-[4/5] overflow-hidden bg-card">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`/assets/images/team/${m.photo}`}
                      alt={m.role ? `${m.name}, ${m.role}` : m.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="space-y-0.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground">{m.name}</p>
                    {m.role && <p className="text-xs text-muted font-light">{m.role}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Full-bleed: platforms */}
        <section className="photo-surface relative min-h-[560px] sm:min-h-[720px] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/manufacturing/IMG_6631.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-page/95 via-page/50 to-transparent" />
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12">
            <div className="photo-glass max-w-md space-y-4">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight text-foreground">Our Platforms</h2>
              <p className="text-sm text-copy font-light leading-relaxed">
                SkyGrid Command Centre, SkyGrid GCS and Affenas connect every aircraft, operator and commander in one
                secure operating picture.
              </p>
              <OutlineButton onClick={onNavigatePlatforms}>Learn More</OutlineButton>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-24 sm:py-32 px-6 flex flex-col items-center gap-10 text-center">
          <div className="w-px h-40 bg-gradient-to-b from-transparent via-white/40 to-white/70" />
          <div className="space-y-5 max-w-md">
            <p className="text-sm text-copy font-light">
              Delivering capabilities that protect lives, infrastructure and sovereign nations.
            </p>
            <button
              onClick={onOpenContact}
              className="px-6 py-3 border border-white/70 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground hover:bg-white hover:text-page transition-all"
            >
              Connect With Leadership
            </button>
          </div>
        </section>
      </main>

      <Footer {...props} />
    </div>
  );
}
