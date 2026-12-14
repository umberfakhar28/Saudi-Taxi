// GTS Admin app shell (Dec 2026). Registered from the admin portal only,
// with scope /admin/, so it never sees a request from the public site.
//
// It keeps exactly one thing offline: a small "You are offline" page and
// its icon. Nothing else is cached, ever: no API responses, no customer
// data, no invoices or PDFs, no admin pages. Every request goes to the
// network as if this worker were not here; only a page navigation that
// fails outright (no connection) is answered with the offline page.
//
// Push notifications stay with /admin-push-sw.js, which is untouched.

const CACHE = 'gts-admin-shell-v1';
const SHELL = ['/admin-offline.html', '/icons/admin-192.png'];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gts-admin-') && k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    // Only top-level page loads inside the admin. Everything else (data,
    // API, files, scripts) is not touched and goes straight to the network.
    if (req.mode !== 'navigate' || req.method !== 'GET') return;
    event.respondWith(
        fetch(req).catch(() => caches.match('/admin-offline.html').then((r) => r || Response.error())),
    );
});
