import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FullBleedSlideshow from '../components/FullBleedSlideshow';
import { ArrowRight, ChevronDown } from 'lucide-react';

const DAS_SERVICES = [
  {
    id: 'isr',
    title: 'ISR & Aerial Surveillance',
    desc: 'Persistent aerial monitoring for security operations, critical asset protection, border and perimeter awareness, with live video delivered to your command team.',
    image: '/assets/gallery/ops-operator-vtol-scenic.jpg',
    points: ['Day and night EO/IR coverage', 'Live feed to your operations room', 'Patrol, overwatch and event cover']
  },
  {
    id: 'mapping',
    title: 'Long-Range Mapping',
    desc: 'Fixed-wing VTOL survey flights covering large areas in a single sortie, processed into accurate maps and models for planning and decision-making.',
    image: '/assets/platforms/nsl-drone-capture-5.jpg',
    points: ['Orthomosaics and elevation models', 'Topographical and mining surveys', 'Photogrammetry and GIS-ready outputs']
  },
  {
    id: 'corridor',
    title: 'Corridor Inspections',
    desc: 'Linear-asset inspection along pipelines, power lines, roads and rail, spotting faults, encroachment and damage without putting crews at risk.',
    image: '/assets/gallery/ops-vtol-dam-takeoff.jpg',
    points: ['Pipeline and power-line patrols', 'Encroachment and leak detection', 'Repeatable routes for change tracking']
  },
  {
    id: 'thermal',
    title: 'Thermal & Utility Inspections',
    desc: 'Radiometric thermal and zoom inspections of substations, dams, solar farms and telecom towers, finding hot spots and defects before they become outages.',
    image: '/assets/images/news/gurara-dam-substation.webp',
    points: ['Substation and transformer hot-spot surveys', 'Solar panel and tower inspections', 'Defect reports with geotagged imagery']
  },
  {
    id: 'emergency',
    title: 'Emergency Response & SAR',
    desc: 'Rapid-deployment crews supporting search and rescue, flood and fire response, giving responders a live aerial picture when every minute counts.',
    image: '/assets/gallery/ops-matrice-flight-trees.jpg',
    points: ['Thermal search for missing persons', 'Flood, fire and disaster assessment', 'Live situational awareness for responders']
  },
  {
    id: 'agriculture',
    title: 'Agriculture & Environment',
    desc: 'Multispectral and RGB surveys that track crop health, land use, deforestation and erosion, turning large landscapes into actionable data.',
    image: '/assets/gallery/ops-vtol-flight-blue.jpg',
    points: ['Crop health and yield mapping', 'Land-use and forestry monitoring', 'Erosion and water-body surveys']
  },
  {
    id: 'construction',
    title: 'Construction & Project Monitoring',
    desc: 'Scheduled flights over construction sites and major projects, documenting progress, measuring stockpiles and verifying work against plans.',
    image: '/assets/platforms/nsl-drone-capture-7.jpg',
    points: ['Progress tracking against schedule', 'Stockpile and volume measurements', 'As-built comparison and site records']
  }
];

