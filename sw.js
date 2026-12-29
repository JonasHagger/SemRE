/* Service Worker — automatisch generiert von build_app.py.
   Version = Build-Zeitstempel: jeder Neubau ersetzt den alten Cache. */
const VERSION = "study-20261222173228";
const ASSETS = [
  "./",
  "./Flashcards/T1_Market_and_cycles.html",
  "./Flashcards/T2_Capital_market_REIT_MBS.html",
  "./Flashcards/T3_Time_value_loans_pro_forma.html",
  "./Flashcards/T4_Risk_return_CAPM.html",
  "./Flashcards/T5_Cash_flow_and_tax.html",
  "./Flashcards/T6_Joint_venture.html",
  "./Flashcards/T7_Leverage_and_APV.html",
  "./Flashcards/T8_Regression.html",
  "./Solutions/T1_Market_and_cycles.html",
  "./Solutions/T2_Capital_market_REIT_MBS.html",
  "./Solutions/T3_Time_value_loans_pro_forma.html",
  "./Solutions/T4_Risk_return_CAPM.html",
  "./Solutions/T5_Cash_flow_and_tax.html",
  "./Solutions/T6_Joint_venture.html",
  "./Solutions/T7_Leverage_and_APV.html",
  "./Solutions/T8_Regression.html",
  "./Solutions/styles.css",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((cached) => {
    const fetched = fetch(e.request).then((resp) => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
      }
      return resp;
    }).catch(() => cached);
    return cached || fetched;
  }));
});
