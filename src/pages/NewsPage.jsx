import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NEWS_ARTICLES } from '../data/tekeverContent';
import { pageHref } from '../navContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';

// Shown in place of a photo that hasn't been added to the site yet
const FALLBACK_IMAGE = '/academy/assets/images/nati-facility-night.jpg';
const withFallback = (e) => {
  if (!e.currentTarget.dataset.fallback) {
    e.currentTarget.dataset.fallback = '1';
    e.currentTarget.src = FALLBACK_IMAGE;
  }
};

// Full newsletter article: white page, narrow reading column, headings and photos, "Explore More" at the end
function ArticlePage({ article, related, onOpenContact }) {
  return (
    <main className="news-article flex-grow bg-page text-copy pt-28 sm:pt-32 pb-20">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8">
        <a
          href={pageHref('news')}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to News</span>
        </a>

        <p className="text-xs font-semibold tracking-wider uppercase text-muted mb-3">{article.category}</p>
        <h1 className="font-normal text-3xl sm:text-[2.6rem] leading-tight text-foreground">{article.title}</h1>
        <p className="mt-4 text-sm text-muted">
          {article.date} <span className="mx-1.5">•</span> {article.body?.length ? article.readTime : 'News brief'}
        </p>

        <img loading="lazy" decoding="async"
          src={article.image}
          alt={article.title}
          onError={withFallback}
          // natural aspect ratio: no cropping or zooming, so wide photos stay sharp
          className="relative left-1/2 w-[calc(100vw-2.5rem)] max-w-[1000px] h-auto -translate-x-1/2 rounded-lg mt-8"
        />

        <div className="mt-8 space-y-5 text-[17px] sm:text-lg leading-7 text-muted">
          <p className="text-xl leading-8 text-zinc-200">{article.summary}</p>
          {(article.body || []).map((block, i) => {
            if (block.type === 'h') return <h2 key={i} className="font-normal text-xl sm:text-2xl text-foreground pt-6">{block.text}</h2>;
            if (block.type === 'list') return (
              <ul key={i} className="list-disc pl-6 space-y-2">
                {block.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            );
            if (block.type === 'img') return (
              <figure key={i} className="pt-4 space-y-2">
                <img src={block.src} alt={block.caption || ''} onError={withFallback} loading="lazy" className="relative left-1/2 w-[calc(100vw-2.5rem)] max-w-[1000px] h-auto -translate-x-1/2 rounded-lg" />
                {block.caption && <figcaption className="text-sm text-muted">{block.caption}</figcaption>}
              </figure>
            );
            if (block.type === 'quote') return (
              <blockquote key={i} className="border-l-4 border-accent pl-5 py-1 my-2">
                <p className="italic text-zinc-200">“{block.text}”</p>
                {block.cite && <cite className="block mt-2 text-sm not-italic font-semibold text-accent-bright">— {block.cite}</cite>}
              </blockquote>
            );
            return <p key={i}>{block.text}</p>;
          })}
        </div>

        <div className="mt-10">
          <button
            onClick={onOpenContact}
            className="px-6 py-3 rounded-full bg-accent hover:bg-blue-600 text-white text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            Contact Nethawk
          </button>
        </div>

        {related.length > 0 && (
          <section className="mt-16 pt-10 border-t border-foreground/15">
            <h2 className="font-normal text-2xl text-foreground mb-6">Explore More</h2>
            <div className="space-y-4">
              {related.map((r) => (
                <a
                  key={r.id}
                  href={pageHref('news/' + r.id)}
                  className="w-full flex gap-4 items-center text-left rounded-lg border border-foreground/15 bg-ink-card hover:bg-accent-wash transition-colors overflow-hidden"
                >
                  <img loading="lazy" decoding="async" src={r.image} alt="" onError={withFallback} className="w-36 sm:w-52 h-28 sm:h-32 object-cover shrink-0" />
                  <div className="py-3 pr-4 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{r.category}</p>
                    <p className="text-sm sm:text-base font-semibold text-foreground leading-snug mt-1 line-clamp-2">{r.title}</p>
                    <p className="text-xs text-muted mt-1">{r.date}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default function NewsPage({
  articleId,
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
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const openArticle = NEWS_ARTICLES.find(article => article.id === articleId);
  // Built from the posts themselves so every filter always has matching articles
  const categories = ['ALL', ...new Set(NEWS_ARTICLES.map((a) => a.category))];
  const labelFor = (cat) => (cat === 'ALL' ? 'All' : cat.toLowerCase().replace(/\b\w/g, (ch) => ch.toUpperCase()).replace(/\bNati\b/, 'NATI').replace(/\bUas\b/, 'UAS'));

  const filteredArticles = selectedCategory === 'ALL'
    ? NEWS_ARTICLES
    : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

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
        activePage="news"
      />

      {openArticle ? (
        <ArticlePage
          article={openArticle}
          related={NEWS_ARTICLES.filter((a) => a.id !== openArticle.id).slice(0, 3)}
          onOpenContact={onOpenContact}
        />
      ) : (
      <main className="news-index flex-grow pt-28 pb-20 space-y-10 sm:space-y-16">
        {/* Header */}
        <section className="px-6 sm:px-12 max-w-[1920px] mx-auto text-left space-y-6">
          <h1 className="font-normal text-4xl sm:text-6xl lg:text-7xl tracking-tight text-foreground">
            In the Media
          </h1>
          <p className="text-copy text-sm sm:text-base lg:text-lg max-w-3xl font-light leading-relaxed">
            Latest announcements, contract awards, technological breakthroughs, and operational milestones from across the globe.
          </p>

          {/* Category Filter Pills */}
          <div role="group" aria-label="Filter news by category" className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full border text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright ${
                  selectedCategory === cat
                    ? 'bg-accent-navy border-accent-navy text-white font-semibold'
                    : 'border-foreground/20 text-copy hover:bg-accent-wash hover:text-foreground'
                }`}
              >
                {labelFor(cat)}
              </button>
            ))}
          </div>
        </section>

        {/* News Cards Grid */}
        <section className="px-6 sm:px-12 max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <a
              key={article.id}
              href={pageHref('news/' + article.id)}
              aria-labelledby={'news-title-' + article.id}
              className="rounded-[36px] bg-card border border-foreground/15 overflow-hidden flex flex-col justify-between group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-bright hover:border-accent-bright/30 hover:bg-accent-wash transition-all duration-500 shadow-2xl hover:-translate-y-1.5"
            >
              <div className="relative aspect-[3/2] min-h-[240px] sm:min-h-[320px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${article.image}'), url('${FALLBACK_IMAGE}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/40" />
              </div>

              <div className="p-5 sm:p-8 space-y-6 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-xs text-muted font-mono">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.body?.length ? article.readTime : 'News brief'}</span>
                  </div>
                  <h2 id={'news-title-' + article.id} className="font-normal text-xl sm:text-2xl text-foreground group-hover:text-accent-bright transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-muted text-xs sm:text-sm font-light leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-foreground/15 flex items-center justify-between">
                  <span className="text-xs text-accent-bright font-medium">{article.body?.length ? 'Read article' : 'Read brief'}</span>
                  <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 border border-white/20 flex items-center justify-center text-foreground transition-all group-hover:scale-110">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </section>
      </main>
      )}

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
