/* HR Assistant v93.8c24db: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.8c24db", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES))); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93", "items": ["قراءة البطاقة أسرع وتقبل صورًا أكثر، مع فحص خانة التحقق في الرقم القومي", "الإشعارات في وسط الشاشة وأوضح", "إقفال Joiner and Leaver ممكن رغم الأخطاء بعد التنبيه", "لا تُضاف استقالة أو انقطاع أو إنهاء إلى Leavers قبل اكتمال بياناتها", "التصدير اليدوي ممكن رغم الأخطاء بعد التأكيد", "نافذة التحديث تعرض ما الجديد في كل إصدار"]};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
