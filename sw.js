/* Offline-first cache. The review loop — including audio — must work with no network.
   NOTE: the audio list is generated to match data.js — rebuild with tools/gen_audio.sh,
   then regenerate this file (see tools/gen_audio.sh notes). */
const CACHE = "rozumiem-v8";
const ASSETS = [
  ".", "index.html", "app.css", "app.js", "data.js", "manifest.webmanifest",
  "icon.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "audio/p01.m4a", "audio/p02.m4a",
  "audio/p03.m4a", "audio/p04.m4a", "audio/p05.m4a", "audio/p06.m4a", "audio/p07.m4a", "audio/p08.m4a",
  "audio/p09.m4a", "audio/p10.m4a", "audio/p11.m4a", "audio/p12.m4a", "audio/p13.m4a", "audio/p14.m4a",
  "audio/p15.m4a", "audio/p16.m4a", "audio/p17.m4a", "audio/p18.m4a", "audio/p19.m4a", "audio/p20.m4a",
  "audio/p21.m4a", "audio/p22.m4a", "audio/p23.m4a", "audio/p24.m4a", "audio/p25.m4a", "audio/p26.m4a",
  "audio/p27.m4a", "audio/p28.m4a", "audio/p29.m4a", "audio/p30.m4a", "audio/p31.m4a", "audio/p32.m4a",
  "audio/p33.m4a", "audio/p34.m4a", "audio/p35.m4a", "audio/p36.m4a", "audio/p37.m4a", "audio/p38.m4a",
  "audio/p39.m4a", "audio/p40.m4a", "audio/p41.m4a", "audio/p42.m4a", "audio/p43.m4a", "audio/p44.m4a",
  "audio/p45.m4a", "audio/p46.m4a", "audio/p47.m4a", "audio/p48.m4a", "audio/p49.m4a", "audio/p50.m4a",
  "audio/p51.m4a", "audio/p52.m4a", "audio/p53.m4a", "audio/p54.m4a", "audio/p55.m4a", "audio/p56.m4a",
  "audio/p57.m4a", "audio/p58.m4a", "audio/p59.m4a", "audio/p60.m4a", "audio/p61.m4a", "audio/p62.m4a",
  "audio/p63.m4a", "audio/p64.m4a", "audio/p65.m4a", "audio/p66.m4a", "audio/p67.m4a", "audio/p68.m4a",
  "audio/p69.m4a", "audio/p70.m4a", "audio/p71.m4a", "audio/p72.m4a", "audio/p73.m4a", "audio/p74.m4a",
  "audio/p75.m4a", "audio/p76.m4a", "audio/p77.m4a", "audio/p78.m4a", "audio/p79.m4a", "audio/p80.m4a",
  "audio/p81.m4a", "audio/p82.m4a", "audio/p83.m4a", "audio/g01.m4a", "audio/g02.m4a", "audio/g03.m4a",
  "audio/g04.m4a", "audio/g05.m4a", "audio/g06.m4a", "audio/g07.m4a", "audio/g08.m4a", "audio/g09.m4a",
  "audio/g10.m4a", "audio/g11.m4a", "audio/g12.m4a", "audio/g13.m4a", "audio/g14.m4a", "audio/g15.m4a",
  "audio/g16.m4a", "audio/g17.m4a", "audio/g18.m4a", "audio/p84.m4a", "audio/p85.m4a", "audio/p86.m4a",
  "audio/p87.m4a", "audio/p88.m4a", "audio/p89.m4a", "audio/p90.m4a", "audio/p91.m4a", "audio/p92.m4a",
  "audio/p93.m4a", "audio/p94.m4a", "audio/p95.m4a", "audio/p96.m4a", "audio/p97.m4a", "audio/p98.m4a",
  "audio/p99.m4a", "audio/p100.m4a", "audio/p101.m4a", "audio/p102.m4a", "audio/p103.m4a", "audio/p104.m4a",
  "audio/p105.m4a", "audio/g19.m4a", "audio/g20.m4a", "audio/g21.m4a", "audio/g22.m4a", "audio/v01.m4a",
  "audio/v02.m4a", "audio/v03.m4a", "audio/v04.m4a", "audio/v05.m4a", "audio/v06.m4a", "audio/v07.m4a",
  "audio/v08.m4a", "audio/v09.m4a", "audio/v10.m4a", "audio/v11.m4a", "audio/v12.m4a", "audio/v13.m4a",
  "audio/v14.m4a", "audio/v15.m4a", "audio/v16.m4a", "audio/v17.m4a", "audio/v18.m4a", "audio/v19.m4a",
  "audio/v20.m4a", "audio/v21.m4a", "audio/v22.m4a", "audio/v23.m4a", "audio/v24.m4a", "audio/v25.m4a",
  "audio/v26.m4a", "audio/v27.m4a", "audio/v28.m4a", "audio/v29.m4a", "audio/v30.m4a", "audio/v31.m4a",
  "audio/v32.m4a", "audio/v33.m4a", "audio/v34.m4a", "audio/v35.m4a", "audio/v36.m4a", "audio/v37.m4a",
  "audio/v38.m4a", "audio/v39.m4a", "audio/v40.m4a", "audio/v41.m4a", "audio/v42.m4a", "audio/v43.m4a",
  "audio/v44.m4a", "audio/v45.m4a", "audio/v46.m4a", "audio/v47.m4a", "audio/a01.m4a", "audio/a02.m4a",
  "audio/a03.m4a", "audio/a04.m4a", "audio/a05.m4a", "audio/a06.m4a", "audio/a07.m4a", "audio/a08.m4a",
  "audio/a09.m4a", "audio/a10.m4a", "audio/a11.m4a", "audio/a12.m4a", "audio/a13.m4a", "audio/a14.m4a",
  "audio/a15.m4a", "audio/a16.m4a", "audio/a17.m4a", "audio/a18.m4a", "audio/v48.m4a", "audio/v49.m4a",
  "audio/v50.m4a", "audio/v51.m4a", "audio/v52.m4a", "audio/v53.m4a", "audio/v54.m4a", "audio/a19.m4a",
  "audio/n01.m4a", "audio/n02.m4a", "audio/n03.m4a", "audio/n04.m4a", "audio/n05.m4a", "audio/n06.m4a",
  "audio/n07.m4a", "audio/n08.m4a", "audio/n09.m4a", "audio/n10.m4a", "audio/n11.m4a", "audio/n12.m4a",
  "audio/n13.m4a", "audio/n14.m4a", "audio/n15.m4a", "audio/n16.m4a", "audio/n17.m4a", "audio/n18.m4a",
  "audio/n19.m4a", "audio/n20.m4a", "audio/n21.m4a", "audio/n22.m4a", "audio/n23.m4a", "audio/n24.m4a",
  "audio/n25.m4a", "audio/n26.m4a", "audio/n27.m4a", "audio/n28.m4a", "audio/n29.m4a", "audio/n30.m4a",
  "audio/n31.m4a", "audio/n32.m4a", "audio/n33.m4a", "audio/n34.m4a", "audio/n35.m4a", "audio/n36.m4a",
  "audio/n37.m4a", "audio/n38.m4a", "audio/n39.m4a", "audio/n40.m4a", "audio/n41.m4a", "audio/n42.m4a",
  "audio/n43.m4a", "audio/n44.m4a", "audio/n45.m4a", "audio/n46.m4a", "audio/n47.m4a", "audio/n48.m4a",
  "audio/n49.m4a", "audio/n50.m4a", "audio/n51.m4a", "audio/n52.m4a", "audio/n53.m4a", "audio/n54.m4a",
  "audio/n55.m4a", "audio/n56.m4a", "audio/n57.m4a", "audio/n58.m4a", "audio/n59.m4a", "audio/n60.m4a",
  "audio/n61.m4a", "audio/n62.m4a", "audio/n63.m4a", "audio/n64.m4a", "audio/n65.m4a", "audio/n66.m4a",
  "audio/n67.m4a", "audio/n68.m4a", "audio/n69.m4a", "audio/n70.m4a", "audio/n71.m4a", "audio/n72.m4a",
  "audio/n73.m4a", "audio/n74.m4a", "audio/n75.m4a", "audio/n76.m4a", "audio/n77.m4a", "audio/n78.m4a",
  "audio/n79.m4a", "audio/v01_1.m4a", "audio/v01_2.m4a", "audio/v01_3.m4a", "audio/v01_4.m4a", "audio/v02_1.m4a",
  "audio/v02_2.m4a", "audio/v02_3.m4a", "audio/v02_4.m4a", "audio/v03_1.m4a", "audio/v03_2.m4a", "audio/v03_3.m4a",
  "audio/v03_4.m4a", "audio/v04_1.m4a", "audio/v04_2.m4a", "audio/v04_3.m4a", "audio/v04_4.m4a", "audio/v05_1.m4a",
  "audio/v05_2.m4a", "audio/v05_3.m4a", "audio/v05_4.m4a", "audio/v06_1.m4a", "audio/v06_2.m4a", "audio/v06_3.m4a",
  "audio/v06_4.m4a", "audio/v07_1.m4a", "audio/v07_2.m4a", "audio/v07_3.m4a", "audio/v07_4.m4a", "audio/v08_1.m4a",
  "audio/v08_2.m4a", "audio/v08_3.m4a", "audio/v08_4.m4a", "audio/v09_1.m4a", "audio/v09_2.m4a", "audio/v09_3.m4a",
  "audio/v09_4.m4a", "audio/v10_1.m4a", "audio/v10_2.m4a", "audio/v10_3.m4a", "audio/v10_4.m4a", "audio/v11_1.m4a",
  "audio/v11_2.m4a", "audio/v11_3.m4a", "audio/v11_4.m4a", "audio/v12_1.m4a", "audio/v12_2.m4a", "audio/v12_3.m4a",
  "audio/v12_4.m4a", "audio/v13_1.m4a", "audio/v13_2.m4a", "audio/v13_3.m4a", "audio/v13_4.m4a", "audio/v14_1.m4a",
  "audio/v14_2.m4a", "audio/v14_3.m4a", "audio/v14_4.m4a", "audio/v15_1.m4a", "audio/v15_2.m4a", "audio/v15_3.m4a",
  "audio/v15_4.m4a", "audio/v16_1.m4a", "audio/v16_2.m4a", "audio/v16_3.m4a", "audio/v16_4.m4a", "audio/v17_1.m4a",
  "audio/v17_2.m4a", "audio/v17_3.m4a", "audio/v17_4.m4a", "audio/v18_1.m4a", "audio/v18_2.m4a", "audio/v18_3.m4a",
  "audio/v18_4.m4a", "audio/v19_1.m4a", "audio/v19_2.m4a", "audio/v19_3.m4a", "audio/v19_4.m4a", "audio/v20_1.m4a",
  "audio/v20_2.m4a", "audio/v20_3.m4a", "audio/v20_4.m4a", "audio/v21_1.m4a", "audio/v21_2.m4a", "audio/v21_3.m4a",
  "audio/v22_1.m4a", "audio/v22_2.m4a", "audio/v22_3.m4a", "audio/v22_4.m4a", "audio/v23_1.m4a", "audio/v23_2.m4a",
  "audio/v23_3.m4a", "audio/v23_4.m4a", "audio/v24_1.m4a", "audio/v24_2.m4a", "audio/v24_3.m4a", "audio/v24_4.m4a",
  "audio/v25_1.m4a", "audio/v25_2.m4a", "audio/v25_3.m4a", "audio/v25_4.m4a", "audio/v26_1.m4a", "audio/v26_2.m4a",
  "audio/v26_3.m4a", "audio/v26_4.m4a", "audio/v27_1.m4a", "audio/v27_2.m4a", "audio/v27_3.m4a", "audio/v27_4.m4a",
  "audio/v28_1.m4a", "audio/v28_2.m4a", "audio/v28_3.m4a", "audio/v28_4.m4a", "audio/v29_1.m4a", "audio/v29_2.m4a",
  "audio/v29_3.m4a", "audio/v30_1.m4a", "audio/v30_2.m4a", "audio/v30_3.m4a", "audio/v31_1.m4a", "audio/v31_2.m4a",
  "audio/v31_3.m4a", "audio/v32_1.m4a", "audio/v32_2.m4a", "audio/v32_3.m4a", "audio/v32_4.m4a", "audio/v33_1.m4a",
  "audio/v33_2.m4a", "audio/v33_3.m4a", "audio/v33_4.m4a", "audio/v34_1.m4a", "audio/v34_2.m4a", "audio/v34_3.m4a",
  "audio/v34_4.m4a", "audio/v35_1.m4a", "audio/v35_2.m4a", "audio/v35_3.m4a", "audio/v35_4.m4a", "audio/v36_1.m4a",
  "audio/v36_2.m4a", "audio/v36_3.m4a", "audio/v37_1.m4a", "audio/v37_2.m4a", "audio/v37_3.m4a", "audio/v38_1.m4a",
  "audio/v38_2.m4a", "audio/v38_3.m4a", "audio/v38_4.m4a", "audio/v39_1.m4a", "audio/v39_2.m4a", "audio/v39_3.m4a",
  "audio/v39_4.m4a", "audio/v40_1.m4a", "audio/v40_2.m4a", "audio/v40_3.m4a", "audio/v41_1.m4a", "audio/v41_2.m4a",
  "audio/v41_3.m4a", "audio/v41_4.m4a", "audio/v42_1.m4a", "audio/v42_2.m4a", "audio/v42_3.m4a", "audio/v42_4.m4a",
  "audio/v43_1.m4a", "audio/v43_2.m4a", "audio/v43_3.m4a", "audio/v43_4.m4a", "audio/v44_1.m4a", "audio/v44_2.m4a",
  "audio/v44_3.m4a", "audio/v45_1.m4a", "audio/v45_2.m4a", "audio/v45_3.m4a", "audio/v46_1.m4a", "audio/v46_2.m4a",
  "audio/v46_3.m4a", "audio/v47_1.m4a", "audio/v47_2.m4a", "audio/v47_3.m4a", "audio/v47_4.m4a", "audio/v48_1.m4a",
  "audio/v48_2.m4a", "audio/v48_3.m4a", "audio/v48_4.m4a", "audio/v49_1.m4a", "audio/v49_2.m4a", "audio/v49_3.m4a",
  "audio/v50_1.m4a", "audio/v50_2.m4a", "audio/v50_3.m4a", "audio/v51_1.m4a", "audio/v51_2.m4a", "audio/v51_3.m4a",
  "audio/v52_1.m4a", "audio/v52_2.m4a", "audio/v52_3.m4a", "audio/v53_1.m4a", "audio/v53_2.m4a", "audio/v53_3.m4a",
  "audio/v54_1.m4a", "audio/v54_2.m4a", "audio/v54_3.m4a", "audio/v54_4.m4a"
];

self.addEventListener("install", (e) => {
  // cache: "reload" = skip the browser's HTTP cache, so a new version never caches stale files
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // App shell (page, code, styles, words, manifest): network first, so updates show up
  // on the next open; fall back to the cache offline. Audio + icons: cache first.
  const shell = e.request.mode === "navigate" || /\.(html|js|css|webmanifest)$/.test(url.pathname);
  if (shell) {
    e.respondWith(
      fetch(e.request, { cache: "no-cache" }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
        return res;
      }).catch(() => caches.match(e.request).then(hit => hit || (e.request.mode === "navigate" ? caches.match("index.html") : undefined)))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => e.request.mode === "navigate" ? caches.match("index.html") : undefined))
  );
});
