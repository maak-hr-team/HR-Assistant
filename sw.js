/* HR Assistant v93.fb98b7: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.fb98b7", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93.39", "b": "93.fb98b7", "items": ["قراءة بطاقة الرقم القومي أصبحت أدق وأسرع", "إيميل لكل قسم لمعرفة قرار تجديد العقود التي تقترب من الانتهاء، مع تحميل Excel (من الإشعارات)", "شكل جديد للإعدادات: 7 أقسام واضحة، وأزرار جاهزة لأكثر ما تحتاج إليه", "خانة CC في كل الإيميلات، ومستلمون لكل فرع يُضافون تلقائيًا", "تم تطوير قراءة تواريخ التعيين من شيت المانباور", "زينة العيد على الواجهة حتى 1 يناير، ويمكنك إخفاؤها بزر ×"], "note": "ملحوظة مهمة: إذا كانت التواريخ معكوسة عندك، فأعد رفع شيت المانباور بعد التحديث."};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
