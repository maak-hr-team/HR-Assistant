/* HR Assistant v93.877e49: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.877e49", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93.44", "b": "93.877e49", "items": ["زر «فتح في Outlook» يفتح الإيميل كاملًا وجاهزًا للإرسال بضغطة واحدة", "شيت Manpower يعمل مثل Excel، مع فلترة التاريخ", "تنبيه إذا تكرر موظف Active في الشيت", "من أُعيد تعيينه لا تُحسب له فترة اختبار"], "note": "بعد التحديث، فعّل Outlook مرة واحدة على اللابتوب:\nأولًا: اضغط «نزّل ملف التفعيل».\nثانيًا: افتح الملف الذي نزل، وانتظر كلمة DONE في النافذة السوداء.\nثالثًا: ارجع إلى النظام واضغط «افتح الإيميل».\nستظهر لك هذه الخطوات بأزرارها بعد التحديث."};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
