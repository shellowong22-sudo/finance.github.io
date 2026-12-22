/* 離線快取：頁面優先取最新版（4 秒沒響應就用快取），圖標等靜態檔案優先用快取 */
const CACHE = 'hkfe90-folio-c906012625';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './course/sentence-order.js?v=c906012625',
  './course/sentence-order.css?v=c904912616',
  './course/role-main.json?v=c905912624',
  './course/role-study.json?v=c904712616',
  './course/depth.js?v=c900912602',
  './course/practice.js',
  './course/study-layout.js?v=c902712611',
  './course/study.js?v=c905712622',
  './course/companion.js?v=c903412612',
  './course/companion.css?v=c903012612',
  './course/handouts/exercises.json',
  './course/handouts/hull-index.json',
  './course/handouts/hull-text.json',
  './course/handouts/hull-reader.json',
  './course/pdfjs/pdf.js',
  './course/pdfjs/pdf.worker.js',
  './course/handouts/catalog.json',
  './course/study.css?v=c902712611',
  './course/feedback.js?v=c903112612',
  './course/vocabulary.js',
  './course/sequence.js?v=c905112617',
  './course/recall.js?v=c905312620',
  './course/briefings.js?v=c905112617',
  './course/fieldwork.js?v=c905712622',
  './course/discovery.js?v=c905112617',
  './course/term-examples.js?v=c905112617',
  './course/lexicon-data.js?v=c905912624',
  './course/lexicon-examples.js?v=c905912624',
  './course/lexicon-examples-LICENSE.txt?v=c905712622',
  './course/lexicon.js?v=c905312620',
  './course/word-usage.js?v=c905912624',
  './course/memory.js?v=c905712622',
  './course/read-focus.js?v=c904712616',
  './course/profile.css?v=c903512612',
  './course/read-focus.css?v=c903412612',
  './course/grammar-lab.js?v=c905112617',
  './course/learning.css?v=c905712622',
  './course/lexicon-LICENSE.txt',
  './course/transfer-foundation.js',
  './course/transfer-intermediate.js',
  './course/transfer-advanced.js?v=c901312602',
  './course/book-cases-foundation.js',
  './course/book-cases-markets.js',
  './course/book-cases-professional.js',
  './course/book-case-english-foundation.js',
  './course/book-case-english-markets.js',
  './course/book-case-english-practice.js',
  './course/book-expansion-markets.js',
  './course/book-expansion-institutions.js',
  './course/book-expansion-practice.js',
  './course/book-expansion-specialist.js',
  './course/book-expansion-controls.js?v=c901912603',
  './course/book-visuals-markets.js',
  './course/book-visuals-practice.js',
  './course/book-visuals.js?v=c901912603',
  './course/book-deep-bonds.js?v=c902412607',
  './course/book-deep-tvm.js?v=c902412607',
  './course/book-deep-statements.js?v=c902412607',
  './course/book-deep-valuation.js?v=c902412607',
  './course/book-deep-futures.js?v=c902412607',
  './course/book-deep-options.js?v=c902412607',
  './course/book-deep-credit.js?v=c902412607',
  './course/book-deep-wealth.js?v=c902412607',
  './course/book-deep-risk.js?v=c902412607',
  './course/book-deep-regulation.js?v=c902412607',
  './course/book-deep-hkstocks.js?v=c902412607',
  './course/book-deep-hkd.js?v=c902412607',
  './course/book-deep-common.js?v=c902412607',
  './course/book-visuals.css',
  './course/book-desk.js?v=c903812613',
  './course/book-atlas-data.js?v=c904212613',
  './course/atlas-notes.js?v=c904212613',
  './course/book-atlas.js?v=c905712622',
  './course/folio.js?v=c905012616',
  './course/study4.js?v=c905112617',
  './course/learn-open/catalog.json',
  './course/learn-open/roles.json',
  './course/study4.css?v=c905012616',
  './course/seminar.js?v=c904312616',
  './course/seminar.css?v=c904312616',
  './course/atlas-methods.js?v=c904312616',
  './course/desk-figures.js?v=c904112613',
  './course/atlas-lessons.js?v=c904112613',
  './course/folio-counts.js?v=c904112613',
  './course/folio.css?v=c904212613',
  './course/book-atlas.css?v=c903912613',
  './course/book-markets-study.js?v=c903812613',
  './course/book-markets-study.css?v=c903812613',
  './course/book-desk.css?v=c903712613',
  './usage/styles.css?v=c905912624', './usage/prepositions.js', './usage/content.js?v=c900912602', './usage/drills.js?v=c905912624', './usage/app.js?v=c905912624'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map(path=>
    path==='./'||path==='./index.html'?new Request(new URL(path,self.location.href),{cache:'no-cache'}):path
  ))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hkfe90-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromNetwork(req, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req,{cache:'no-cache'}).then((res) => { clearTimeout(t); res && res.ok ? resolve(res) : reject(new Error('bad')); }, (err) => { clearTimeout(t); reject(err); });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.searchParams.has('check')) return;
  const isPage = (req.mode === 'navigate' && !url.pathname.endsWith('.pdf')) || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  if (isPage) {
    e.respondWith(
      fromNetwork(req, url.searchParams.has('refresh') ? 20000 : 4000)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html').then((m) => m || caches.match('./')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((m) => m || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
