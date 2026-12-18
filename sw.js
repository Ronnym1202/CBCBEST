// ============================================
// CBC BEST — Service Worker (sw.js)
// Ronny Mwenda (Ronny Best) · cbcbest.netlify.app
// Strategy: instant from cache, refreshed quietly in the background
// ============================================

// ⚠️ Change this number every time you update site files (v6, v7 ...)
const CACHE_NAME = 'cbcbest-v18';
const OFFLINE_PAGE = '/404.html';

// Pages and files to pre-cache on install
// (admin pages are NOT cached on purpose)
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/pathways.html',
  '/subjects-skills.html',
  '/assessment-tools.html',
  '/learning-outcomes.html',
  '/teacher-requirements.html',
  '/mathematics-computer-science.html',
  '/resources.html',
  '/past-papers-revision.html',
  '/teacher-toolkit.html',
  '/quizzes.html',
  '/papers-addon.js',
  '/exam-paper.js',
  '/install-app.js',
  '/premium-banner.js',
  '/answers-gate.js',
  '/site-extras.js',
  '/member-dashboard.js',
  '/papers-data.js',
  '/papers-bank.js',
  '/kicd-data.js',
  '/auto-claim.js',
  '/account-upgrade.js',
  '/mobile.css',
  '/tools.html',
  '/paper-library.html',
  '/pathway-finder.html',
  '/premium.html',
  '/premium-library.html',
  '/account.html',
  '/forums.html',
  '/faq.html',
  '/blog.html',
  '/about-contact.html',
  '/privacy-policy.html',
  '/terms-of-use.html',
  '/404.html',
  '/resources.css',
  '/resources.js',
  '/quiz-data.js',
  '/accessibility.js',
  '/site-header.js',
  '/cbc-premium.js',
  '/cookie-consent.js',
  '/manifest.json',
  '/images/icon-192.png',
  '/images/icon-512.png',
  '/images/icon-maskable-192.png',
  '/images/icon-maskable-512.png'
];

// ── INSTALL: pre-cache (one missing file no longer breaks everything) ──
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(PRECACHE_URLS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: remove old caches ──
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
      // Show visitors the newest version straight away: reload any open page once, so nobody is stuck on an old copy
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => Promise.all(cs.map(c => { try { return c.navigate(c.url); } catch (e) { return null; } })))
  );
});

// ── FETCH ──
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests from our own site
  if (request.method !== 'GET') return;
  if (url.origin !== self.location.origin) return;

  // Never cache admin pages
  if (/\/(admin|resource-admin|premium-admin)\.html$/.test(url.pathname)) return;

  // Pages, scripts, styles and data: NETWORK FIRST so every visitor (phone or computer)
  // gets the newest version instantly; the saved copy is only used when offline or slow.
  const fresh = ['document', 'script', 'style'].includes(request.destination) || /\.(json|html|js|css)$/.test(url.pathname) || url.pathname === '/';

  if (fresh) {
    event.respondWith(
      new Promise(resolve => {
        let done = false;
        const fallback = () => caches.match(request).then(c => c || (request.destination === 'document' ? caches.match(OFFLINE_PAGE) : new Response('', { status: 408 })));
        // wait long enough on slow phone networks so visitors get the NEW page, not the saved old one
        const timer = setTimeout(() => { if (!done) fallback().then(r => { if (!done) { done = true; resolve(r); } }); }, request.destination === 'document' ? 15000 : 9000);
        fetch(request, { cache: 'no-cache' }).then(res => {
          if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(request, copy)); }
          if (!done || (res && res.status === 200)) { clearTimeout(timer); if (!done) { done = true; resolve(res); } }
        }).catch(() => { clearTimeout(timer); if (!done) { done = true; fallback().then(resolve); } });
      })
    );
    return;
  }

  // Images, fonts etc: instant from cache, refreshed on a miss
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request)
      .then(res => {
        if (!res || res.status !== 200) return res;
        const copy = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        return res;
      })
      .catch(() => new Response('', { status: 408 })))
  );
});


// ── PUSH: phone alerts that arrive even when the site is closed ──
self.addEventListener('push', event => {
  let d = {};
  try { const p = event.data ? event.data.json() : {}; d = p.data || p.notification || p; } catch (e) {}
  const title = d.title || 'CBC Best';
  event.waitUntil(self.registration.showNotification(title, {
    body: d.body || 'Something new on CBC Best', icon: '/images/icon-192.png', badge: '/images/icon-192.png',
    data: { link: d.link || 'index.html' }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const link = (event.notification.data && event.notification.data.link) || 'index.html';
  const url = new URL(link, self.location.origin).href;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.split('#')[0] === url.split('#')[0] && 'focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
