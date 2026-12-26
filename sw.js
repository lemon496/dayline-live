const ROOT = self.registration.scope;
const PREFIX = 'dayline-pwa:' + new URL(ROOT).pathname + ':';
const CACHE_NAME = PREFIX + '7321d87-1798289657502';
const SHELL = ["./index.html","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest","./assets/ambienceWorker-CUzI2CmG.js","./assets/browser-6qQErBOI.js","./assets/flow-orb-reference.svg","./assets/grove-phone.webp","./assets/grove-summer.webp","./assets/index-BdX4_C1A.css","./assets/index-DHvTZJvt.js","./assets/launch-1640x2360-dark.png","./assets/launch-1640x2360-light.png","./assets/launch-1668x2388-dark.png","./assets/launch-1668x2388-light.png","./assets/launch-1668x2420-dark.png","./assets/launch-1668x2420-light.png","./assets/launch-2360x1640-dark.png","./assets/launch-2360x1640-light.png","./assets/launch-2388x1668-dark.png","./assets/launch-2388x1668-light.png","./assets/launch-2420x1668-dark.png","./assets/launch-2420x1668-light.png","./assets/library-autumn.webp","./assets/library-phone.webp"];
const INTEGRITY = {"./index.html":"sha256-dfvI+XA8jAurvDj9pDM4+Du1Tu/HVaZ2De1ns+oBaSE=","./apple-touch-icon.png":"sha256-vFIh9pbwB4t6T/10AxKE7R0FIWimgzn2Gpf6oUCzRNk=","./icon-192.png":"sha256-9w0UG2yyIiO2i/NylKEYKurb5MlxDQvPbrdspbExtpo=","./icon-512.png":"sha256-0QmzSV6sS9o4WRXiXPcfetf38k/pX0E2DJ9X9YuF1+c=","./icon.svg":"sha256-RfdAVAPNcN+xtzScjLKmG3gebYvOJBFctS2/TpdUvbY=","./manifest.webmanifest":"sha256-iQs+9emC2d8ameficheBONOEevyZ5e5Bq4FjUFTs2+U=","./assets/ambienceWorker-CUzI2CmG.js":"sha256-EXSgMSx2iR6s3lGunnUMtMYP/wCu+BBZSilWuBAslwU=","./assets/browser-6qQErBOI.js":"sha256-pLztptqiuq6xGMBmURU8Cie2/mKVCpSx8/Mrgtl2CFs=","./assets/flow-orb-reference.svg":"sha256-Vtjhpi+EU+vBDLA0n8C2TFztH7QeVcA6eeQ3NUR8c5M=","./assets/grove-phone.webp":"sha256-gzpwfiaszZPgXtjYyZmf1GtnasuYDEWSU/1WO4LhEsU=","./assets/grove-summer.webp":"sha256-I0GqggxVipA6TjubvRW43MesHV/Xgda4/UuIjtg/Ri0=","./assets/index-BdX4_C1A.css":"sha256-6tfEDzS6Fq9aEsAZG7tFB4LyLDdOrWZSN2wf4gGRbtk=","./assets/index-DHvTZJvt.js":"sha256-lj80+KzUEEl6qmI0vWUS67n47K3bPvss50ZRYc+gvxc=","./assets/launch-1640x2360-dark.png":"sha256-OsWVeu2cZY+TiX2kUROSCeYDiU6j273u9zyRf9vj80o=","./assets/launch-1640x2360-light.png":"sha256-0fi+8xsibqRrEvRczxJu8TbG1tn0W+kIs/Ttq1G50Ic=","./assets/launch-1668x2388-dark.png":"sha256-ZHwGLu4fP2fWUXIi2RQAU3hwOWDhccKCjwTeZ31tIk0=","./assets/launch-1668x2388-light.png":"sha256-UbjuavYb2k+Z+zrVCoamVW5Gi2Q6ROQY7fa7fJO0p8c=","./assets/launch-1668x2420-dark.png":"sha256-Bhh6LQzxUAO4jJoLDJ14tQ6vw96AAwD4D+9d0gDCs00=","./assets/launch-1668x2420-light.png":"sha256-rRzscOnIC3pQPZjQiCyMJWJi3I1654tuFO6hPVzdM4A=","./assets/launch-2360x1640-dark.png":"sha256-tqAxDO6d1jhU9CsWfdphYHJ558a65V/DRbKHnInL9D4=","./assets/launch-2360x1640-light.png":"sha256-KchSP7ZfTAWnxwNtrlg5uzYs7ZDIcHtQSTW9P4vHFuc=","./assets/launch-2388x1668-dark.png":"sha256-iqghZp37rm8iNyXp7Zdgkd/na0oK4X95xDmx1MqyeLs=","./assets/launch-2388x1668-light.png":"sha256-Tj6s+aOib7ZNRFuhAsH53ZYat668/Ce5TiWEO2c+7HU=","./assets/launch-2420x1668-dark.png":"sha256-aBQznKLRpj6fq0octQmeBYkHbkhqtLQEPh45ox+XZSI=","./assets/launch-2420x1668-light.png":"sha256-a79Q1hQaaUUf+2MwrBuk18UZ21D9bItBZqIhjGWvHTg=","./assets/library-autumn.webp":"sha256-YCS1BUiBrqYU+aBXdlhEMrDp1/aWkELaup/xt/wsTA4=","./assets/library-phone.webp":"sha256-A17wH5HuI7vqy581WOs661WzUib7ANCZMDkiyrSq2OU="};
const index = new URL('./index.html', ROOT).href;
const named = new Set(SHELL.map(path => new URL(path, ROOT).href));

