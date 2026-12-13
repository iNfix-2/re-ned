import { pages, pageHref, routeAliases, NOT_FOUND_META } from '../src/data/routes.js';

const origin = 'https://nethawksolutions.org';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function render(template, meta, url) {
  const title = escape(meta.title);
  const description = escape(meta.description);
  return template
    .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
    .replace(/(<link rel="canonical" href=")[^"]*/, '$1' + url)
    .replace(/(<meta property="og:url" content=")[^"]*/, '$1' + url)
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + title)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + description)
    .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>/, () => '<noscript><h1>' + title + '</h1><p>' + description + '</p></noscript>');
}

export default function routeDocuments() {
  return {
    name: 'static-route-documents',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const template = bundle['index.html'].source;
      const urls = [];
      for (const [id, meta] of Object.entries(pages)) {
        const path = pageHref(id);
        urls.push(origin + path);
        if (id === 'academy' || id === 'home') continue;
        this.emitFile({ type: 'asset', fileName: id + '/index.html', source: render(template, meta, origin + path) });
      }
      for (const [alias, id] of Object.entries(routeAliases)) {
        const path = pageHref(id);
        const source = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page moved | Nethawk Solutions</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${origin + path}">
  <script defer src="/route-redirect.js"></script>
  <noscript><meta http-equiv="refresh" content="0; url=${path}"></noscript>
</head>
<body><p>This page has moved. <a id="destination" href="${path}">Continue to the new page</a>.</p></body>
</html>`;
        this.emitFile({ type: 'asset', fileName: alias + '/index.html', source });
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: render(template, NOT_FOUND_META, origin + '/404.html').replace('index, follow, max-image-preview:large', 'noindex, follow') });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n' });
    },
  };
}
