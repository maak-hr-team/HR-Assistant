/* HR Assistant v93.3fdb: keeps every file on the laptop so the system opens without internet */
const V = "hr-93.3fdb", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b-det.txt", "b-rec.txt", "b-wasm.txt", "tess-ara.txt", "tess-core.txt", "tess-eng.txt"];
const SUM = {"icon-192.png": "11919971172a691b5829fb6cf8e65fbfaee01050b4b17aeb009dac91a9d6fd63", "icon-512.png": "c561faa34617c452ed5dd86bdfa043bed767eb31f570464d8ab55a0523e84795", "b-det.txt": "1b65707be8f30d48da7bbc06ebe42abc0de29a5ce94351e5a8b4b8f7c3f2f140", "b-rec.txt": "416034d3673a08de05bfa6429af5410646662b341ab44db1c95383b57185d020", "b-wasm.txt": "0795715fa70e324fd6ae8d0630218906a85bd29fd13bebef9c9e66719f7694ba", "tess-ara.txt": "ed227587f1c576213d14b30656a45489bb1b80e8b3759b71bce3b1d1141ef308", "tess-core.txt": "bc5d99551eed70ec6b6ea2ff03796ce20e5c2c5d753bbb7bff4f29522ab7885d", "tess-eng.txt": "396b9ea38c7bc489cdfc3e405e8c572b20ad16675bf15f191b261807834a76b5"};
/* v93.69: a big file that has not changed is taken from the version already on the device (its fingerprint is checked), so an update downloads the page only; a download that breaks is tried again */
const hash = async (b) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", b)), (x) => x.toString(16).padStart(2, "0")).join("");
async function kept(f) { if (!SUM[f]) return null; for (const k of await caches.keys()) { if (k.indexOf("hr-") !== 0) continue; const r = await (await caches.open(k)).match(f); if (r && r.ok && await hash(await r.clone().arrayBuffer()) === SUM[f]) return r; } return null; }
async function load(f) {
  const old = await kept(f).catch(() => null); if (old) return old;
  for (let i = 0; ; i++) try { const r = await fetch(f + "?b=" + V.slice(3), { cache: "no-cache" }); if (!r.ok) throw new Error(f + " " + r.status); const b = await r.arrayBuffer(); return new Response(b, { status: 200, headers: { "Content-Type": r.headers.get("Content-Type") || "application/octet-stream" } }); }
    catch (e) { if (i >= 3) throw e; await new Promise((s) => setTimeout(s, 2000 * (i + 1))); }
}
async function install() {
  const page = await load("index.html");
  /* the page and this file must be of the same version: while GitHub is still copying the files, the old version stays and this one is tried again later */
  if ((await page.clone().text()).indexOf('HR_BUILD = "' + V.slice(3) + '"') < 0) throw new Error("files are still being published");
  const c = await caches.open(V); await c.put("./", page.clone()); await c.put("index.html", page);
  for (const f of FILES) if (f !== "./" && f !== "index.html") await c.put(f, await load(f));
  await self.skipWaiting();
}
self.addEventListener("install", (e) => { e.waitUntil(install()); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("hr-") === 0 && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const NOTES = {"v": "93.71", "b": "93.3fdb", "items": ["وضع داكن جديد بلون فحمي هادئ، والعقود والخطابات وكشف المرتب داكنة على الشاشة، والملفات والطباعة بيضاء كما هي", "الانقطاع له تاريخ واحد: تاريخ الانقطاع هو تاريخ الاستقالة في الإنذار و Headcount و Leavers والإيميل", "التحديث أسرع: يُنزَّل ما تغيّر فقط، ويعيد المحاولة وحده إذا انقطع الإنترنت", "أيقونة الموبايل تفتح مرتبطة باللابتوب بلا كود، أو صوّر منها رمز اللابتوب", "نسخة موبايل جديدة: تنقّل أسهل، وقوائم واضحة، واتصال بالموظف من ملفه", "أول شهر على النظام يُقفل وحده في موعده", "ربط الموبايل باللابتوب: ما تعمله على أحدهما يظهر على الآخر", "الإعدادات ← الراتب والبدلات: اربط راتب أي وظيفة جديدة ببدلاتها، فتُكتب وحدها في العقد وفي Joiner and Leaver", "شيت واحد يُرسل يوم 14، وزر «شيت الشهر كاملًا» يُستخدم عند طلب المدير فقط", "شكل أبسط لمكان شهر الإقفال في Joiner and Leaver", "محادثة واتساب تُفتح فارغة: اضغط Ctrl + V ليظهر كشف المرتب ثم Enter", "كشف المرتب يُرسل واتساب: رقم الموظف من بيانات السيستم، والكشف جاهز للصق في المحادثة", "أُزيلت صفحة ربط الأعمدة من كشف المرتب", "«نعم، سأرسله» أصبح لها تراجع، ويستمر التذكير يوم 14 إذا ضُغطت قبل موعدها", "لا تُحفظ استقالة إذا كان الكود والرقم القومي لشخصين مختلفين", "السيستم يعرف دورة المرتبات من تاريخ اليوم وحده، دون أن تختار الشهر", "شيت Joiner and Leaver يأخذ شهره فقط: التعيينات من 15 إلى 14، والاستقالات من 25 إلى 24", "يوم 14 تُرسل الشيت فتختفي الأسماء من القائمة", "ملحق التجديد يقرأ من شيت الماستر: اختر الموظف وتُكتب بياناته وتواريخه وحدها", "شاشة الملفات بشكل جديد: ضع أي شيت في المنتصف والسيستم يتعرّف عليه", "ملف الموظف (Alt + P) بشكل أوضح: البيانات أولًا والأزرار في ثلاثة صفوف", "عنوان الموظف يُحفظ من العقد، ويُكتب وحده في الإنذارات وخطابات إنهاء التعاقد", "السيستم يفتح في تاب واحد فقط، حتى لا يضيع شغلك", "الرقم القومي الخطأ يمنع طباعة العقد", "الخانة الخطأ في Manpower تصبح حمراء ويظهر السبب", "مطابقة شهرية مع شيت الماستر، دون التعيينات الجديدة"], "note": "إذا لم تفعّل Outlook بعد، فافتح أي إيميل واضغط «فتح في Outlook»، وستظهر لك خطوات التفعيل مرة واحدة فقط."};
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); else if (e.data === "notes" && e.ports && e.ports[0]) e.ports[0].postMessage(NOTES); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { e.respondWith(caches.open(V).then((c) => c.match("index.html")).then((m) => m || fetch(r))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(r, { ignoreSearch: true })).then((m) => m || fetch(r)));
});