// Reuse only public shell bytes verified against this release's manifest.
// The previous worker keeps serving the old complete shell until activation.
async function reuse(cache, path) {
  if (path === './index.html' || !INTEGRITY[path] || !caches.match) return false;
  try {
    const url = new URL(path, ROOT).href;
    const hit = await caches.match(url);
    if (!hit || !hit.ok || hit.type !== 'basic' || hit.redirected) return false;
    const digest = await crypto.subtle.digest('SHA-256', await hit.clone().arrayBuffer());
    if ('sha256-' + btoa(String.fromCharCode(...new Uint8Array(digest))) !== INTEGRITY[path]) return false;
    await cache.put(url, hit);
    return true;
  } catch { return false; }
}

self.addEventListener('message', event => {
  if (event.data === 'dayline-version' && event.source) {
    event.source.postMessage({ type:'dayline-version', id:CACHE_NAME.slice(PREFIX.length) });
  }
});

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Reject cross-release CDN responses, including a cached older index
    // pointing at JS/CSS which this worker is not about to install.
    const reused = await Promise.all(SHELL.map(path => reuse(cache,path)));
    await cache.addAll(SHELL.filter((_,i) => !reused[i]).map(path => new Request(new URL(path, ROOT), {
      cache: 'reload', integrity: INTEGRITY[path] || ''
    })));
    const html = await (await cache.match(index)).text();
    const entries = SHELL.filter(path => /\/index-[\w-]+\.(?:js|css)$/.test(path));
    if (entries.some(path => !html.includes('="' + path + '"'))) {
      throw new Error('Dayline shell is from another release');
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !url.href.startsWith(ROOT) || request.headers.has('authorization')) return;
  const page = request.mode === 'navigate' && [ROOT, index].includes(url.origin + url.pathname);
  const asset = url.origin + url.pathname;
  const campus = /^(grove|library)-(phone|summer|spring|winter|autumn)\.webp$/.test(asset.slice((ROOT+'assets/').length))
    && asset.startsWith(ROOT+'assets/');
  if (!page && !named.has(asset) && !campus) return;
  // Never cache an OAuth callback URL, account data, RPCs or weather.
  const key = page ? index : asset;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(key);
    if (hit) return hit;
    let response;
    const path = './' + key.slice(ROOT.length);
    try {
      response = await fetch(key, { integrity: INTEGRITY[path] || '' });
      if (!response.ok && campus) throw new Error('Wallpaper unavailable');
    } catch (error) {
      // A user can choose a different season while offline. Keep the
      // appropriate day/night campus scene instead of a blank background.
      if (campus) {
        const fallback = path.startsWith('./assets/grove-') ? 'grove-summer' : 'library-autumn';
        const image = await cache.match(ROOT + 'assets/' + fallback + '.webp');
        if (image) return image;
      }
      throw error;
    }
    if (response.ok && response.type === 'basic') {
      try { await cache.put(key, response.clone()); } catch { /* quota */ }
    }
    return response;
  })());
});

self.addEventListener('push', (event) => {
  let payload = {
    title: 'Dayline',
    body: '你有一个新的提醒。',
    url: './'
  };

  try {
    if (event.data) {
      payload = { ...payload, ...event.data.json() };
    }
  } catch {
    payload.body = event.data ? event.data.text() : payload.body;
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || 'Dayline', {
      body: payload.body || '你有一个新的提醒。',
      badge: './icon-192.png',
      icon: './icon-192.png',
      tag: payload.tag || `dayline-${Date.now()}`,
      data: {
        url: payload.url || './'
      }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  // A notification must never redirect an existing editor to an arbitrary site.
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const client = windows.find(item => item.url.startsWith(ROOT));
    if (client) return client.focus();
    return self.clients.openWindow?.(ROOT);
  })());
});
