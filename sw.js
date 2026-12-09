/* Service worker: lets Talkly open offline once it has been visited.
 * Bump VERSION whenever files change so phones pick up the update. */
const VERSION = "talkly-v16";
// Small state the page shares with the worker for reminders (kept across app updates).
const STATE_CACHE = "talkly-state";
const STATE_URL = "./__state.json";
const FILES = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/data.js",
  "./js/data-a1.js",
  "./js/data-a2.js",
  "./js/data-b1.js",
  "./js/data-extra.js",
  "./js/data-dialogs.js",
  "./js/data-words.js",
  "./js/firebase-config.js",
  "./js/cloud.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== STATE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first for our own files (fresh content when online), cache as fallback offline.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!own && !font) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok || res.type === "opaque") {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});

/* ---------- Daily reminders ----------
 * Chrome on Android (installed app) wakes the worker with "periodicsync" roughly once a day;
 * the exact moment is chosen by the browser. The worker reads the state the page saved and
 * reminds only if today's plan is not done yet and the chosen hour has passed. */
const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

async function readState() {
  try {
    const c = await caches.open(STATE_CACHE);
    const r = await c.match(STATE_URL);
    return r ? await r.json() : null;
  } catch (e) { return null; }
}
async function writeState(s) {
  const c = await caches.open(STATE_CACHE);
  await c.put(STATE_URL, new Response(JSON.stringify(s), { headers: { "Content-Type": "application/json" } }));
}

function reminderText(s) {
  const left = Math.max(0, (s.sayTarget || 20) - (s.said || 0));
  if (s.streak > 0) return { title: `Не втрачай серію ${s.streak} 🔥`, body: left ? `Сьогодні ще ${left} фраз уголос — ${s.minutes || 10} хвилин, і план виконано.` : "Залишилось зовсім трохи до виконаного плану." };
  return { title: "Час поговорити англійською 🗣️", body: `${s.minutes || 10} хвилин сьогодні: урок, повторення й кілька фраз уголос.` };
}

async function maybeRemind(force) {
  const s = await readState();
  if (!s || !s.remindOn) return;
  const now = new Date();
  const today = dayNum(now);
  if (!force) {
    if (s.notifiedDay === today) return;
    if (s.planDay === today && s.planDone) return;
    if (now.getHours() < (s.remindHour ?? 19)) return;
  }
  const t = reminderText(s.planDay === today ? s : Object.assign({}, s, { said: 0 }));
  await self.registration.showNotification(t.title, {
    body: t.body, icon: "./icons/icon-192.png", badge: "./icons/icon-192.png",
    tag: "talkly-daily", renotify: true, data: { url: "./#/" }, lang: "uk"
  });
  s.notifiedDay = today;
  await writeState(s);
}

self.addEventListener("periodicsync", (e) => {
  if (e.tag === "talkly-reminder") e.waitUntil(maybeRemind(false));
});

// The page asks the worker to check (while open) or to send a test notification.
self.addEventListener("message", (e) => {
  if (!e.data) return;
  if (e.data.type === "check-reminder") e.waitUntil(maybeRemind(false));
  if (e.data.type === "test-reminder") e.waitUntil(maybeRemind(true));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if (c.url.startsWith(self.registration.scope) && "focus" in c) { c.navigate(url); return c.focus(); } }
      return self.clients.openWindow(url);
    })
  );
});
