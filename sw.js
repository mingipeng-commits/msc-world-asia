// Offline support: saves the whole site on the device after the first visit. Generated, do not edit by hand.
const VERSION = "21fb07aa5bc6";
const FILES = {"assets/app.js":"0f593b39aa81","assets/lock.js":"25c43692fbb0","assets/maps.js":"182a4322ed42","assets/offline.js":"8d2ed6761f4a","assets/style.css":"3fd7a4c1342b","assets/vendor/leaflet.css":"a78371028241","assets/vendor/leaflet.js":"db49d009c841","icons/icon-180.png":"01ca0f29a21f","icons/icon-192.png":"2ecf198bc359","icons/icon-512.png":"4d37a20e5ce6","images/acquario.jpg":"e1dcae598f80","images/barcelona.jpg":"2daa165bd112","images/barrakka.jpg":"4815c33767e8","images/belvedere.jpg":"d16dacd2cc0f","images/borghese.jpg":"ae5c33eb81ef","images/cafecentral.jpg":"ac07a27bf34a","images/campo.jpg":"7ee6d25cf601","images/capitoline.jpg":"1433912127af","images/castel.jpg":"9ca2698cdf47","images/civitavecchia.jpg":"75268287c3e3","images/colosseum.jpg":"99c5a94f24be","images/deck11-manama.jpg":"aea11c8bcd1d","images/demel.jpg":"531374127a2e","images/fiumicino.jpg":"3fe915192701","images/forum.jpg":"10735de35c11","images/garde.jpg":"587bd6ea69d1","images/genoa.jpg":"7f3c981a0858","images/genoaold.jpg":"e4a341e5a605","images/gothic.jpg":"b42342af5bb5","images/graben.jpg":"9342b6343536","images/grandharbour.jpg":"b4a6f0bcdf49","images/hero.jpg":"500ef7dd90f3","images/hofburg.jpg":"677e25bdf5bc","images/itinerary.jpg":"66d645269261","images/marseille.jpg":"25dec9bec50d","images/messina.jpg":"8c626e9579c1","images/messinaduomo.jpg":"e8cf5943edc5","images/navona.jpg":"70c4f1cd6117","images/ostia.jpg":"3ed5884a3ba0","images/palatine.jpg":"4a8ef69edeaa","images/pantheon.jpg":"61bcb86aa8c2","images/popolo.jpg":"192d209d49d8","images/port-map.jpg":"ce5f5ab7d665","images/rambla.jpg":"fc797e5e76b4","images/rolli.jpg":"1098cf688080","images/rome.jpg":"2b1264b5c9a9","images/sagrada.jpg":"a7e3dd9a0e60","images/ship-galleria.jpg":"ff90ed9e45ef","images/ship-glasspool.jpg":"01a014be71c4","images/ship-lift.jpg":"42fd9a947f3b","images/ship-panorama.jpg":"33d6a5700f2d","images/ship-pooldeck.jpg":"12fe5e3e428a","images/ship-promenade.jpg":"d9340b6b84de","images/ship-snackbar.jpg":"00a575ca10ba","images/ship-spiral.jpg":"d6f7f5b32683","images/ship-waterslides.jpg":"b3a3e3af12b0","images/sistine.jpg":"84a54e9389a4","images/spanish.jpg":"65a97ef41f58","images/stephansdom.jpg":"1c37ddaef7e4","images/stjohn.jpg":"27ceefdd1ba1","images/stpeters.jpg":"4e19654f5576","images/taipei.jpg":"224c76d5c584","images/trastevere.jpg":"24c65e01c7fc","images/trevi.jpg":"6f418735e585","images/valletta.jpg":"c3f1f27909c3","images/vatican.jpg":"8a8b839d515f","images/vienna.jpg":"37a70402c745","images/vieuxport.jpg":"902bd3248dd5","images/vittoriano.jpg":"869752ab381f","index.html":"f467776ce16b","manifest.webmanifest":"d581d93a6b34"};
const CDN = ["https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;900&display=swap&text=%26-%2F0123456789%3AABCEFGHILMNOPQRSTUVWYabcdefghijklmnoqrstuvwxyz%E2%80%93%E2%86%92%E2%8F%B1%E2%9A%93%E2%9A%A0%E2%9C%85%E2%9C%88%E3%80%81%E3%83%BB%E4%B8%80%E4%B8%8A%E4%B8%8B%E4%B8%AD%E4%B8%BB%E4%B9%8B%E4%B9%9F%E4%BA%9E%E4%BA%A4%E4%BA%BA%E4%BB%80%E4%BB%8A%E4%BB%96%E4%BB%98%E4%BC%AF%E4%BD%8D%E4%BD%BF%E4%BE%86%E5%80%91%E5%80%BC%E5%81%A5%E5%85%89%E5%85%8B%E5%85%8D%E5%85%A7%E5%85%A8%E5%86%8A%E5%87%BA%E5%88%A9%E5%89%8D%E5%89%AF%E5%8A%87%E5%8A%A9%E5%8B%92%E5%8B%95%E5%8C%85%E5%8C%97%E5%8D%80%E5%8D%88%E5%8D%9A%E5%8D%A1%E5%8E%BB%E5%8F%96%E5%8F%A3%E5%8F%A4%E5%8F%A6%E5%8F%B0%E5%8F%B2%E5%90%83%E5%90%AB%E5%92%96%E5%93%A5%E5%95%A1%E5%9B%9E%E5%9C%8B%E5%9C%92%E5%9C%93%E5%9C%96%E5%9C%A8%E5%9C%B0%E5%9F%8E%E5%9F%BA%E5%A0%82%E5%A0%A1%E5%A0%B4%E5%A1%94%E5%A1%9E%E5%A2%A8%E5%A3%87%E5%A4%95%E5%A4%96%E5%A4%9A%E5%A4%A7%E5%A4%A9%E5%A4%AB%E5%A4%AE%E5%A5%87%E5%A5%A7%E5%A8%9B%E5%AE%88%E5%AE%89%E5%AE%A2%E5%AE%A4%E5%AE%AE%E5%AE%B6%E5%B0%8F%E5%B1%B1%E5%B2%A1%E5%B7%A1%E5%B7%A8%E5%B7%B4%E5%B8%82%E5%B8%83%E5%B8%95%E5%B8%B3%E5%B8%B6%E5%B9%B3%E5%BA%97%E5%BA%A7%E5%BB%A3%E5%BB%B3%E5%BC%8F%E5%BD%A2%E5%BD%BC%E5%BE%85%E5%BE%8C%E5%BE%97%E5%BE%9E%E5%BE%B7%E5%BF%83%E6%80%8E%E6%83%B3%E6%84%8F%E6%88%91%E6%88%B6%E6%88%BF%E6%89%8B%E6%89%8D%E6%89%92%E6%89%93%E6%89%98%E6%8A%80%E6%8B%89%E6%8B%9C%E6%8B%BF%E6%8F%90%E6%90%AD%E6%94%BB%E6%95%99%E6%95%A3%E6%96%87%E6%96%AF%E6%96%B0%E6%96%B9%E6%96%BD%E6%97%85%E6%97%8F%E6%97%A5%E6%97%A9%E6%97%BA%E6%99%82%E6%99%9A%E6%99%AE%E6%99%AF%E6%9C%80%E6%9C%83%E6%9C%88%E6%9C%AC%E6%9F%A5%E6%A0%BC%E6%A1%88%E6%A2%85%E6%A2%AF%E6%A2%B5%E6%A8%82%E6%A8%93%E6%A9%9F%E6%AD%90%E6%AD%A5%E6%AE%BF%E6%AF%8D%E6%AF%94%E6%B0%91%E6%B0%B4%E6%B1%80%E6%B1%A0%E6%B2%83%E6%B2%B3%E6%B3%95%E6%B3%A8%E6%B3%B3%E6%B4%BB%E6%B5%B7%E6%B8%AF%E6%BA%90%E6%BA%9C%E6%BB%91%E7%81%A3%E7%82%AE%E7%83%8F%E7%86%B1%E7%87%88%E7%88%BE%E7%89%87%E7%89%88%E7%89%99%E7%89%A9%E7%8E%A9%E7%8F%AD%E7%8F%BE%E7%93%A6%E7%94%9C%E7%94%A8%E7%95%A5%E7%99%BB%E7%99%BC%E7%9A%84%E7%9A%87%E7%9B%AE%E7%9C%8B%E7%9F%A5%E7%A2%BC%E7%A5%96%E7%A5%9E%E7%A5%A8%E7%A5%AD%E7%A6%AE%E7%A7%80%E7%A7%91%E7%A8%8B%E7%AA%97%E7%AB%99%E7%AB%B6%E7%AF%80%E7%B1%B3%E7%B4%84%E7%B4%8D%E7%B5%90%E7%B6%AD%E7%B7%9A%E7%B8%BD%E7%BE%85%E7%BE%8E%E7%BE%A9%E7%BF%B0%E8%80%81%E8%81%96%E8%87%AA%E8%88%87%E8%88%8A%E8%88%AA%E8%88%B9%E8%89%BE%E8%8A%AC%E8%8A%B1%E8%8F%AF%E8%8F%B2%E8%90%AC%E8%92%82%E8%93%8B%E8%98%AD%E8%A1%8C%E8%A1%93%E8%A1%97%E8%A1%A8%E8%A5%BF%E8%A6%81%E8%A6%BD%E8%A8%82%E8%A8%8A%E8%A8%AD%E8%A8%B1%E8%AB%BE%E8%AD%B7%E8%B2%BB%E8%B3%87%E8%B3%BD%E8%B5%B0%E8%B6%8A%E8%B7%AF%E8%B8%A9%E8%BA%AB%E8%BB%8A%E8%BC%95%E8%BC%AA%E8%BD%89%E8%BE%A6%E9%80%9A%E9%80%9F%E9%81%93%E9%81%94%E9%81%B8%E9%81%BF%E9%82%A3%E9%83%B5%E9%86%92%E9%90%98%E9%96%93%E9%98%B2%E9%99%BD%E9%9A%86%E9%9A%8E%E9%9A%AA%E9%9B%A2%E9%9B%B7%E9%9C%80%E9%9C%8D%E9%9F%8B%E9%9F%B3%E9%A0%88%E9%A0%AD%E9%A1%98%E9%A2%A8%E9%A3%B2%E9%A4%90%E9%A4%A8%E9%A6%96%E9%A6%AC%E9%AB%98%E9%AC%86%E9%AE%AE%E9%BA%BC%E9%BB%9E%E9%BE%8D%EF%B8%8F%EF%BC%88%EF%BC%89%EF%BC%8B%EF%BC%8F%EF%BC%9A"];
const SITE = "site", EXT = "ext-v1", TILES = "tiles-v1";
const TILE_HOST = /(^|\.)tile\.openstreetmap\.org$/;
const scope = new URL(self.registration.scope);
const keyFor = p => new URL(p + "?rev=" + FILES[p], scope).href;