const DAS_BENEFITS = [
  'No aircraft purchase, maintenance or crew training overhead',
  'Certified crews trained to international best practice',
  'Right platform for each task, from multirotor to long-range fixed-wing VTOL',
  'Mission planning and data management on SKYGRID',
  'Scalable from one-off surveys to recurring programmes',
  'Safety-first operations and regulatory compliance'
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

export default function DASPage(props) {
  useEffect(() => {
    if (location.hash === '#is6-e') document.getElementById('is6-e')?.scrollIntoView();
  }, []);

  const { onOpenContact, onNavigateContact, onNavigatePlatforms } = props;
  const serviceSlides = DAS_SERVICES.map((s) => ({
    id: s.id,
    title: s.title,
    text: s.desc,
    points: s.points,
    image: s.image,
  }));

  return (
    <div className="min-h-screen bg-page text-foreground flex flex-col font-sans selection:bg-accent selection:text-white antialiased">
      <Navbar {...props} activePage="das" />

      <main className="flex-grow">
        {/* Hero */}
        <section className="photo-surface relative h-[100svh] min-h-[560px] max-h-[960px] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/gallery/ops-vtol-flight.jpg')" }} />
          <div className="absolute inset-0 bg-page/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-page via-transparent to-page/50" />

          <div className="relative z-10 text-center px-6 space-y-4">
            <h1 className="font-normal text-4xl sm:text-7xl lg:text-8xl tracking-tight text-foreground">Drone as a Service</h1>
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-copy">Aerial capability on demand</p>
          </div>

          <a
            href="#das-overview"
            onClick={(e) => { e.preventDefault(); document.getElementById('das-overview')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-foreground/80 hover:text-foreground animate-bounce"
            aria-label="Scroll to overview"
          >
            <ChevronDown className="w-7 h-7" />
          </a>
        </section>

        {/* Overview */}
        <section id="das-overview" className="relative scroll-mt-16">
          <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-28 pb-12 text-center">
            <p className="text-xs sm:text-sm uppercase tracking-[0.12em] leading-relaxed text-zinc-200">
              Nethawk deploys certified crews, enterprise UAS platforms and SkyGrid mission software to deliver
              surveillance, mapping and inspection as a managed service. We fly, you get the results — without owning
              or operating the fleet.
            </p>
          </div>
          <div className="relative h-[280px] sm:h-[420px] overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/gallery/wa-vtol-gimbal.jpg')" }} />
            <div className="absolute inset-0 bg-gradient-to-b from-page via-transparent to-page" />
          </div>
        </section>

        {/* Mission panels */}
        {[
          {
            id: 'surveillance',
            title: 'Surveillance Missions',
            text: 'Persistent day and night aerial overwatch for security operations, borders, events and critical assets, with live video streamed straight to your command team.',
            image: '/assets/images/nati/about-hands.jpg',
            right: false,
          },
          {
            id: 'inspection',
            title: 'Inspection & Mapping Missions',
            text: 'Survey-grade mapping and close inspection of pipelines, power lines, substations and sites, delivered as GIS-ready maps, models and defect reports.',
            image: '/assets/images/news/gurara-dam-uav-operators.webp',
            right: true,
          },
        ].map((p) => (
          <section key={p.id} className="photo-surface relative min-h-[520px] sm:min-h-[680px] w-full flex items-center overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${p.image}')` }} />
            <div className={`absolute inset-0 ${p.right ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-page/95 via-page/55 to-transparent`} />
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-2">
              <div className={`max-w-md space-y-4 ${p.right ? 'lg:col-start-2' : ''}`}>
                <h2 className="font-normal text-3xl sm:text-4xl tracking-tight leading-[1.05] text-foreground">{p.title}</h2>
                <p className="text-sm text-copy font-light leading-relaxed">{p.text}</p>
              </div>
            </div>
          </section>
        ))}

        <section id="is6-e" aria-labelledby="is6-e-title" className="bg-[#f4f8fb] text-black scroll-mt-20">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-10 md:grid-cols-[2fr_3fr] md:px-10 lg:px-20 lg:py-16">
            <div>
              <h2 id="is6-e-title" className="font-sans text-3xl font-bold tracking-tight sm:text-5xl">NETHAWK’S IS6-E</h2>
              <p className="mt-6 leading-relaxed">
                The IS6 extends your security system’s reach, providing wider coverage, faster threat verification, and greater situational awareness so your team can detect more, respond sooner, and operate with confidence.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-black/20 pt-7">
                {[
                  ['Max. Range', '—'],
                  ['Mission Endurance', '5 hours'],
                  ['Payload Capacity', '5 kg'],
                  ['Max. Altitude', '—'],
                  ['Max. Speed', '—'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm font-semibold text-neutral-600">{label}</dt>
                    <dd className="mt-2 text-xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <img src="/assets/images/is6-e/front.webp" alt="Front view of the IS6-E aircraft" loading="lazy" className="aspect-[738/377] w-full object-cover" />
              <div className="mt-5 grid grid-cols-4 gap-2 sm:mt-10 sm:gap-5">
                {[
                  ['wing', 'Aircraft wing and rotor'],
                  ['side', 'Side view of the fuselage and camera'],
                  ['tail', 'Tail assembly and rear propeller'],
                  ['controller', 'Handheld controller beside the aircraft'],
                ].map(([name, alt]) => (
                  <img key={name} src={`/assets/images/is6-e/${name}.webp`} alt={alt} loading="lazy" className="aspect-[170/126] w-full object-cover" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services slideshow */}
        <FullBleedSlideshow slides={serviceSlides} label="What we deliver" />

        {/* Capability without the overhead */}
        <section className="photo-surface relative min-h-[620px] sm:min-h-[720px] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/gallery/ops-team-matrice.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-page/95 via-page/70 to-page/20" />
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 py-16">
            <div className="max-w-md space-y-5">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight leading-[1.05] text-foreground">Capability Without the Overhead</h2>
              <p className="text-sm text-copy font-light leading-relaxed">
                Buying, maintaining and crewing a UAS fleet takes time and capital. With Drone as a Service you pay for
                the outcome and draw on Nethawk’s aircraft, crews and software whenever you need them.
              </p>
              <ul className="divide-y divide-white/15 border-y border-white/15">
                {DAS_BENEFITS.map((b) => (
                  <li key={b} className="py-3 text-[11px] uppercase tracking-wider text-zinc-200">{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Final panel */}
        <section className="photo-surface relative min-h-[520px] sm:min-h-[640px] w-full flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/skygrid/skygrid-flight-center-demo.webp')" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-page via-page/50 to-page/10" />
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 pb-16 sm:pb-24">
            <div className="max-w-md space-y-4">
              <h2 className="font-normal text-3xl sm:text-4xl tracking-tight leading-[1.05] text-foreground">Have a Mission in Mind?</h2>
              <p className="text-sm text-copy font-light leading-relaxed">
                Tell us the area, the objective and the timeline. Missions are planned and tracked on SkyGrid, so you see
                exactly what was flown and when.
              </p>
              <div className="flex flex-wrap gap-3">
                <OutlineButton onClick={onOpenContact}>Request a Quote</OutlineButton>
                <OutlineButton onClick={onNavigatePlatforms}>About SkyGrid</OutlineButton>
              </div>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="py-24 sm:py-32 px-6 flex flex-col items-center gap-8 text-center">
          <div className="w-px h-40 bg-gradient-to-b from-transparent via-white/40 to-white/70" />
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted max-w-md leading-relaxed">
            For mission enquiries, contact our operations team at{' '}
            <a href="mailto:info@nethawksolutions.org" className="text-foreground hover:text-accent-bright">info@nethawksolutions.org</a>
          </p>
          <button
            onClick={onNavigateContact}
            className="px-6 py-3 border border-white/70 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground hover:bg-white hover:text-page transition-all"
          >
            Contact Operations
          </button>
        </section>
      </main>

      <Footer {...props} />
    </div>
  );
}
