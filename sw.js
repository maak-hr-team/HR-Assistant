/* HR Assistant v93.cad3: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.cad3", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93.51", "b": "93.cad3", "items": ["شاشة الملفات بشكل جديد: ضع أي شيت في المنتصف والسيستم يتعرّف عليه", "ملف الموظف (Alt + P) بشكل أوضح: البيانات أولًا والأزرار في ثلاثة صفوف", "عنوان الموظف يُحفظ من العقد، ويُكتب وحده في الإنذارات وخطابات إنهاء التعاقد", "السيستم يفتح في تاب واحد فقط، حتى لا يضيع شغلك", "الرقم القومي الخطأ يمنع طباعة العقد", "الخانة الخطأ في Manpower تصبح حمراء ويظهر السبب", "مطابقة شهرية مع شيت الماستر، دون التعيينات الجديدة"], "note": "إذا لم تفعّل Outlook بعد، فافتح أي إيميل واضغط «فتح في Outlook»، وستظهر لك خطوات التفعيل مرة واحدة فقط."};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
