git // Κρατάει την εφαρμογή στο κινητό ώστε να ανοίγει και χωρίς σύνδεση.
// Όταν αλλάζεις αρχεία, άλλαξε τον αριθμό έκδοσης για να ενημερωθούν τα κινητά.
const CACHE = 'diadromi-v32';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './privacy.html', './vendor/sql-wasm.js', './vendor/sql-wasm.wasm', './cardgen.js', './vendor/pdf.min.js', './vendor/pdf.worker.min.js', './vendor/jszip.min.js',
  './fonts/fira-sans-condensed-greek-600-normal.woff2', './fonts/fira-sans-condensed-greek-700-normal.woff2', './fonts/fira-sans-condensed-greek-800-normal.woff2', './fonts/fira-sans-condensed-latin-600-normal.woff2', './fonts/fira-sans-condensed-latin-700-normal.woff2', './fonts/fira-sans-condensed-latin-800-normal.woff2', './fonts/fira-sans-greek-400-normal.woff2', './fonts/fira-sans-greek-500-normal.woff2', './fonts/fira-sans-greek-600-normal.woff2', './fonts/fira-sans-greek-700-normal.woff2', './fonts/fira-sans-latin-400-normal.woff2', './fonts/fira-sans-latin-500-normal.woff2', './fonts/fira-sans-latin-600-normal.woff2', './fonts/fira-sans-latin-700-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Πρώτα δίκτυο (για ενημερώσεις), αλλιώς ό,τι έχει αποθηκευτεί.
    e.respondWith(
      fetch(r).then(res => {
        if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
        return res;
      }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }
  // Οτιδήποτε άλλο (π.χ. η βάση Supabase) πάει κανονικά στο δίκτυο.
});
