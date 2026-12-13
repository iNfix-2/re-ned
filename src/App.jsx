import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HorizonHero from './components/HorizonHero';
import PartnerCarousel from './components/PartnerCarousel';
import Hero from './components/Hero';
import MissionBanner from './components/MissionBanner';
import AtlasSection from './components/AtlasSection';
import NewsSection from './components/NewsSection';
import { LabsFeature, AcademyFeature } from './components/HomeSections';
import ContactModal from './components/ContactModal';
import GalleryModal from './components/GalleryModal';
import PolicyModal from './components/PolicyModal';
import Footer from './components/Footer';
import NotFoundPage from './pages/NotFoundPage';
import ServicePage from './pages/ServicePage';
import { NavContext, pageHref } from './navContext';

import { pages, resolvePage, POLICY_TITLES, NOT_FOUND_META } from './data/routes';

const components = {
  'why-us': lazy(() => import('./pages/WhyUsPage')),
  platforms: lazy(() => import('./pages/PlatformsPage')),
  missions: lazy(() => import('./pages/MissionsPage')),
  news: lazy(() => import('./pages/NewsPage')),
  contact: lazy(() => import('./pages/ContactPage')),
  manufacturing: lazy(() => import('./pages/ManufacturingPage')),
  academy: lazy(() => import('./pages/AcademyPage')),
  'defense-tech': lazy(() => import('./pages/DefenseTechPage')),
  blog: lazy(() => import('./pages/BlogPage')),
  das: lazy(() => import('./pages/DASPage')),
  gallery: lazy(() => import('./pages/GalleryPage')),
  careers: lazy(() => import('./pages/CareersPage')),
};

function setMetaTag(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

// Placeholder while a page's code chunk downloads (matches the site background, no layout jump)
const PageFallback = () => <div className="min-h-screen bg-page" />;

export default function App() {
  const route = resolvePage(location.pathname);
  const directPolicy = Object.hasOwn(POLICY_TITLES, route);
  const currentPage = directPolicy ? 'home' : route.startsWith('news/') ? 'news' : route;
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [policyType, setPolicyType] = useState(directPolicy ? route : null);

  useEffect(() => {
    const meta = pages[route] || NOT_FOUND_META;
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    const canonical = new URL(pageHref(route), 'https://nethawksolutions.org').href;
    document.querySelector('link[rel="canonical"]').href = canonical;
    setMetaTag('property', 'og:url', canonical);
  }, [route]);

  const navigateTo = page => window.location.assign(pageHref(page));
  const openPolicy = (type = 'privacy') => setPolicyType(type);
  const closePolicy = () => {
    if (directPolicy) window.location.replace('/');
    else setPolicyType(null);
  };

  const navProps = {
    onNavigateHome: () => navigateTo('home'),
    onNavigateWhyUs: () => navigateTo('why-us'),
    onNavigatePlatforms: () => navigateTo('platforms'),
    onNavigateMissions: () => navigateTo('missions'),
    onNavigateAtlas: () => navigateTo('why-us'),
    onNavigateAbout: () => navigateTo('why-us'),
    onNavigateNews: () => navigateTo('news'),
    onNavigateContact: () => navigateTo('contact'),
    onNavigateLabs: () => navigateTo('manufacturing'),
    onNavigateManufacturing: () => navigateTo('manufacturing'),
    onNavigateAcademy: () => { window.location.href = '/academy/index.html'; },
    onNavigateDefenseTech: () => navigateTo('defense-tech'),
    onOpenContact: () => setContactModalOpen(true),
    onOpenPolicy: openPolicy,
    onOpenGallery: () => setGalleryOpen(true),
    onNavigateBlog: () => navigateTo('blog'),
    onNavigateDAS: () => navigateTo('das'),
    onNavigateGallery: () => navigateTo('gallery'),
    onNavigateCareers: () => navigateTo('careers'),
    onNavigateService: (id) => navigateTo(`services/${id}`),
    // Affenas has no standalone page; open Platforms and bring its section into view once rendered
    onNavigateAffenas: () => {
      if (currentPage === 'platforms') {
        document.getElementById('affenas')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      window.location.assign('/platforms/#affenas');
    }
  };

  const PageComponent = components[currentPage];

  return (
    <NavContext.Provider value={navProps}>
    <div className="min-h-screen bg-page text-foreground flex flex-col font-sans selection:bg-accent selection:text-white antialiased overflow-x-clip">
      <Suspense fallback={<PageFallback />}>
        {PageComponent && <PageComponent articleId={route.startsWith('news/') ? route.slice(5) : null} {...navProps} />}

        {/* Service pages (ISR, Long-Range Mapping, Corridor Inspections) */}
        {currentPage.startsWith('services/') && (
          <ServicePage key={currentPage} serviceId={currentPage.slice('services/'.length)} {...navProps} />
        )}
      </Suspense>

      {currentPage === 'not-found' && <NotFoundPage />}

      {/* Home landing page */}
      {currentPage === 'home' && (
        <>
          <Navbar activePage="home" />

          <main className="flex-grow">
            <HorizonHero />
            <PartnerCarousel />
            <Hero />
            <LabsFeature />
            <MissionBanner onNavigateMissions={() => navigateTo('missions')} />
            <AcademyFeature />
            <AtlasSection />
            <NewsSection />
          </main>

          <Footer />
        </>
      )}

      {/* Briefing / Brochure Request Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Field Operations Gallery Modal */}
      <GalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onOpenContact={() => setContactModalOpen(true)}
      />

      {/* Policy Modal */}
      <PolicyModal
        isOpen={policyType !== null}
        type={policyType || 'privacy'}
        onClose={closePolicy}
      />
    </div>
    </NavContext.Provider>
  );
}
