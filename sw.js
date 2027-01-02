const ROOT = self.registration.scope;
const PREFIX = 'dayline-pwa:' + new URL(ROOT).pathname + ':';
const CACHE_NAME = PREFIX + '3315167-1798894574102';
const SHELL = ["./index.html","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest","./assets/ambienceWorker-CUzI2CmG.js","./assets/BatchSolutions-DJ_Z0jAi.css","./assets/BatchSolutions-fStHLKoS.js","./assets/browser-CAo644iX.js","./assets/flow-orb-reference.svg","./assets/grove-phone.webp","./assets/grove-summer.webp","./assets/index-BZ_FvPbV.js","./assets/index-Crs81hdn.css","./assets/journal-day-CKUcfQl9.webp","./assets/journal-night-Dd5hF5HC.webp","./assets/JournalMathField-DC1qxRiL.js","./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","./assets/KaTeX_Main-Bold-Cx986IdX.woff2","./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","./assets/KaTeX_Main-Regular-B22Nviop.woff2","./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","./assets/KaTeX_Math-Italic-t53AETM-.woff2","./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","./assets/KaTeX_Script-Regular-D3wIWfF6.woff2","./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","./assets/launch-1640x2360-dark.png","./assets/launch-1640x2360-light.png","./assets/launch-1668x2388-dark.png","./assets/launch-1668x2388-light.png","./assets/launch-1668x2420-dark.png","./assets/launch-1668x2420-light.png","./assets/launch-2360x1640-dark.png","./assets/launch-2360x1640-light.png","./assets/launch-2388x1668-dark.png","./assets/launch-2388x1668-light.png","./assets/launch-2420x1668-dark.png","./assets/launch-2420x1668-light.png","./assets/library-autumn.webp","./assets/library-phone.webp","./assets/ReceiptStudy-A4r8xPB7.js","./assets/StudyDesk-2Ki26zoL.js","./assets/StudyDesk-i3EexwwR.css"];
const INTEGRITY = {"./index.html":"sha256-PmkKQd8+iCK8/nGRv2+zuBI/yq7VVOH+FSyGBiE0lK4=","./apple-touch-icon.png":"sha256-vFIh9pbwB4t6T/10AxKE7R0FIWimgzn2Gpf6oUCzRNk=","./icon-192.png":"sha256-9w0UG2yyIiO2i/NylKEYKurb5MlxDQvPbrdspbExtpo=","./icon-512.png":"sha256-0QmzSV6sS9o4WRXiXPcfetf38k/pX0E2DJ9X9YuF1+c=","./icon.svg":"sha256-RfdAVAPNcN+xtzScjLKmG3gebYvOJBFctS2/TpdUvbY=","./manifest.webmanifest":"sha256-iQs+9emC2d8ameficheBONOEevyZ5e5Bq4FjUFTs2+U=","./assets/ambienceWorker-CUzI2CmG.js":"sha256-EXSgMSx2iR6s3lGunnUMtMYP/wCu+BBZSilWuBAslwU=","./assets/BatchSolutions-DJ_Z0jAi.css":"sha256-n2lPu25PqVLkivSpdtq1blTaqNJXSOzzQjf5/a38Rmo=","./assets/BatchSolutions-fStHLKoS.js":"sha256-lOZJ9AvYT1/RrZVNuxGrMtOQrzKrMqjKQMtkTJ6YLPQ=","./assets/browser-CAo644iX.js":"sha256-LvMUg79mTSUsVAIof5JQVqNVHk/bsk7O/CXn1Ba2G68=","./assets/flow-orb-reference.svg":"sha256-Vtjhpi+EU+vBDLA0n8C2TFztH7QeVcA6eeQ3NUR8c5M=","./assets/grove-phone.webp":"sha256-gzpwfiaszZPgXtjYyZmf1GtnasuYDEWSU/1WO4LhEsU=","./assets/grove-summer.webp":"sha256-I0GqggxVipA6TjubvRW43MesHV/Xgda4/UuIjtg/Ri0=","./assets/index-BZ_FvPbV.js":"sha256-vq8/9VW34jEP/IW2d/ta6PfPFhJcI0AhNpSDZA+Stpg=","./assets/index-Crs81hdn.css":"sha256-u/S10K1g7LS1upI7DSU6IjYBIzMQytPJXqAiGdK7i8I=","./assets/journal-day-CKUcfQl9.webp":"sha256-WtlfD7Qlc+hAbrnk/vbAOfwC6ODCIbXNXVhnvrbr3yQ=","./assets/journal-night-Dd5hF5HC.webp":"sha256-PKLE5EOBA2BZOw7LnloKpkNVk1HJmskcMj+XHqsWbhE=","./assets/JournalMathField-DC1qxRiL.js":"sha256-LBdfEKY/04U04rWgKU6dhvbBrFuipJ5tTWPYGxADcoI=","./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2":"sha256-DN04fJWQoan5eUVgAi27WWVKfYbxh6oMgUla1C06cwg=","./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2":"sha256-3ncB5Czx9M8LdmwD+yeXcgfu4vT9XXb6ghiEBtpD6kw=","./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2":"sha256-XVPnCtYHwjUhYt7J4JI/tU7Nr6zL9gTNjc99APrLmJs=","./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2":"sha256-dERO/Vk8AF4/RXO0RSRwTArwqTf+kRzKnpQGjQ0UDT8=","./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2":"sha256-UYFNJw0G/wJV26B5mZT6TYyE0R8JlR1HWV9Kux82Atw=","./assets/KaTeX_Main-Bold-Cx986IdX.woff2":"sha256-D2DRuJeTjskYyM4HMJJBG6+UOPZzlGVpP/GLD50gsCE=","./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2":"sha256-mc1Co8By2Rjy9EmEqAfPeqFuE1Rf0IdfwHxsZfmecVs=","./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2":"sha256-l0ecpszpBqvJYeyslvql+couYbjnZw1HWCa83umnwmc=","./assets/KaTeX_Main-Regular-B22Nviop.woff2":"sha256-wjQs2Lhp4BdSqTIdwXIT/EDU0Ex5aIwdQ/LPMWq9eGY=","./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2":"sha256-3Ec0TbtstbZVyEYNVh9N9fUBuQyAStPGzsZf4yI1GrE=","./assets/KaTeX_Math-Italic-t53AETM-.woff2":"sha256-evWMXsjxMqLd3pAnxteBTezOTTuCKhEZKkKiDi6XMmQ=","./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2":"sha256-6ZrlEUS/EjLvzBv+Wt02JixoZrD6qyT6dXQOG5hXemI=","./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2":"sha256-ALJqyCXiCVBWOW4FU7isJtP4rRWMOCbii0xFs4XEcUo=","./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2":"sha256-aOjHPvQq/TzOxYvw+6MCzORIk45/wCCl4x+KlS7uE0I=","./assets/KaTeX_Script-Regular-D3wIWfF6.woff2":"sha256-A21OlRSbaf+bzAzVV3Hv6yX/o5Ryk+aazXjVrDKMaEs=","./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2":"sha256-a0fEAWa22+IaXfyncYQT8hR/0jmb4bpgXYrTnO3yXf4=","./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2":"sha256-0ExUIZ+ersbU1P1C37KHhZdaR5TWsvxx5Wa5zW24Qt0=","./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2":"sha256-pK99QURAocF5CCXPtwDPnPQ7DyxLBPDrxSMBGtmFPsA=","./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2":"sha256-cdUX1ngneHz6vfGGkUzDNY7aU543kxlB8rL9SiH2jAs=","./assets/launch-1640x2360-dark.png":"sha256-OsWVeu2cZY+TiX2kUROSCeYDiU6j273u9zyRf9vj80o=","./assets/launch-1640x2360-light.png":"sha256-0fi+8xsibqRrEvRczxJu8TbG1tn0W+kIs/Ttq1G50Ic=","./assets/launch-1668x2388-dark.png":"sha256-ZHwGLu4fP2fWUXIi2RQAU3hwOWDhccKCjwTeZ31tIk0=","./assets/launch-1668x2388-light.png":"sha256-UbjuavYb2k+Z+zrVCoamVW5Gi2Q6ROQY7fa7fJO0p8c=","./assets/launch-1668x2420-dark.png":"sha256-Bhh6LQzxUAO4jJoLDJ14tQ6vw96AAwD4D+9d0gDCs00=","./assets/launch-1668x2420-light.png":"sha256-rRzscOnIC3pQPZjQiCyMJWJi3I1654tuFO6hPVzdM4A=","./assets/launch-2360x1640-dark.png":"sha256-tqAxDO6d1jhU9CsWfdphYHJ558a65V/DRbKHnInL9D4=","./assets/launch-2360x1640-light.png":"sha256-KchSP7ZfTAWnxwNtrlg5uzYs7ZDIcHtQSTW9P4vHFuc=","./assets/launch-2388x1668-dark.png":"sha256-iqghZp37rm8iNyXp7Zdgkd/na0oK4X95xDmx1MqyeLs=","./assets/launch-2388x1668-light.png":"sha256-Tj6s+aOib7ZNRFuhAsH53ZYat668/Ce5TiWEO2c+7HU=","./assets/launch-2420x1668-dark.png":"sha256-aBQznKLRpj6fq0octQmeBYkHbkhqtLQEPh45ox+XZSI=","./assets/launch-2420x1668-light.png":"sha256-a79Q1hQaaUUf+2MwrBuk18UZ21D9bItBZqIhjGWvHTg=","./assets/library-autumn.webp":"sha256-YCS1BUiBrqYU+aBXdlhEMrDp1/aWkELaup/xt/wsTA4=","./assets/library-phone.webp":"sha256-A17wH5HuI7vqy581WOs661WzUib7ANCZMDkiyrSq2OU=","./assets/ReceiptStudy-A4r8xPB7.js":"sha256-u424fCeBpPjOq+ovd6kh2RFb0TTPEpzRw5cj8WJ3P94=","./assets/StudyDesk-2Ki26zoL.js":"sha256-/H+3IJTtEYYJa9WlN9C6x8zCNAqbXf34LDQzducMqAo=","./assets/StudyDesk-i3EexwwR.css":"sha256-P6RXjRYnhqaUKSLAsB1l3zO5rEWUfLTdII48u7r+rlE="};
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

// Save verified files individually so a dropped font or wallpaper costs one
// retry, not another download of the entire app. Only activate a complete set.
async function installShell(cache) {
  const remaining = [...SHELL];
  let failed = false;
  async function worker() {
    while (!failed && remaining.length) {
      const path = remaining.shift();
      if (await reuse(cache, path)) continue;
      for (let attempt = 0; ; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        try {
          await cache.addAll([new Request(new URL(path, ROOT), {
            cache: 'reload', integrity: INTEGRITY[path] || '', signal: controller.signal
          })]);
          break;
        } catch (error) {
          if (attempt >= 2 || failed || error.name === 'QuotaExceededError' ||
              self.navigator?.onLine === false) {
            failed = true;
            throw error;
          }
        } finally { clearTimeout(timer); }
        await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }
  }
  await Promise.all(Array.from({length: 6}, worker));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Reject cross-release CDN responses, including a cached older index
    // pointing at JS/CSS which this worker is not about to install.
    await installShell(cache);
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