function pathOf(url) {
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return null;
  const p = decodeURIComponent(url.pathname.slice(scope.pathname.length)) || "index.html";
  return FILES[p] ? p : null;
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(SITE);
    const paths = Object.keys(FILES);
    let i = 0, failed = 0;
    async function worker() {
      while (i < paths.length) {
        const k = keyFor(paths[i++]);
        if (await c.match(k)) continue;
        try {
          const r = await fetch(k, { cache: "reload" });
          if (!r.ok) throw new Error(r.status);
          await c.put(k, r);
        } catch (err) { failed++; }
      }
    }
    await Promise.all([1, 2, 3].map(worker));
    if (failed) throw new Error(failed + " files failed to save");
    const x = await caches.open(EXT);
    await Promise.all(CDN.map(async u => {
      try { const r = await fetch(u, { mode: "cors" }); if (r.ok) await x.put(u, r); } catch (err) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keep = new Set(Object.keys(FILES).map(keyFor));
    const c = await caches.open(SITE);
    for (const req of await c.keys()) if (!keep.has(req.url)) await c.delete(req);  // also drops the old "latest page" copy
    await self.clients.claim();
    for (const cl of await self.clients.matchAll()) cl.postMessage({ type: "ready", version: VERSION });
  })());
});

// Page: always the copy saved with this version, so the page and its code/photos match.
// Updates arrive as a new version of this worker, which saves a matching new set.
async function pageFromCache(e) {
  const saved = await (await caches.open(SITE)).match(keyFor("index.html"));
  if (saved) return saved;
  try { return await fetch(e.request); } catch (err) { return Response.error(); }
}

