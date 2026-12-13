import { SERVICE_PAGES } from './services.js';
import { NEWS_ARTICLES } from './tekeverContent.js';

const SITE_NAME = 'Nethawk Solutions';
const DEFAULT_DESCRIPTION =
  'Nethawk Solutions delivers integrated digital, engineering, automation, security and defence technology across Africa: UAV systems, Drone as a Service, SkyGrid mission software and NATI aviation training.';

// Metadata shared by the client and the static HTML build.
const PAGE_DETAILS = {
  'why-us': {
    aliases: ['about', 'atlas'],
    title: `Why Nethawk | ${SITE_NAME}`,
    description: 'Why armed forces, agencies and enterprises choose Nethawk: we design, build, fly and support our own unmanned systems, with the full value chain under one roof.',
  },
  platforms: {
    // AR3 / AR5 / ARX pages were retired; old links land on Platforms
    aliases: ['ar3', 'ar5', 'arx', 'platforms/ar3', 'platforms/ar5', 'platforms/arx'],
    title: `SkyGrid & Affenas Platforms | ${SITE_NAME}`,
    description: 'SkyGrid Command Centre, SkyGrid GCS, fleet management, performance analysis and Affenas secure intelligence communication for UAV and military operations.',
  },
  missions: {
    title: `Missions | ${SITE_NAME}`,
    description: 'Critical infrastructure surveillance, combat ISR, search and rescue and electronic warfare missions delivered by Nethawk unmanned systems.',
  },
  news: {
    aliases: ['media'],
    title: `News & Media | ${SITE_NAME}`,
    description: 'The latest news, partnerships and deployments from Nethawk Solutions and the Nethawk Aviation Training Institute.',
  },
  contact: {
    title: `Contact Us | ${SITE_NAME}`,
    description: 'Contact Nethawk Solutions in Kaduna, Nigeria for UAV operations, defence technology, SkyGrid software or NATI training enquiries.',
  },
  manufacturing: {
    aliases: ['labs', 'labs-research'],
    title: `Nethawk Labs & Research | ${SITE_NAME}`,
    description: 'Nethawk Labs designs, builds and qualifies UAV airframes, avionics and payloads in-house, from composite fabrication to flight testing.',
  },
  academy: {
    title: `NATI Academy | ${SITE_NAME}`,
    description: 'The Nethawk Aviation Training Institute trains certified UAS pilots, operators and technicians for Nigeria and across Africa.',
  },
  'defense-tech': {
    aliases: ['defence-tech', 'defence', 'defense'],
    title: `Defence Technology | ${SITE_NAME}`,
    description: 'Military-grade software, AI for defence, autonomous military vehicles and UAV systems for armed forces and security agencies.',
  },
  blog: {
    title: `Blog & Insights | ${SITE_NAME}`,
    description: 'Insights on unmanned systems, defence technology and aviation training from the Nethawk team.',
  },
  das: {
    aliases: ['drone-as-a-service'],
    title: `Drone as a Service | ${SITE_NAME}`,
    description: 'Aerial capability on demand: certified crews fly surveillance, mapping, inspection and emergency-response missions so you get the results without owning a fleet.',
  },
  gallery: {
    title: `Gallery | ${SITE_NAME}`,
    description: 'Photos from Nethawk field operations, labs, training and events.',
  },
  careers: {
    title: `Careers | ${SITE_NAME}`,
    description: 'Join Nethawk Solutions: open roles in UAV operations, engineering, software and defence technology, plus graduate and apprenticeship programmes.',
  },
};

const HOME_META = { title: `${SITE_NAME} | Securing Africa with UAV, Defence & Digital Technology`, description: DEFAULT_DESCRIPTION };
export const NOT_FOUND_META = { title: `Page not found | ${SITE_NAME}`, description: DEFAULT_DESCRIPTION };


export const POLICY_TITLES = { privacy: 'Privacy Policy', terms: 'Terms of Service', security: 'Security Standards' };
export const pages = {
  home: HOME_META,
  ...PAGE_DETAILS,
  ...Object.fromEntries(Object.entries(SERVICE_PAGES).map(([id, service]) => [
    'services/' + id, { title: service.title + ' | ' + SITE_NAME, description: service.intro },
  ])),
  ...Object.fromEntries(NEWS_ARTICLES.map(article => [
    'news/' + article.id, { title: article.title + ' | ' + SITE_NAME, description: article.summary },
  ])),
  ...Object.fromEntries(Object.entries(POLICY_TITLES).map(([id, title]) => [
    id, { title: title + ' | ' + SITE_NAME, description: title + ' for the Nethawk Solutions website.' },
  ])),
};

export const pageHref = page => page === 'home' ? '/' : page === 'not-found' ? '/404.html' : '/' + page + '/';

export const routeAliases = Object.fromEntries(Object.entries(PAGE_DETAILS).flatMap(([id, page]) =>
  (page.aliases || []).map(alias => [alias, id])
));

export function resolvePage(path) {
  const id = path.toLowerCase().replace(/\/index\.html$/, '/').replace(/^\/+|\/+$/g, '') || 'home';
  if (Object.hasOwn(pages, id)) return id;
  return Object.hasOwn(routeAliases, id) ? routeAliases[id] : 'not-found';
}
