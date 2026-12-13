import React from 'react';
import { useNavHandlers, pageHref } from '../navContext';
import NavLink from './NavLink';
import { VALUES_LIST, VISION_TEXT, MISSION_TEXT, HEAD_OFFICE } from '../data/tekeverContent';

// Registered company name and CAC registration number shown in the copyright line.
// Fill in RC_NUMBER (and the entity type, e.g. 'Nethawk Solutions Ltd') once confirmed; the RC part stays hidden while empty.
const LEGAL_NAME = 'Nethawk Solutions';
const RC_NUMBER = '';
const SHOW_FOOTER_STATEMENTS = false;

export default function Footer(props) {
  const {
    onOpenContact,
    onOpenPolicy,
    onNavigateHome,
    onNavigateMissions,
    onNavigateManufacturing,
    onNavigateWhyUs,
    onNavigateNews,
    onNavigateContact,
    onNavigateDAS,
    onNavigateGallery,
    onNavigateBlog,
    onNavigateCareers
  } = useNavHandlers(props);
  return (
    <footer className="site-footer brand-panel bg-page text-foreground font-sans text-xs relative overflow-hidden atmos border-t border-accent-wash pt-14 pb-8 sm:pt-20 sm:pb-12">
      
      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Top Section: Logo + Link Columns */}
        <div className="space-y-8 sm:space-y-10 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-10">
          
          {/* Brand Logo & Tagline */}
          <div className="lg:col-span-2 space-y-3">
            <NavLink 
              href={pageHref('home')} 
              onNavigate={onNavigateHome}
              className="text-left focus:outline-none block"
            >
              <img loading="lazy" decoding="async" 
                src="/assets/images/logo/nethawk-logo-white.png"
                alt="NETHAWK SOLUTIONS" 
                className="h-9 sm:h-10 w-auto object-contain mb-1"
              />
            </NavLink>
            <p className="text-xs text-muted leading-relaxed max-w-sm">
              Delivering integrated digital, engineering, automation, security, and defence technology capabilities.
            </p>
          </div>

          {/* Link columns with values on their own row at mobile widths */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-6 lg:gap-8 lg:col-span-3">
            {/* What we do */}
            <div className="space-y-3">
              <h4 className="text-foreground font-sans text-[13px] font-bold uppercase tracking-wider">
                What We Do
              </h4>
              <ul className="space-y-2 text-xs leading-snug sm:leading-relaxed">
                <li><NavLink href={pageHref('why-us')} onNavigate={onNavigateWhyUs || onNavigateHome} className="hover:text-foreground transition-colors text-left block">Why Us</NavLink></li>
                <li><NavLink href={pageHref('das')} onNavigate={onNavigateDAS} className="hover:text-foreground transition-colors text-left block">Drone as a Service</NavLink></li>
                <li><a href="https://skygridinc.live" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors text-left block">Skygrid Intelligence</a></li>
                <li><NavLink href={pageHref('missions')} onNavigate={onNavigateMissions} className="hover:text-foreground transition-colors text-left block">Missions</NavLink></li>
                <li><NavLink href={pageHref('manufacturing')} onNavigate={onNavigateManufacturing || onNavigateHome} className="hover:text-foreground transition-colors text-left block">Labs &amp; Research</NavLink></li>
              </ul>
            </div>

            {/* Corporate */}
            <div className="space-y-3">
              <h4 className="text-foreground font-sans text-[13px] font-bold uppercase tracking-wider">
                Corporate
              </h4>
              <ul className="space-y-2 text-xs leading-snug sm:leading-relaxed">
                <li><NavLink href={pageHref('why-us')} onNavigate={onNavigateWhyUs || onNavigateHome} className="hover:text-foreground transition-colors text-left block">About Nethawk</NavLink></li>
                <li><NavLink href={pageHref('manufacturing')} onNavigate={onNavigateManufacturing} className="hover:text-foreground transition-colors text-left block">Labs &amp; Research</NavLink></li>
                <li><a href="/academy/index.html" className="hover:text-foreground transition-colors text-left block font-medium text-accent-bright">NATI Academy Hub</a></li>
                <li><a href="/academy/index.html#course-architecture" className="hover:text-foreground transition-colors text-left block">Academy Programmes</a></li>
                <li><NavLink href={pageHref('careers')} onNavigate={onNavigateCareers} className="hover:text-foreground transition-colors text-left block">Careers</NavLink></li>
                <li><NavLink href={pageHref('news')} onNavigate={onNavigateNews || onNavigateHome} className="hover:text-foreground transition-colors text-left block">News</NavLink></li>
                <li><NavLink href={pageHref('blog')} onNavigate={onNavigateBlog} className="hover:text-foreground transition-colors text-left block">Blog &amp; Insights</NavLink></li>
                <li><NavLink href={pageHref('gallery')} onNavigate={onNavigateGallery} className="hover:text-foreground transition-colors text-left block">Gallery</NavLink></li>
                <li><NavLink href={pageHref('contact')} onNavigate={onNavigateContact || onOpenContact} className="hover:text-foreground transition-colors text-left block">How to Reach Us</NavLink></li>
              </ul>
            </div>

            {/* Values & Standards */}
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <h4 className="text-foreground font-sans text-[13px] font-bold uppercase tracking-wider">
                Our Values: LIFE
              </h4>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:block sm:space-y-2 text-xs leading-snug sm:leading-relaxed">
                {VALUES_LIST.map((v) => (
                  <li key={v.name} className="text-copy font-medium"><span className="text-accent-bright font-bold">{v.name[0]}</span>{v.name.slice(1)}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Middle Section: Contact, Vision & Mission Statements */}
        <div className={`footer-contact border-t border-white/5 pt-8 sm:pt-12 text-[11px] leading-relaxed ${SHOW_FOOTER_STATEMENTS ? 'grid gap-8 sm:grid-cols-2 lg:grid-cols-3' : ''}`}>
          
          {/* Contact */}
          <div className="space-y-1">
            <h5 className="text-foreground font-bold uppercase tracking-wider mb-2">Get In Touch</h5>
            <div><a href="mailto:info@nethawksolutions.org" className="hover:text-foreground transition-colors">info@nethawksolutions.org</a></div>
            <div><a href="mailto:contact@nethawksolutions.org" className="hover:text-foreground transition-colors">contact@nethawksolutions.org</a></div>
            <p className="pt-2 text-muted">{HEAD_OFFICE}</p>
          </div>

          {SHOW_FOOTER_STATEMENTS && (
            <>
              {/* Vision */}
              <div className="space-y-1">
                <h5 className="text-foreground font-bold uppercase tracking-wider mb-2">Our Vision</h5>
                <p className="text-muted">{VISION_TEXT}</p>
              </div>

              {/* Mission */}
              <div className="space-y-1">
                <h5 className="text-foreground font-bold uppercase tracking-wider mb-2">Our Mission</h5>
                <p className="text-muted">{MISSION_TEXT}</p>
              </div>
            </>
          )}

        </div>

        {/* Legal Row */}
        <div className="footer-legal border-t border-white/5 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-[11px] text-muted">
          <div>
            &copy; {new Date().getFullYear()} {LEGAL_NAME}{RC_NUMBER && <>, RC {RC_NUMBER}</>}. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 sm:mt-0">
            <NavLink onNavigate={() => onOpenPolicy('privacy')} href={pageHref('privacy')} className="hover:text-foreground transition-colors">Privacy Policy</NavLink>
            <NavLink onNavigate={() => onOpenPolicy('terms')} href={pageHref('terms')} className="hover:text-foreground transition-colors">Terms of Service</NavLink>
            <NavLink onNavigate={() => onOpenPolicy('security')} href={pageHref('security')} className="hover:text-foreground transition-colors">Security Standards</NavLink>
          </div>
        </div>

      </div>

      {/* Giant faint "NETHAWK" watermark, stretched edge to edge at every screen width
          (textLength pins it to the full SVG width; letter spacing absorbs font differences) */}
      <div className="w-full select-none pointer-events-none mt-8 sm:mt-12 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1000 134" className="block w-full h-auto text-foreground/[0.08]">
          <text
            x="0"
            y="128"
            textLength="1000"
            lengthAdjust="spacing"
            fontSize="176"
            fontWeight="700"
            fill="currentColor"
            className="font-sans"
          >
            NETHAWK
          </text>
        </svg>
      </div>

    </footer>
  );
}
