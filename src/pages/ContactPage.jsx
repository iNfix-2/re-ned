import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';

// Contact details shown in the info grid. Phone and WhatsApp stay hidden until real numbers are
// filled in here (international format, e.g. '+234 803 123 4567').
const CONTACT_PHONE = '';
const CONTACT_WHATSAPP = '';
const CONTACT_EMAIL = 'info@nethawksolutions.org';
const CONTACT_OFFICE = 'No. 2, The Hub, Industrial Area, Farin Gida, Mando, Kaduna, Nigeria';
const MAP_QUERY = encodeURIComponent('Nethawk Solutions Limited, Mando, Kaduna, Nigeria');
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_LINK_URL = 'https://www.google.com/maps?cid=9368988653971512749';

const digitsOnly = (value) => value.replace(/[^\d]/g, '');

const CONTACT_CHANNELS = [
  CONTACT_PHONE && { title: 'Phone Number', value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, '')}` },
  { title: 'Email Address', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  CONTACT_WHATSAPP && { title: 'WhatsApp', value: CONTACT_WHATSAPP, href: `https://wa.me/${digitsOnly(CONTACT_WHATSAPP)}` },
  { title: 'Our Office', value: CONTACT_OFFICE, href: MAP_LINK_URL },
].filter(Boolean);

export default function ContactPage({
  onNavigateHome,
  onNavigateMissions,
  onNavigateManufacturing,
  onNavigateAcademy,
  onNavigateDefenseTech,
  onNavigatePlatforms,
  onNavigateWhyUs,
  onNavigateAtlas,
  onNavigateSpace,
  onNavigateDigital,
  onNavigateAbout,
  onNavigateNews,
  onNavigateContact,
  onOpenContact
}) {
  return (
    <div className="min-h-screen bg-page text-foreground flex flex-col font-sans selection:bg-accent selection:text-white antialiased">
      <Navbar
        onOpenContact={onOpenContact}
        onNavigateHome={onNavigateHome}
        onNavigateMissions={onNavigateMissions}
        onNavigateManufacturing={onNavigateManufacturing}
        onNavigateAcademy={onNavigateAcademy}
        onNavigateDefenseTech={onNavigateDefenseTech}
        onNavigatePlatforms={onNavigatePlatforms}
        onNavigateWhyUs={onNavigateWhyUs}
        onNavigateAtlas={onNavigateAtlas}
        onNavigateSpace={onNavigateSpace}
        onNavigateDigital={onNavigateDigital}
        onNavigateAbout={onNavigateAbout}
        onNavigateNews={onNavigateNews}
        onNavigateContact={onNavigateContact}
        activePage="contact"
      />

      {/* Page Banner */}
      <section className="photo-surface relative h-[380px] sm:h-[440px] w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-[position:center_34%]"
          style={{ backgroundImage: "url('/assets/images/contact-team.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-page/80 via-page/70 to-page" />

        <div className="relative z-10 text-center space-y-4 pt-16">
          <h1 className="font-normal text-5xl sm:text-7xl tracking-tight text-foreground">Contact Us</h1>
          <nav aria-label="Breadcrumb" className="text-sm text-copy flex items-center justify-center gap-3">
            <button onClick={onNavigateHome} className="hover:text-foreground transition-colors">Home</button>
            <span className="text-zinc-500">/</span>
            <span className="text-foreground">Contact</span>
          </nav>
        </div>
      </section>

      <main className="flex-grow pt-12 sm:pt-20 pb-20 space-y-20 sm:space-y-28">
        {/* Form & Contact Details */}
        <section className="px-6 sm:px-12 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Form Card */}
          <div className="rounded-2xl bg-card border border-white/10 p-8 sm:p-10 shadow-2xl">
            <InquiryForm title="Get In Touch" />
          </div>

          {/* Right: Intro, Channels, Map */}
          <div className="space-y-10">
            <p className="text-copy text-sm sm:text-base font-light leading-relaxed">
              Connect with our mission specialists, defence technical teams, or media relations. Whether you’re planning a UAS deployment, an ATLAS integration, or NATI Academy training, our team is ready to help.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
              {CONTACT_CHANNELS.map(({ title, value, href }) => (
                <div key={title} className="text-center space-y-3">
                  <h3 className="font-medium text-base text-foreground">{title}</h3>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block text-sm text-copy hover:text-accent-bright transition-colors break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-copy">{value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <iframe
                title="Nethawk Solutions Limited office in Kaduna"
                src={MAP_EMBED_URL}
                className="block w-full aspect-[16/9] rounded-2xl border border-accent-wash"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a href={MAP_LINK_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-medium text-foreground underline underline-offset-4">
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* Call To Action Banner */}
        <section className="px-6 sm:px-12 max-w-7xl w-full mx-auto">
          <div className="photo-surface relative rounded-2xl overflow-hidden min-h-[320px] sm:min-h-[380px] flex items-center justify-center text-center px-6">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/assets/images/missions/nethawk-tactical-team.jpg')" }}
            />
            <div className="absolute inset-0 bg-page/70" />

            <div className="photo-glass relative z-10 space-y-5 max-w-2xl">
              <h2 className="font-normal text-3xl sm:text-5xl text-foreground leading-tight">
                Always Ready To Support Your Next Mission
              </h2>
              <button
                onClick={onOpenContact}
                className="px-7 py-3 rounded-full bg-white text-page text-sm font-medium hover:bg-zinc-200 transition-all hover:scale-105 shadow-xl"
              >
                Get Started
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenContact={onOpenContact}
        onNavigateHome={onNavigateHome}
        onNavigateMissions={onNavigateMissions}
        onNavigateManufacturing={onNavigateManufacturing}
        onNavigateAcademy={onNavigateAcademy}
        onNavigateDefenseTech={onNavigateDefenseTech}
      />
    </div>
  );
}