async function cacheFirst(name, req, key) {
  const c = await caches.open(name);
  const hit = await c.match(key || req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") c.put(key || req, r.clone());
  return r;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate" && url.origin === scope.origin) return e.respondWith(pageFromCache(e));
  const p = pathOf(url);
  if (p) return e.respondWith(cacheFirst(SITE, req, keyFor(p)));
  if (TILE_HOST.test(url.hostname)) return e.respondWith(cacheFirst(TILES, req, url.href.replace(/\/\/[abc]\.tile/, "//tile")));
  if (url.origin !== scope.origin) return e.respondWith(cacheFirst(EXT, req));
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "warm") {
    e.waitUntil(Promise.all(e.data.urls.slice(0, 400).map(u => {
      const url = new URL(u);
      const tile = TILE_HOST.test(url.hostname);
      if (!tile && url.hostname !== "fonts.gstatic.com") return null;
      return cacheFirst(tile ? TILES : EXT, new Request(u, { mode: "cors" }), tile ? u.replace(/\/\/[abc]\.tile/, "//tile") : u).catch(() => {});
    })));
    return;
  }
  if (!e.data || e.data.type !== "status") return;
  e.waitUntil((async () => {
    const tiles = (await (await caches.open(TILES)).keys()).length;
    const site = (await (await caches.open(SITE)).keys()).length;
    e.source.postMessage({ type: "status", version: VERSION, files: Object.keys(FILES).length, saved: site, tiles });
  })());
});
