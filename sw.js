// Offline support: saves the whole site on the device after the first visit. Generated, do not edit by hand.
const VERSION = "05dbf3466414";
const FILES = {"assets/app.js":"729e2ea029bd","assets/lock.js":"25c43692fbb0","assets/maps.js":"182a4322ed42","assets/offline.js":"33623b9d2043","assets/style.css":"69605b9d653a","icons/icon-180.png":"01ca0f29a21f","icons/icon-192.png":"2ecf198bc359","icons/icon-512.png":"4d37a20e5ce6","images/acquario.jpg":"25d14f32a16e","images/barcelona.jpg":"1b6f1d893d5f","images/barrakka.jpg":"434effe80b1f","images/belvedere.jpg":"ed7263bcb721","images/borghese.jpg":"b27529fb45e1","images/cafecentral.jpg":"a45baa6acc5c","images/campo.jpg":"055105ae193b","images/capitoline.jpg":"244a0d526f22","images/castel.jpg":"42c628064b62","images/civitavecchia.jpg":"38b3c7231d85","images/colosseum.jpg":"bca1ae899a62","images/deck11-manama.jpg":"ddd6c327676b","images/demel.jpg":"395c29d1086f","images/fiumicino.jpg":"fbb1c3a94bda","images/forum.jpg":"75ec998b90e7","images/garde.jpg":"626f231774d3","images/genoa.jpg":"d95109fe1430","images/genoaold.jpg":"f43c8694183c","images/gothic.jpg":"8a8317a36895","images/graben.jpg":"5ac3075b4812","images/grandharbour.jpg":"cc5ad91e7c6a","images/hero.jpg":"25721aa04812","images/hofburg.jpg":"c7045a6d1d3b","images/itinerary.jpg":"139481bcc7b0","images/marseille.jpg":"9b304e644210","images/messina.jpg":"0c6447674e7c","images/messinaduomo.jpg":"62e0852e798e","images/navona.jpg":"2e7c0a24269c","images/ostia.jpg":"d79d64c33142","images/palatine.jpg":"f8aa48d38f97","images/pantheon.jpg":"68c91738a7b9","images/popolo.jpg":"cc386a2db79a","images/port-map.jpg":"ddd49e070327","images/rambla.jpg":"9abae8f0aece","images/rolli.jpg":"6288361dcbcf","images/rome.jpg":"d7e920819a8d","images/sagrada.jpg":"11b8d7626378","images/sistine.jpg":"5e1135d06ca0","images/spanish.jpg":"309f962349a5","images/stephansdom.jpg":"d47e1ef02f1a","images/stjohn.jpg":"ce6aa180cedd","images/stpeters.jpg":"8f1f384fe6de","images/taipei.jpg":"dddad04a4d40","images/trastevere.jpg":"c75a3db8ce8f","images/trevi.jpg":"b3c100cf0e9d","images/valletta.jpg":"634ef5f78cdd","images/vatican.jpg":"15eb5db5d972","images/vienna.jpg":"31f7485cc524","images/vieuxport.jpg":"69eb4c37094b","images/vittoriano.jpg":"16c0104f17e4","index.html":"aac59914b932","manifest.webmanifest":"d581d93a6b34"};
const CDN = ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.css","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js","https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@600;900&display=swap"];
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
    await Promise.all([1, 2, 3, 4, 5, 6].map(worker));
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
    for (const req of await c.keys()) if (!keep.has(req.url) && !req.url.endsWith("#latest")) await c.delete(req);
    await self.clients.claim();
    for (const cl of await self.clients.matchAll()) cl.postMessage({ type: "ready", version: VERSION });
  })());
});

async function fromNetworkFirst(req) {
  const c = await caches.open(SITE);
  const latest = new URL("index.html#latest", scope).href;
  try {
    const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 5000))]);
    if (r.ok) c.put(latest, r.clone());
    return r;
  } catch (err) {
    return (await c.match(latest)) || (await c.match(keyFor("index.html"))) || Response.error();
  }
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
  if (req.mode === "navigate" && url.origin === scope.origin) return e.respondWith(fromNetworkFirst(req));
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
