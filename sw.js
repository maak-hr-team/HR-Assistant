/* HR Assistant v93.f631: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.f631", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))
  /* the page and this file must be of the same version: while GitHub is still copying the files, the old version stays and this one is tried again later */
  .then(() => c.match("index.html")).then((r) => r.text()).then((t) => { if (t.indexOf('HR_BUILD = "' + V.slice(3) + '"') < 0) return caches.delete(V).then(() => { throw new Error("files are still being published"); }); })).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93.56", "b": "93.f631", "items": ["ملحق التجديد يقرأ من شيت الماستر: اختر الموظف وتُكتب بياناته وتواريخه وحدها", "شاشة الملفات بشكل جديد: ضع أي شيت في المنتصف والسيستم يتعرّف عليه", "ملف الموظف (Alt + P) بشكل أوضح: البيانات أولًا والأزرار في ثلاثة صفوف", "عنوان الموظف يُحفظ من العقد، ويُكتب وحده في الإنذارات وخطابات إنهاء التعاقد", "السيستم يفتح في تاب واحد فقط، حتى لا يضيع شغلك", "الرقم القومي الخطأ يمنع طباعة العقد", "الخانة الخطأ في Manpower تصبح حمراء ويظهر السبب", "مطابقة شهرية مع شيت الماستر، دون التعيينات الجديدة"], "note": "إذا لم تفعّل Outlook بعد، فافتح أي إيميل واضغط «فتح في Outlook»، وستظهر لك خطوات التفعيل مرة واحدة فقط."};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
