(function () {
  "use strict";

  /* =========================================================
   * Helpers
   * ======================================================= */
  // Clickjacking guard: GitHub Pages cannot send frame-ancestors headers, so refuse to run inside
  // someone else's frame and open Talkly on its own instead.
  if (window.top !== window.self) {
    try { window.top.location.replace(window.location.href); } catch (e) {
      document.body.textContent = "Talkly не працює всередині інших сайтів. Відкрий його напряму.";
    }
    return;
  }
  const app = document.getElementById("app");
  const own = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/><path d="M14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
    turtle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 6c-3.9 0-7 2.9-7 6.5V14h14v-1.5C19 8.9 15.9 6 12 6zm8.5 6.2c.9-.2 1.5-.9 1.5-1.7 0-1-1-1.5-2-1.5-.5 0-.9.1-1.3.3.5.9.9 1.9 1 2.9h.8zM4 15l-1.5 3h3l1-3H4zm13.5 0l1 3h3L20 15h-2.5zm-9 0l-.5 2h9l-.5-2h-8z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z"/><path d="M17 11a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'
  };

  function mascot(cls = "", mood = "happy") {
    const mouth = mood === "sad"
      ? '<path d="M48 76q12-9 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
      : '<path d="M46 68q14 13 28 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
    return `<svg class="mascot ${cls}" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M20 14h80a14 14 0 0 1 14 14v46a14 14 0 0 1-14 14H54l-24 20 5-20H20A14 14 0 0 1 6 74V28A14 14 0 0 1 20 14z" fill="#7C5CFF"/>
      <path d="M20 14h80a14 14 0 0 1 14 14v8H6v-8A14 14 0 0 1 20 14z" fill="#8f74ff"/>
      <circle cx="42" cy="46" r="11" fill="#fff"/><circle cx="78" cy="46" r="11" fill="#fff"/>
      <circle cx="44" cy="48" r="5.5" fill="#1d1640"/><circle cx="80" cy="48" r="5.5" fill="#1d1640"/>
      <circle cx="46" cy="45.5" r="1.8" fill="#fff"/><circle cx="82" cy="45.5" r="1.8" fill="#fff"/>
      <circle cx="30" cy="64" r="5" fill="#ff9fc2" opacity=".75"/><circle cx="90" cy="64" r="5" fill="#ff9fc2" opacity=".75"/>
      ${mouth}
      <circle cx="104" cy="16" r="9" fill="#FF9F1C"/><path d="M100 16h8M104 12v8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }
  const logo = () => `<div class="logo">${mascot()}<span>talkly</span></div>`;

  /* =========================================================
   * Course index
   * ======================================================= */
  const COURSE = window.COURSE;
  const LEVELS = {
    A1: { name: "Старт", desc: "Базові розмови: знайомство, покупки, транспорт, готель" },
    A2: { name: "Щоденне життя", desc: "Минуле, лікар, аеропорт, телефон, почуття" },
    B1: { name: "Вільна розмова", desc: "Думки, історії, робота, «а якби», ідіоми" }
  };
  const LEVEL_KEYS = Object.keys(LEVELS);
  COURSE.sort((a, b) => (LEVEL_KEYS.indexOf(a.level) - LEVEL_KEYS.indexOf(b.level)) || ((a.order || 0) - (b.order || 0)));
  const PHRASES = {};
  COURSE.forEach((u, ui) => {
    u.index = ui;
    u.phrases.forEach((p, pi) => { p.id = `${u.id}:${pi}`; p.unit = u; PHRASES[p.id] = p; });
    u.replies.forEach((r) => { r.unit = u; });
  });
  // Key phrases of the listening dialogues join spaced repetition. Each dialogue acts as a
  // small "unit" so the usual exercises can find distractors inside it.
  // Duplicates are merged: a key phrase that the course already teaches (same words) points to
  // the course phrase, and a phrase repeated across dialogues is stored once.
  const DIALOGS = window.DIALOGS || [];
  const phraseKey = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").trim().split(/\s+/).join(" ");
  const wordSet = (s) => new Set(phraseKey(s).split(" "));
  const nearSame = (a, b) => { const A = wordSet(a), B = wordSet(b); let n = 0; A.forEach((w) => { if (B.has(w)) n++; }); return n / Math.max(A.size, B.size) >= 0.85; };
  const KNOWN = {};
  Object.values(PHRASES).forEach((p) => { KNOWN[phraseKey(p.en)] = p; });
  const coursePhrases = Object.values(PHRASES);
  const DEDUP = { merged: 0, kept: 0 };
  DIALOGS.forEach((d) => {
    d.unit = { id: "dlg-" + d.id, title: d.t, phrases: [] };
    d.unit.phrases = d.kp.map(([en, meaning, tip], k) => {
      const key = phraseKey(en);
      const same = KNOWN[key] || coursePhrases.find((c) => nearSame(c.en, en));
      if (same) { DEDUP.merged++; return same; }
      const p = { id: `dlg:${d.id}:${k}`, en, uk: meaning, note: tip, unit: d.unit };
      PHRASES[p.id] = p; KNOWN[key] = p; DEDUP.kept++;
      return p;
    });
  });
  const WORDS = (window.WORDS || []).filter((w) => w.length === 2 && /^[a-z]+$/.test(w[0]));
  Object.keys(window.DRILLS || {}).forEach((uid) => (window.DRILLS[uid] || []).forEach((d) => { d.unit = uid; }));

  /* ---------- Word hints: tap any English word to see its meaning (like Duolingo) ---------- */
  const WMAP = new Map(WORDS.map(([en, uk]) => [en, uk]));
  const EXTRA_WORDS = {
    "i'm": "я (є) — I am", "you're": "ти/ви (є) — you are", "it's": "це (є) — it is", "that's": "це (є) — that is",
    "don't": "не (do not)", "doesn't": "не (does not)", "didn't": "не (минулий час, did not)", "can't": "не можу (cannot)",
    "won't": "не буду (will not)", "i'll": "я буду / я зроблю (I will)", "i'd": "я б (I would)", "i've": "я маю / я вже (I have)",
    "let's": "давай(те) (let us)", "what's": "що (є) — what is", "how's": "як (є) — how is", "there's": "є, там є (there is)",
    "isn't": "не є (is not)", "aren't": "не є (are not)", "wasn't": "не був (was not)", "we're": "ми (є) — we are",
    "they're": "вони (є) — they are", "he's": "він (є)", "she's": "вона (є)", "wanna": "хочу (want to)", "gonna": "збираюся (going to)",
    "gotta": "мушу (got to)", "ok": "окей", "hey": "привіт, гей", "hi": "привіт", "yeah": "ага, так", "wi-fi": "вайфай"
  };
  function wordMeaning(raw) {
    const w = String(raw).toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z']+|[^a-z']+$/g, "");
    if (!w) return null;
    if (EXTRA_WORDS[w]) return { w, uk: EXTRA_WORDS[w] };
    if (WMAP.has(w)) return { w, uk: WMAP.get(w) };
    const base = (b, how) => (WMAP.has(b) ? { w, uk: `${WMAP.get(b)} (${how} від «${b}»)` } : null);
    return (w.endsWith("ies") && base(w.slice(0, -3) + "y", "форма")) || (w.endsWith("es") && base(w.slice(0, -2), "форма"))
      || (w.endsWith("s") && base(w.slice(0, -1), "форма")) || (w.endsWith("ed") && (base(w.slice(0, -2), "минулий час") || base(w.slice(0, -1), "минулий час")))
      || (w.endsWith("ing") && (base(w.slice(0, -3), "форма -ing") || base(w.slice(0, -3) + "e", "форма -ing")))
      || (w.endsWith("'s") && base(w.slice(0, -2), "присвійна форма")) || null;
  }
  // Escapes text and wraps each English word into a tappable hint.
  function hintable(text) {
    return String(text).split(/([A-Za-z][A-Za-z'’-]*)/).map((part, i) => (i % 2 ? `<span class="hw" data-w="${esc(part)}">${esc(part)}</span>` : esc(part))).join("");
  }
  let hintPop = null;
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".hw");
    if (!t) { if (hintPop) { hintPop.remove(); hintPop = null; } return; }
    e.stopPropagation();
    const m = wordMeaning(t.dataset.w);
    if (hintPop) hintPop.remove();
    hintPop = document.createElement("div");
    hintPop.className = "hint-pop";
    hintPop.innerHTML = `<b>${esc(t.dataset.w)}</b> ${m ? `— ${esc(m.uk)}` : `<span class="muted">— цього слова ще немає в словнику; дивись переклад усієї фрази</span>`}`;
    document.body.appendChild(hintPop);
    const r = t.getBoundingClientRect();
    hintPop.style.left = `${Math.max(8, Math.min(window.innerWidth - hintPop.offsetWidth - 8, r.left + window.scrollX))}px`;
    hintPop.style.top = `${r.bottom + window.scrollY + 6}px`;
    say(t.dataset.w);
  }, true);

  /* ---------- «Чому неправильно»: explain the learner's mistake ----------
   * Compares the answer with the correct one word by word and adds short rules for the
   * mistakes Ukrainian speakers make most often (articles, to be, do/does, -s, word order…). */
  const RULES = {
    article: "Артиклі: перед іменником в однині зазвичай стоїть a/an (якийсь) або the (конкретний). В українській їх немає, тому їх легко пропустити.",
    be: "«Бути» (am/is/are) в англійській не пропускають: «Я з Києва» = I am from Kyiv. Але перед звичайним дієсловом am/is/are не ставлять: I work, не I am work.",
    aux: "У питаннях і запереченнях Present/Past Simple потрібне допоміжне do/does/did: Do you work? I don't know. Did you go? Після do/does/did дієслово стоїть у початковій формі: Did you have…? (не had), Does she work? (не works).",
    s3: "Для he/she/it у Present Simple до дієслова додається -s: she works, he likes. Після does/doesn't -s не буде: does she work?",
    plural: "Множина іменників зазвичай з -s: one ticket → two tickets.",
    past: "Минулий час: правильні дієслова + -ed (worked), неправильні мають свою форму (go → went, have → had).",
    to: "Частка to перед дієсловом після want, need, like, try тощо: I want to go. Після can/must/should to не ставлять: I can go.",
    prep: "Прийменники (in, on, at, for, to…) часто не збігаються з українськими. Запам'ятовуй їх у складі фрази: at six, on Monday, in the morning.",
    pron: "Підмет-займенник в англійській не пропускається: «Думаю, так» = I think so; «Йду» = I'm going.",
    will: "Майбутній час і ввічливі прохання: will / would / 'll. «Я візьму» = I'll have.",
    order: "Порядок слів у реченні фіксований: хто → що робить → що/кого → де → коли. «I drink coffee at home every morning».",
    question: "У питанні допоміжне дієслово стоїть перед підметом: Are you…? Do you…? Can I…? What time is it?",
    age: "Вік в англійській — через «бути», а не «мати»: I'm thirty (years old). «I have thirty years» — типова калька з української.",
    irregular: "Це неправильне дієслово: минулий час має власну форму, а не -ed. Найчастіші: go → went, have → had, see → saw, get → got, do → did, come → came, say → said, buy → bought."
  };
  const IRREG = { go: "went", have: "had", has: "had", see: "saw", get: "got", do: "did", come: "came", take: "took", make: "made", say: "said", buy: "bought", eat: "ate", drink: "drank", meet: "met", think: "thought", catch: "caught", leave: "left", feel: "felt", know: "knew", tell: "told", find: "found", give: "gave", write: "wrote", speak: "spoke", begin: "began", run: "ran", sit: "sat", stand: "stood", lose: "lost", pay: "paid", send: "sent", spend: "spent", sleep: "slept", win: "won", wear: "wore", break: "broke", choose: "chose", forget: "forgot", bring: "brought", teach: "taught", fly: "flew", hear: "heard", keep: "kept", put: "put", cut: "cut", let: "let", is: "was", are: "were", am: "was" };
  const RULE_OF = (w) => {
    if (["a", "an", "the"].includes(w)) return "article";
    if (["am", "is", "are", "was", "were", "be", "been"].includes(w)) return "be";
    if (["do", "does", "did"].includes(w)) return "aux";
    if (["will", "would", "shall"].includes(w)) return "will";
    if (w === "to") return "to";
    if (["in", "on", "at", "for", "with", "from", "of", "by", "about", "into", "up", "out", "off"].includes(w)) return "prep";
    if (["i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them"].includes(w)) return "pron";
    return null;
  };
  function multisetDiff(a, b) { const m = new Map(); b.forEach((w) => m.set(w, (m.get(w) || 0) + 1)); return a.filter((w) => { const n = m.get(w) || 0; if (n) { m.set(w, n - 1); return false; } return true; }); }
  function explainMistake(r) {
    const out = []; const rules = new Set();
    if (r.mode === "sentence" || r.mode === "typed") {
      const u = norm(r.user || ""), c = norm(r.answer || "");
      if (!u.length) return [];
      const missing = multisetDiff(c, u), extra = multisetDiff(u, c);
      if (!missing.length && !extra.length && u.join(" ") !== c.join(" ")) {
        out.push("Усі слова правильні, але порядок інший.");
        rules.add(/\?\s*$/.test(r.answer) ? "question" : "order");
      }
      // typos: an extra word that is very close to a missing one
      const typos = [];
      if (r.mode === "typed") extra.slice().forEach((x) => { const m = missing.find((y) => lev(x, y) <= Math.max(1, Math.floor(y.length / 4))); if (m) { typos.push(`«${x}» → «${m}»`); missing.splice(missing.indexOf(m), 1); extra.splice(extra.indexOf(x), 1); } });
      if (typos.length) out.push(`Описка: ${typos.join(", ")}.`);
      // -s endings
      missing.slice().forEach((m) => { const x = extra.find((e) => e + "s" === m || e === m + "s" || e + "es" === m || e === m + "es"); if (x) { out.push(`Закінчення: «${x}» → «${m}».`); rules.add(m.endsWith("s") && !["is", "was", "does", "has"].includes(m) ? (["he", "she", "it"].some((p) => c.includes(p)) ? "s3" : "plural") : "s3"); missing.splice(missing.indexOf(m), 1); extra.splice(extra.indexOf(x), 1); } });
      missing.slice().forEach((m) => { const x = extra.find((e) => m.endsWith("ed") && (e + "ed" === m || e + "d" === m)); if (x) { out.push(`Час дієслова: «${x}» → «${m}».`); rules.add("past"); missing.splice(missing.indexOf(m), 1); extra.splice(extra.indexOf(x), 1); } });
      // irregular verbs: go ↔ went, have ↔ had…
      missing.slice().forEach((m) => { const x = extra.find((e) => IRREG[e] === m || IRREG[m] === e); if (x) { out.push(`Форма дієслова: «${x}» → «${m}».`); rules.add(IRREG[m] === x && c.some((w) => ["did", "do", "does"].includes(w)) ? "aux" : "irregular"); missing.splice(missing.indexOf(m), 1); extra.splice(extra.indexOf(x), 1); } });
      // «I have 30 years» instead of «I'm 30»
      if ((extra.includes("have") || extra.includes("has")) && c.includes("old") && (missing.includes("am") || missing.includes("is") || missing.includes("are"))) rules.add("age");
      if (missing.length) out.push(`Пропущено: ${missing.map((w) => `«${w}»`).join(", ")}.`);
      if (extra.length) out.push(`Зайве: ${extra.map((w) => `«${w}»`).join(", ")}.`);
      missing.forEach((w) => { const k = RULE_OF(w); if (k) rules.add(k); });
      extra.forEach((w) => { const k = RULE_OF(w); if (k) rules.add(k); });
      if (extra.some((w) => ["am", "is", "are"].includes(w))) rules.add("be");
    } else if (r.mode === "word" && r.user && r.want) {
      const a = wordMeaning(r.user), b = wordMeaning(r.want);
      out.push(`Ти обрав «${r.user}»${a ? ` (${a.uk})` : ""}, а тут потрібне «${r.want}»${b ? ` (${b.uk})` : ""}.`);
      const k = RULE_OF(String(r.want).toLowerCase().replace(/^'/, "")) || RULE_OF(String(r.user).toLowerCase());
      if (k) rules.add(k);
    } else if (r.picked && r.picked.en) {
      out.push(`Обраний варіант — це переклад фрази «${r.picked.en}».`);
    }
    rules.forEach((k) => out.push(`📐 ${RULES[k]}`));
    if (r.rule) { const u = COURSE.find((x) => x.id === r.rule); if (u && u.grammar) out.push(`📖 Правило розділу «${u.title}»: ${u.grammar.title}. ${u.grammar.text}`); }
    return out;
  }
  const WORD_SET = 50;

  const LESSON_NAMES =["Нові фрази", "Ще фрази", "Закріплення", "Жива розмова"];
  const NODE_ICONS = ["💬", "🗣️", "🏋️", "🎭"];

  /* =========================================================
   * State
   * ======================================================= */
  const KEY = "talkly-v1";
  const defaults = () => ({
    onboarded: false, name: "", reason: "", level: 0, goal: 20, unlockAll: false,
    xp: 0, streak: 0, lastDay: null,
    daily: null, totals: { speakMs: 0, activeMs: 0, said: 0 }, speakMode: false,
    remind: { on: false, hour: 19 },
    done: {}, srs: {},
    stats: { lessons: 0, talks: 0, spoken: 0, perfect: 0, monologues: 0, words: 0 },
    placed: "A1", exams: {}, sounds: {}, mistakes: {}, monoDone: {}, wsrs: {}, dlgDone: {},
    sound: true, theme: "auto", micOffUntil: 0, micGranted: false, updatedAt: 0, penalty: {},
    days: {}, bestStreak: 0, typeMode: "tiles"
  });
  /* Accounts: a guest keeps progress under KEY; a signed-in Google account gets its own local
   * copy (KEY:uid) that is synced with the cloud, so every account has separate progress. */
  let account = null;            // { uid, name, email } when signed in
  // Open the last signed-in account straight away (no flash of guest progress); Firebase confirms it a moment later.
  try {
    const last = JSON.parse(localStorage.getItem("talkly-account") || "null", safeKeys);
    if (last && typeof last.uid === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(last.uid) && window.TalklyCloud && window.TalklyCloud.available) {
      account = { uid: last.uid, name: String(last.name || "").slice(0, 60), email: String(last.email || "").slice(0, 120) };
    }
  } catch (e) { /* no saved account */ }
  const storageKey = () => (account ? `${KEY}:${account.uid}` : KEY);
  const cloudState = { status: "off", error: "" }; // off | syncing | synced | offline | error
  let S = load();
  function load(key = storageKey()) {
    try { const raw = localStorage.getItem(key); if (raw) return sanitize(JSON.parse(raw, safeKeys)); } catch (e) { /* storage unavailable */ }
    return defaults();
  }
  function safeKeys(k, v) { return k === "__proto__" || k === "constructor" || k === "prototype" ? undefined : v; }
  // Saved progress (local or from the cloud) can be edited by hand or corrupted: drop prototype keys
  // and keep only fields whose type matches the defaults, so bad data can never break or hijack the app.
  function sanitize(input) {
    const saved = input && typeof input === "object" ? JSON.parse(JSON.stringify(input), safeKeys) : null;
    const d = defaults();
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return d;
    Object.keys(d).forEach((k) => {
      if (!own(saved, k)) return;
      const want = d[k], got = saved[k];
      if (want === null) { if (got === null || typeof got === "object" || typeof got === "number") d[k] = got; return; }
      if (typeof want === "object") { if (got && typeof got === "object" && !Array.isArray(got)) d[k] = Object.assign({}, want, got); return; }
      if (typeof got === typeof want) d[k] = got;
    });
    d.name = String(d.name).slice(0, 24);
    if (![10, 20, 30, 50].includes(d.goal)) d.goal = 20;
    if (!["auto", "light", "dark"].includes(d.theme)) d.theme = "auto";
    if (!["A1", "A2", "B1"].includes(d.placed)) d.placed = "A1";
    return d;
  }
  function save() {
    S.updatedAt = Date.now();
    try { localStorage.setItem(storageKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
    if (typeof syncReminderState === "function") syncReminderState();
    if (account) pushCloudSoon();
  }

  // Upload the signed-in account's progress a few seconds after the last change.
  let pushTimer = null;
  function pushCloudSoon(delay = 2500) {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushCloud, delay);
  }
  async function pushCloud() {
    const C = window.TalklyCloud;
    if (!account || !C || !C.available) return;
    const uid = account.uid;
    cloudState.status = "syncing"; showSync();
    try {
      await C.save(uid, JSON.parse(JSON.stringify(S)), S.updatedAt);
      if (account && account.uid === uid) { cloudState.status = "synced"; cloudState.error = ""; }
    } catch (e) {
      cloudState.status = navigator.onLine === false ? "offline" : "error";
      cloudState.error = (e && e.code) || "";
    }
    showSync();
  }
  function showSync() {
    const el = document.getElementById("syncSt");
    if (el) el.textContent = syncLabel();
  }
  function syncLabel() {
    return { off: "", syncing: "⏳ Синхронізація…", synced: "☁️ Прогрес збережено в акаунті", offline: "📴 Немає інтернету — збережу, щойно з'явиться", error: "⚠️ Не вдалося зберегти в хмарі — спробую ще раз" }[cloudState.status] || "";
  }
  window.addEventListener("online", () => { if (account) pushCloudSoon(500); });

  function dayNum(d = new Date()) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  function streakNow() { return S.lastDay !== null && dayNum() - S.lastDay <= 1 ? S.streak : 0; }
  /* ---------- Daily practice plan (replaces XP and hearts) ----------
   * Progress is measured by what actually builds speaking: phrases said aloud, minutes of
   * practice, review done and one new lesson/story. The streak grows only when the plan is done.
   * Mistakes never lock the learner out — they just come back for more practice. */
  const GOAL_MIN = { 10: 5, 20: 10, 30: 15, 50: 20 };
  function daily() {
    if (!S.daily || S.daily.day !== dayNum()) S.daily = { day: dayNum(), said: 0, speakMs: 0, activeMs: 0, lessons: 0, review: 0, complete: false };
    return S.daily;
  }
  function planTargets() { const min = GOAL_MIN[S.goal] || 10; return { min, say: min * 2 }; }
  function planTasks() {
    const d = daily(), t = planTargets();
    const noDue = dueIds().length === 0;
    return [
      { id: "review", icon: "🔁", label: "Повторення фраз", done: d.review > 0 || noDue, info: noDue && !d.review ? "сьогодні нічого не чекає" : "", href: "#/practice" },
      { id: "lesson", icon: "📘", label: "Урок, історія або розмова", done: d.lessons > 0, info: "", href: "#/" },
      { id: "say", icon: "🎤", label: `Сказати вголос ${t.say} фраз`, done: d.said >= t.say, info: `${Math.min(d.said, t.say)}/${t.say}`, pct: d.said / t.say, href: "#/" },
      { id: "time", icon: "⏱️", label: `Займатися ${t.min} хв`, done: d.activeMs >= t.min * 60000, info: `${Math.floor(d.activeMs / 60000)}/${t.min} хв`, pct: d.activeMs / (t.min * 60000), href: "#/" },
      { id: "penalty", icon: "⚖️", label: "Закрити штрафні фрази", done: penaltyCount() === 0, info: penaltyCount() ? `лишилось ${penaltyCount()} — скажи їх правильно вголос` : "штрафів немає", href: "#/practice/penalty" }
    ];
  }

  /* ---------- Penalty phrases (instead of lives) ----------
   * Every mistake turns the correct answer into a «штрафна фраза». Nothing is locked, but the
   * daily plan only counts once every penalty phrase has been said correctly aloud (or typed
   * from audio when there is no microphone). Saying the answer aloud right after the mistake
   * clears it at once, and a lesson without mistakes clears one old penalty. */
  const PENALTY_MAX = 30;
  const penKey = (en) => normStr(en).slice(0, 120);
  function penaltyCount() { return Object.keys(S.penalty || {}).length; }
  function addPenalty(en, uk) {
    en = String(en || "").trim(); if (!en || !/[a-z]/i.test(en)) return null;
    const k = penKey(en); if (!k) return null;
    S.penalty = S.penalty || {};
    if (S.penalty[k]) { S.penalty[k].n++; save(); return k; }
    if (penaltyCount() >= PENALTY_MAX) return null;
    S.penalty[k] = { en: en.slice(0, 200), uk: String(uk || "").slice(0, 200), n: 1, at: Date.now() };
    save();
    return k;
  }
  function clearPenalty(k) { if (S.penalty && S.penalty[k]) { delete S.penalty[k]; save(); return true; } return false; }
  function clearOldestPenalty() {
    const keys = Object.keys(S.penalty || {}).sort((a, b) => S.penalty[a].at - S.penalty[b].at);
    return keys.length ? (clearPenalty(keys[0]), true) : false;
  }
  function checkPlan() {
    const d = daily();
    if (d.complete || !planTasks().every((x) => x.done)) return false;
    d.complete = true;
    markPracticed(2);
    save();
    return true;
  }
  /* ---------- Streak & learning days ----------
   * Like Duolingo, any finished lesson/story/review keeps the streak alive (level 1).
   * A fully completed daily plan marks the day with a star (level 2). */
  function markPracticed(level = 1) {
    const t = dayNum();
    if (S.lastDay !== t) { S.streak = S.lastDay === t - 1 ? S.streak + 1 : 1; S.lastDay = t; }
    S.days = S.days || {};
    S.days[t] = Math.max(S.days[t] || 0, level);
    S.bestStreak = Math.max(S.bestStreak || 0, S.streak);
    save();
  }
  const learnDays = () => Object.keys(S.days || {}).length;
  const dayWord = (n) => (n % 10 === 1 && n % 100 !== 11 ? "день" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "дні" : "днів");
  // Week strip (Mon–Sun) and a 5-week calendar of practice days.
  function weekStrip() {
    const today = dayNum(); const now = new Date(); const dow = (now.getDay() + 6) % 7; // 0 = Monday
    const names = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
    return `<div class="week">${names.map((nm, i) => { const d = today - dow + i; const lv = (S.days || {})[d] || 0; return `<div class="wd ${lv ? "on" : ""} ${lv > 1 ? "star" : ""} ${d === today ? "today" : ""} ${d > today ? "future" : ""}"><span>${nm}</span><i>${lv > 1 ? "⭐" : lv ? "🔥" : d > today ? "" : "·"}</i></div>`; }).join("")}</div>`;
  }
  function calendarHtml() {
    const today = dayNum(); const dow = (new Date().getDay() + 6) % 7;
    const start = today - dow - 28;
    let cells = "";
    for (let d = start; d < start + 35; d++) {
      const lv = (S.days || {})[d] || 0;
      const date = new Date(d * 86400000);
      cells += `<div class="cd ${lv ? "on" : ""} ${lv > 1 ? "star" : ""} ${d === today ? "today" : ""} ${d > today ? "future" : ""}" title="${date.getUTCDate()}.${date.getUTCMonth() + 1}">${date.getUTCDate()}</div>`;
    }
    return `<div class="cal-head">${["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"].map((x) => `<span>${x}</span>`).join("")}</div><div class="cal">${cells}</div>`;
  }
  function streakCard() {
    const st = streakNow();
    return `<div class="card streak-card"><div class="row spread"><h3>🔥 ${st} ${dayWord(st)} поспіль</h3><span class="muted" style="font-weight:800">${practicedToday() ? "сьогодні ✓" : "ще не сьогодні"}</span></div>
      ${weekStrip()}
      <p class="muted" style="margin:10px 0 0;font-weight:600;font-size:14px">${practicedToday() ? "Серію на сьогодні збережено. ⭐ — день з виконаним планом." : "Пройди будь-яке заняття, щоб продовжити серію."} Усього днів навчання: <b>${learnDays()}</b>.</p></div>`;
  }
  const practicedToday = () => !!(S.days && S.days[dayNum()]);
  function logSaid(n = 1) { daily().said += n; S.totals.said += n; save(); }
  function logSpeakMs(ms) { if (ms > 0 && ms < 120000) { daily().speakMs += ms; S.totals.speakMs += ms; } }
  function logActive(ms) { if (ms > 0) { daily().activeMs += Math.min(ms, 45 * 60000); S.totals.activeMs += Math.min(ms, 45 * 60000); } }
  const hoursStr = (ms) => (ms / 3600000).toFixed(ms < 36000000 ? 1 : 0);
  // Legacy name kept so older call sites stay simple: XP is still stored, but never shown.
  function addXp(n) { S.xp += n; save(); }

  function applyTheme() {
    if (S.theme === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = S.theme;
  }

  /* ---------- Spaced repetition ---------- */
  const INTERVALS = [1, 2, 4, 8, 16];
  function srsLearn(id) { if (!S.srs[id]) S.srs[id] = { box: 1, due: dayNum() + 1 }; }
  function srsResult(id, ok) {
    const r = S.srs[id] || { box: 1, due: dayNum() };
    r.box = ok ? Math.min(5, r.box + 1) : 1;
    r.due = dayNum() + INTERVALS[r.box - 1];
    S.srs[id] = r;
  }
  function dueIds() { const t = dayNum(); return Object.keys(S.srs).filter((id) => S.srs[id].due <= t && PHRASES[id]); }

  /* ---------- Path progress ---------- */
  const NODES = [];
  COURSE.forEach((u) => { for (let l = 0; l < 4; l++) NODES.push({ unit: u, l, key: `${u.id}-${l}` }); });
  // A placement test can put the learner straight into A2/B1: lower levels stay open,
  // and the path continues from the first unfinished lesson of the placed level.
  const lvlIdx = (l) => Math.max(0, LEVEL_KEYS.indexOf(l));
  function currentNodeIndex() {
    const p = lvlIdx(S.placed);
    const i = NODES.findIndex((n) => !S.done[n.key] && lvlIdx(n.unit.level) >= p);
    return i === -1 ? NODES.length : i;
  }
  function nodeUnlocked(i) { return S.unlockAll || lvlIdx(NODES[i].unit.level) < lvlIdx(S.placed) || i <= currentNodeIndex(); }
  function levelFinished(level) { return NODES.filter((n) => n.unit.level === level).every((n) => S.done[n.key]); }
  function examUnlocked(level) { return S.unlockAll || levelFinished(level) || lvlIdx(level) < lvlIdx(S.placed); }
  function talkUnlocked(u) { return S.unlockAll || !!S.done[`${u.id}-1`]; }

  /* =========================================================
   * Audio: text-to-speech + sound effects
   * ======================================================= */
  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const all = speechSynthesis.getVoices().filter((v) => /^en[-_](US|GB|AU|CA)/i.test(v.lang));
    const score = (v) => (/natural|neural|online/i.test(v.name) ? 4 : 0) + (/google|aria|jenny|guy|samantha|daniel|libby|sonia/i.test(v.name) ? 2 : 0) + (/en[-_]US/i.test(v.lang) ? 1 : 0);
    voices = all.sort((a, b) => score(b) - score(a));
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function say(text, { slow = false, voice = 0, onend } = {}) {
    if (!("speechSynthesis" in window)) { if (onend) onend(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    if (voices.length) u.voice = voices[voice % Math.min(voices.length, 4)];
    u.rate = slow ? 0.6 : 0.95;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u);
  }
  let actx = null;
  const VIBES = { ok: 25, tick: 15, bad: [70, 50, 70], combo: [20, 40, 20, 40, 40], done: [30, 40, 30, 40, 80] };
  function sfx(kind) {
    if (!S.sound) return;
    try { if (navigator.vibrate && VIBES[kind]) navigator.vibrate(VIBES[kind]); } catch (e) { /* no vibration */ }
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === "ok" ? [[660, 0], [880, 0.09]]
        : kind === "tick" ? [[990, 0]]
          : kind === "combo" ? [[660, 0], [880, 0.07], [1175, 0.14], [1320, 0.21]]
            : kind === "done" ? [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]] : [[220, 0], [180, 0.12]];
      notes.forEach(([f, t]) => {
        const o = actx.createOscillator(); const g = actx.createGain();
        o.type = kind === "bad" ? "sawtooth" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, actx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.08 : 0.18, actx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t + 0.22);
        o.connect(g).connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + 0.25);
      });
    } catch (e) { /* audio unavailable */ }
  }

  /* =========================================================
   * Speech recognition
   * ======================================================= */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = !!SR;
  let activeRec = null;
  function listen({ onInterim, onFinal, onError, onEnd }) {
    if (!SR) { onError && onError("unsupported"); return null; }
    stopListening();
    const rec = new SR();
    rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 4; rec.continuous = false;
    let finalSent = false;
    rec.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      const alts = Array.from(res).map((a) => a.transcript);
      if (res.isFinal) { finalSent = true; onFinal && onFinal(alts); } else onInterim && onInterim(alts[0]);
    };
    rec.onerror = (e) => { onError && onError(e.error); };
    const t0 = Date.now();
    rec.onend = () => { activeRec = null; logSpeakMs(Date.now() - t0); onEnd && onEnd(finalSent); };
    try { rec.start(); activeRec = rec; } catch (e) { onError && onError("start"); }
    return rec;
  }
  function stopListening() { if (activeRec) { try { activeRec.abort(); } catch (e) { /* */ } activeRec = null; } }
  function micOff() { return Date.now() < S.micOffUntil; }

  /* =========================================================
   * Text comparison
   * ======================================================= */
  const CONTR = {
    "i'm": "i am", "you're": "you are", "it's": "it is", "that's": "that is", "what's": "what is", "let's": "let us",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not", "isn't": "is not",
    "aren't": "are not", "i'll": "i will", "i'd": "i would", "i've": "i have", "we're": "we are", "they're": "they are",
    "he's": "he is", "she's": "she is", "there's": "there is", "how's": "how is", "where's": "where is", "who's": "who is",
    "wanna": "want to", "gonna": "going to", "gotta": "got to", "we'll": "we will", "you'll": "you will", "it'll": "it will",
    "that'll": "that will", "we've": "we have", "you've": "you have", "can not": "cannot",
    "im": "i am", "dont": "do not", "cant": "cannot", "thats": "that is", "whats": "what is", "ive": "i have",
    "youre": "you are", "doesnt": "does not", "didnt": "did not", "ill": "i will", "itll": "it will", "okay": "ok", "ya": "you", "ya'll": "you all",
    "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "10": "ten"
  };
  function norm(s) {
    const cleaned = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9' ]+/g, " ");
    return cleaned.split(/\s+/).filter(Boolean).flatMap((w) => {
      w = w.replace(/^'+|'+$/g, "");
      return (CONTR[w] || w).split(" ");
    }).filter(Boolean);
  }
  const normStr = (s) => norm(s).join(" ");
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function sim(a, b) { const x = normStr(a), y = normStr(b); if (!x && !y) return 1; return 1 - lev(x, y) / Math.max(x.length, y.length); }
  const fillName = (s) => String(s).replace(/\{name\}/g, S.name || "Alex");

  function tokens(en) { return en.replace(/\.\.\./g, "").replace(/[.,!?]/g, "").split(/\s+/).filter(Boolean); }

  /* =========================================================
   * Router
   * ======================================================= */
  let cleanup = null;
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  window.addEventListener("hashchange", render);
  function render() {
    if (cleanup) { cleanup(); cleanup = null; }
    $$(".modal-back").forEach((m) => m.remove());
    stopListening();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    applyTheme();
    window.scrollTo(0, 0);
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    const route = parts[0];
    if (!S.onboarded && route !== "welcome") return viewHero();
    switch (route) {
      case "welcome": return viewOnboarding();
      case "lesson": return startLesson(+parts[1], +parts[2]);
      case "talk": return viewTalk(+parts[1]);
      case "practice": return parts[1] === "penalty" ? startPenalty() : startReview(parts[1] === "mistakes");
      case "placement": return startPlacement();
      case "exam": return startExam(parts[1]);
      case "sounds": return viewSounds();
      case "sound": return startSound(+parts[1]);
      case "mono": return viewMono(parts[1], +parts[2]);
      case "dialogs": return viewDialogs(parts[1]);
      case "dialog": return viewDialog(parts[1], parts[2]);
      case "words": return viewWords();
      case "wordset": return startWords(parts[1]);
      case "review": return viewReviewHome();
      case "talks": return viewTalks();
      case "profile": return viewProfile();
      case "dict": return viewDict();
      default: return viewHome();
    }
  }

  /* =========================================================
   * App shell (sidebar, stats, mobile nav)
   * ======================================================= */
  function statsHtml() {
    const st = streakNow();
    return `<div class="stats">
      <span class="stat fire ${st ? "" : "off"}" title="Серія днів"><span class="ico">🔥</span>${st}</span>
      <span class="stat xp" title="Сказано вголос сьогодні"><span class="ico">🎤</span>${daily().said}</span>
      <span class="stat plan" title="Щоденний план"><span class="ico">✅</span>${planTasks().filter((x) => x.done).length}/${planTasks().length}</span>
    </div>`;
  }
  function navHtml(active) {
    const items = [["", "🏠", "Навчання"], ["review", "🔁", "Повторення"], ["talks", "🎭", "Розмови"], ["sounds", "👄", "Вимова"], ["words", "📚", "Слова"], ["profile", "👤", "Профіль"]];
    return items.map(([r, ico, lbl]) => `<a class="nav-item ${active === r ? "active" : ""}" href="#/${r}"><span class="ico">${ico}</span><span class="lbl">${lbl}</span></a>`).join("");
  }
  function goalCard() {
    const tasks = planTasks(); const doneN = tasks.filter((x) => x.done).length;
    return `<div class="card plan-card">
      <div class="row spread"><h3>Мій план на сьогодні</h3><span class="muted" style="font-weight:800">${doneN}/${tasks.length}</span></div>
      ${tasks.map((x) => `<a class="plan-task ${x.done ? "done" : ""}" href="${x.href}"><span class="pt-check">${x.done ? "✓" : x.icon}</span><span class="pt-label">${esc(x.label)}${x.info ? `<small>${esc(x.info)}</small>` : ""}</span>${!x.done && x.pct !== undefined ? `<span class="pt-bar"><i style="width:${clamp(x.pct * 100, 0, 100)}%"></i></span>` : ""}</a>`).join("")}
      <p class="muted" style="margin:10px 0 0;font-weight:600;font-size:14px">${doneN === tasks.length ? "План виконано! ⭐ Ідеальний день." : "Для серії 🔥 достатньо одного заняття. Усі пункти — ⭐ ідеальний день. Кожна помилка — штрафна фраза: скажи її правильно вголос."}</p>
    </div>`;
  }
  function shell(active, inner, asideExtra = "") {
    const due = dueIds().length;
    app.innerHTML = `
      <div class="topbar-mobile">${logo()}${statsHtml()}</div>
      <div class="shell">
        <nav class="sidebar">${logo()}${navHtml(active)}</nav>
        <main class="main"><div class="main-inner">${inner}</div></main>
        <aside class="aside">
          ${statsHtml()}
          ${streakCard()}
          ${goalCard()}
          <div class="card">
            <h3>🔁 Повторення</h3>
            <p class="muted" style="margin:0 0 12px;font-weight:600;font-size:15px">${due ? `Сьогодні час повторити <b>${due}</b> фраз — так вони переходять у довготривалу пам'ять.` : "Фрази з уроків повертатимуться сюди саме тоді, коли ти почнеш їх забувати."}</p>
            <a class="btn ${due ? "accent" : "ghost"} block" href="#/practice">Повторити</a>
          </div>
          ${asideExtra}
        </aside>
      </div>
      <nav class="bottomnav">${navHtml(active)}</nav>`;
  }

  /* =========================================================
   * Hero + onboarding
   * ======================================================= */
  function viewHero() {
    app.innerHTML = `<div class="hero">
      ${mascot("bounce")}
      <h1>Вчи англійську, якою реально розмовляють</h1>
      <p>Не «London is the capital», а живі фрази з кав'ярні, роботи й small talk. Слухай, говори вголос і проходь рольові діалоги.</p>
      <a class="btn" href="#/welcome">Почати безкоштовно</a>
      ${Cloud().available ? `<button class="btn ghost google-btn" data-signin>${GOOGLE_G} Вже вчуся — увійти через Google</button>` : ""}
      <div class="feature-row">
        <div class="feature"><div class="e">🗣️</div><b>Говориш з першого уроку</b><span>Розпізнавання мовлення перевіряє вимову</span></div>
        <div class="feature"><div class="e">🎭</div><b>Рольові діалоги</b><span>Кав'ярня, співбесіда, small talk</span></div>
        <div class="feature"><div class="e">📚→💬</div><b>Підручник vs життя</b><span>Як кажуть носії насправді</span></div>
        <div class="feature"><div class="e">🔁</div><b>Розумне повторення</b><span>Фрази повертаються, поки не закріпляться</span></div>
      </div>
    </div>`;
    bindAccount();
  }

  function viewOnboarding() {
    const steps = ["intro", "reason", "level", "goal", "name", "how", "perms", "start"];
    const ans = { reason: S.reason, level: S.level, goal: S.goal, name: S.name, start: "" };
    let i = 0;
    const draw = () => {
      const step = steps[i];
      let q = "", body = "", canGo = true;
      if (step === "intro") {
        app.innerHTML = `<div class="hero">${mascot("bounce")}<h1>Привіт! Я Токі 👋</h1><p>Я навчу тебе говорити англійською так, як говорять у житті. Кілька питань — і почнемо.</p><button class="btn" id="next">Продовжити</button></div>`;
        $("#next").onclick = () => { i++; draw(); };
        return;
      }
      if (step === "reason") {
        q = "Навіщо тобі англійська?";
        const opts = [["✈️", "Подорожі"], ["💼", "Робота й кар'єра"], ["🏡", "Переїзд за кордон"], ["🤝", "Спілкування з людьми"], ["🎬", "Фільми без субтитрів"], ["🌱", "Для себе"]];
        body = `<div class="choice-grid">${opts.map(([e, t]) => `<button class="opt ${ans.reason === t ? "sel" : ""}" data-v="${esc(t)}"><span class="e">${e}</span>${esc(t)}</button>`).join("")}</div>`;
        canGo = !!ans.reason;
      }
      if (step === "level") {
        q = "Як добре ти говориш англійською?";
        const opts = ["Я лише починаю", "Знаю трохи слів, але не говорю", "Можу підтримати простий діалог", "Говорю на різні теми, але з паузами", "Говорю впевнено, хочу звучати природніше"];
        body = `<div class="options">${opts.map((t, k) => `<button class="opt ${ans.level === k && ans.levelSet ? "sel" : ""}" data-v="${k}"><span class="e">${"▮".repeat(k + 1)}<span style="opacity:.25">${"▮".repeat(4 - k)}</span></span>${esc(t)}</button>`).join("")}</div>`;
        canGo = !!ans.levelSet;
      }
      if (step === "goal") {
        q = "Скільки часу на день готовий приділяти?";
        const opts = [[10, "5 хв/день", "Легко"], [20, "10 хв/день", "Звичайно"], [30, "15 хв/день", "Серйозно"], [50, "20 хв/день", "Інтенсив"]];
        body = `<div class="options">${opts.map(([xp, t, lbl]) => `<button class="opt ${ans.goal === xp ? "sel" : ""}" data-v="${xp}"><b>${t}</b><span class="right-lbl">${lbl}</span></button>`).join("")}</div>`;
      }
      if (step === "name") {
        q = "Як тебе звати? Співрозмовники в діалогах звертатимуться до тебе на ім'я.";
        body = `<input class="name-input" id="nm" maxlength="24" placeholder="Наприклад, Andrii" value="${esc(ans.name || "")}" autocomplete="given-name">
          <p class="muted" style="font-weight:600">Можна латиницею — так його легше розпізнає мікрофон.</p>`;
        canGo = !!(ans.name && ans.name.trim());
      }
      if (step === "how") {
        q = "Ось як ми будемо вчитися:";
        body = `<div class="list">
          <div class="list-item"><span class="e">💬</span><div><b>Фрази, а не окремі слова</b><span>Цілі вирази, які реально кажуть носії, з поясненням «підручник vs життя».</span></div></div>
          <div class="list-item"><span class="e">🎤</span><div><b>Говориш уголос</b><span>Мікрофон перевіряє, чи тебе зрозуміють. Найкраще працює в Chrome або Edge.</span></div></div>
          <div class="list-item"><span class="e">🎭</span><div><b>Жива розмова в кінці кожного розділу</b><span>Ти відповідаєш своїми словами — не вибором з кнопок.</span></div></div>
          <div class="list-item"><span class="e">✅</span><div><b>Щоденний план замість балів</b><span>Повторення, урок, ${(GOAL_MIN[ans.goal] || 10) * 2} фраз уголос і ${GOAL_MIN[ans.goal] || 10} хв практики. Помилки нічого не забирають — вони просто повертаються на тренування.</span></div></div>
        </div>`;
      }
      if (step === "perms") {
        q = "Дозволь мікрофон і нагадування — так Talkly допоможе говорити щодня.";
        body = permsHtml() + `<p class="muted" style="font-weight:600;margin-top:12px">Можна пропустити й увімкнути пізніше в профілі.</p>`;
      }
      if (step === "start") {
        q = "З чого почнемо?";
        const rec = ans.level >= 1 ? "test" : "basics";
        body = `<div class="options">
          <button class="opt ${ans.start === "basics" ? "sel" : ""}" data-v="basics"><span class="e">📗</span><div><b>З основ${rec === "basics" ? " (радимо)" : ""}</b><br><span class="muted" style="font-weight:600;font-size:15px">Перший урок рівня A1 — знайомство й привітання.</span></div></button>
          <button class="opt ${ans.start === "test" ? "sel" : ""}" data-v="test"><span class="e">🧭</span><div><b>Визначити мій рівень${rec === "test" ? " (радимо)" : ""}</b><br><span class="muted" style="font-weight:600;font-size:15px">15 питань, ~3 хвилини. Відкриє курс з твого рівня.</span></div></button>
        </div>`;
        canGo = !!ans.start;
      }
      const pct = (i / (steps.length - 1)) * 100;
      app.innerHTML = `<div class="onb">
        <div class="lesson-top"><button class="icon-btn" id="back" aria-label="Назад">${ICON.back}</button><div class="progress"><i style="width:${pct}%"></i></div></div>
        <div class="onb-body">
          <div class="onb-q">${mascot()}<div class="bubble">${esc(q)}</div></div>
          ${body}
        </div>
        <div class="lesson-foot"><div class="foot-inner"><span></span><button class="btn" id="next" ${canGo ? "" : "disabled"}>${step === "start" ? (ans.start === "test" ? "Почати тест" : "Почати перший урок") : "Продовжити"}</button></div></div>
      </div>`;
      $("#back").onclick = () => { if (i > 0) { i--; draw(); } else go("#/"); };
      $$(".opt[data-v]").forEach((b) => b.onclick = () => {
        const v = b.dataset.v;
        if (step === "reason") ans.reason = v;
        if (step === "level") { ans.level = +v; ans.levelSet = true; }
        if (step === "goal") ans.goal = +v;
        if (step === "start") ans.start = v;
        draw();
      });
      const nm = $("#nm");
      if (step === "perms") bindPerms();
      if (nm) { nm.focus(); nm.oninput = () => { ans.name = nm.value; $("#next").disabled = !nm.value.trim(); }; nm.onkeydown = (e) => { if (e.key === "Enter" && nm.value.trim()) $("#next").click(); }; }
      $("#next").onclick = () => {
        if (i < steps.length - 1) { i++; draw(); return; }
        Object.assign(S, { reason: ans.reason, level: ans.level, goal: ans.goal, name: ans.name.trim(), onboarded: true });
        save();
        go(ans.start === "test" ? "#/placement" : "#/lesson/0/0");
      };
    };
    draw();
  }

  /* =========================================================
   * Home: learning path
   * ======================================================= */
  function viewHome() {
    const cur = currentNodeIndex();
    const offsets = [0, 60, 90, 60, 0, -60, -90, -60];
    let html = `<div class="mobile-goal">${streakCard()}${installCard()}${goalCard()}</div>`;
    let lastLevel = null;
    COURSE.forEach((u, ui) => {
      if (u.level !== lastLevel) {
        lastLevel = u.level;
        const lp = levelProgress(u.level);
        html += `<div class="level-head" id="lvl-${u.level}">
          <div class="lv-badge">${u.level}</div>
          <div><h2>${esc(LEVELS[u.level].name)}</h2><p>${esc(LEVELS[u.level].desc)}</p>
          <div class="goal-bar" style="height:10px;margin-top:8px"><i style="width:${lp.pct}%;background:var(--ok)"></i></div>
          <span class="muted" style="font-size:13px;font-weight:800">${lp.done}/${lp.total} уроків</span></div>
        </div>`;
      }
      html += `<div class="unit-banner" style="background:${u.color}">
        <div><div class="lbl">${u.level} · Розділ ${ui + 1}</div><h2>${esc(u.title)}</h2><p>${esc(u.sub)}</p></div>
        <div class="banner-side"><div class="big">${u.icon}</div>${u.grammar ? `<button class="guide-btn" data-guide="${ui}">📖 Посібник</button>` : ""}</div>
      </div><div class="path">`;
      for (let l = 0; l < 4; l++) {
        const idx = ui * 4 + l; const key = `${u.id}-${l}`;
        const done = !!S.done[key]; const unlocked = nodeUnlocked(idx); const isCur = idx === cur;
        const off = offsets[(idx) % offsets.length];
        html += `<div class="node-wrap" style="--off:${off}">
          ${isCur ? `<div class="start-bubble" style="--c:${u.color}">${idx === 0 && !S.stats.lessons ? "Почати" : "Далі"}</div>` : ""}
          <button class="node ${l === 3 ? "talk" : ""} ${done ? "done" : ""} ${unlocked ? "" : "locked"} ${isCur ? "current" : ""}" style="--c:${u.color}" data-u="${ui}" data-l="${l}" aria-label="${esc(LESSON_NAMES[l])}" ${unlocked ? "" : "aria-disabled=\"true\""}>
            ${done ? "✓" : unlocked ? NODE_ICONS[l] : "🔒"}
          </button>
          <div class="node-label">${esc(LESSON_NAMES[l])}</div>
        </div>`;
      }
      html += `</div>`;
      if (!COURSE[ui + 1] || COURSE[ui + 1].level !== u.level) {
        const open = examUnlocked(u.level); const best = S.exams[u.level];
        html += `<div class="exam-card ${open ? "" : "locked"}">
          <div class="e">${best >= 80 ? "🏆" : open ? "🎓" : "🔒"}</div>
          <div><b>Іспит рівня ${u.level}</b><span>${best !== undefined ? `Найкращий результат: ${best}%${best >= 80 ? " — рівень підтверджено!" : " — потрібно 80%"}` : open ? "20 питань з усього рівня. Склади на 80%, щоб підтвердити рівень." : "Відкриється, коли пройдеш усі уроки рівня."}</span></div>
          <button class="btn ${open ? "accent" : "ghost"}" data-exam="${u.level}" ${open ? "" : "disabled"}>${best !== undefined ? "Ще раз" : "Скласти"}</button>
        </div>`;
      }
    });
    html += `<div class="card" style="margin-top:40px;text-align:center"><h3>🏁 Фініш курсу — рівень B1</h3><p class="muted" style="margin:0;font-weight:600">Пройшовши всі ${COURSE.length} розділів, ти зможеш вільно говорити на щоденні теми. Далі — тільки практика з живими людьми!</p></div>`;
    const lvlDialogs = DIALOGS.filter((d) => d.lvl === (S.placed || "A1"));
    const dday = lvlDialogs.length ? lvlDialogs[dayNum() % lvlDialogs.length] : null;
    const wdue = wordDue().length;
    const extraCards = (dday ? `<div class="card"><h3>📖 Історія дня</h3><p class="muted" style="margin:0 0 12px;font-weight:600;font-size:15px">«${esc(dday.t)}» · ${esc(dday.lvl)} · ${dday.lines.length} реплік</p><a class="btn ghost block" href="#/dialog/${esc(dday.id)}/story">${S.dlgDone[dday.id] ? "Ще раз ✓" : "Почати"}</a></div>` : "") +
      (WORDS.length ? `<div class="card"><h3>📚 Слова</h3><p class="muted" style="margin:0 0 12px;font-weight:600;font-size:15px">Вивчено ${Object.keys(S.wsrs).length} з ${WORDS.length} найчастіших слів${wdue ? `, ${wdue} чекають повторення` : ""}.</p><a class="btn ${wdue ? "accent" : "ghost"} block" href="${wdue ? "#/wordset/due" : "#/words"}">${wdue ? "Повторити слова" : "Вчити слова"}</a></div>` : "");
    const tip = extraCards + `<div class="card"><h3>💡 Чому це працює</h3><p class="muted" style="margin:0;font-weight:600;font-size:15px">Носії говорять «шматками» — готовими фразами. Вивчаючи цілі фрази й одразу промовляючи їх, ти будуєш швидкий доступ до мови, а не перекладаєш у голові слово за словом.</p></div>`;
    shell("", html, installCard() + tip);
    bindInstall();
    $$(".node").forEach((b) => b.onclick = () => {
      if (b.classList.contains("locked")) { toast("Спочатку пройди попередні уроки 🔒"); return; }
      const ui = +b.dataset.u, l = +b.dataset.l;
      go(l === 3 ? `#/talk/${ui}` : `#/lesson/${ui}/${l}`);
    });
    $$("[data-guide]").forEach((b) => b.onclick = () => showGuide(COURSE[+b.dataset.guide]));
    $$("[data-exam]").forEach((b) => b.onclick = () => go(`#/exam/${b.dataset.exam}`));
    const curBtn = $(".node.current");
    if (curBtn && cur > 2) curBtn.scrollIntoView({ block: "center" });
  }

  /* =========================================================
   * Lesson / exercise engine
   * ======================================================= */
  function levelProgress(level) {
    const nodes = NODES.filter((n) => n.unit.level === level);
    const done = nodes.filter((n) => S.done[n.key]).length;
    return { done, total: nodes.length, pct: Math.round((done / nodes.length) * 100) };
  }
  function grammarHtml(g) {
    return `<div class="grammar"><div class="g-title">📐 ${esc(g.title)}</div><p>${esc(g.text)}</p>
      <div class="g-ex">${g.ex.map(([en, uk]) => `<div class="phrase-row"><button class="inline-play" data-say="${esc(en)}" aria-label="Прослухати">${ICON.speaker}</button><div class="p"><b>${esc(en)}</b><span>${esc(uk)}</span></div></div>`).join("")}</div></div>`;
  }
  function showGuide(u) {
    const html = `${u.grammar ? grammarHtml(u.grammar) : ""}
      <h4 style="margin:18px 0 6px">💬 Фрази розділу</h4>
      <div class="phrase-list">${u.phrases.map((p) => `<div class="phrase-row"><button class="inline-play" data-say="${esc(p.en)}" aria-label="Прослухати">${ICON.speaker}</button><div class="p"><b>${esc(p.en)}</b><span>${esc(p.uk)}${p.note ? ` — ${esc(p.note)}` : ""}</span></div></div>`).join("")}</div>`;
    modal({ title: `📖 ${u.title}`, html, wide: true, buttons: [{ label: "Зрозуміло", onClick: () => {} }] });
  }

  function wordsPool(p) {
    const own = new Set(tokens(p.en).map((w) => w.toLowerCase()));
    const pool = new Set();
    // Phrases without a unit (dialogue lines, penalties, mistake review) borrow distractors from common words.
    const src = p.unit && p.unit.phrases ? p.unit.phrases : shuffle(Object.values(PHRASES)).slice(0, 8);
    src.forEach((q) => { if (q !== p) tokens(q.en).forEach((w) => { if (!own.has(w.toLowerCase())) pool.add(w.toLowerCase()); }); });
    return shuffle(Array.from(pool));
  }
  function otherPhrases(p, n) { return shuffle(p.unit.phrases.filter((q) => q !== p)).slice(0, n); }

  function buildLessonItems(u, l) {
    const items = [];
    if (l < 2) {
      const set = u.phrases.slice(l * 4, l * 4 + 4);
      const reps = u.replies.slice(l * 2, l * 2 + 2);
      if (l === 0 && u.grammar) items.push({ type: "grammar", g: u.grammar });
      set.forEach((p, k) => { items.push({ type: "intro", p }); items.push({ type: k % 2 ? "gap" : "listen", p }); });
      let practice = set.map((p, k) => ({ type: k === 1 ? "hearbuild" : "build", p }));
      practice.push({ type: "match", pairs: set.map((p) => [p.en, p.uk]) });
      const sp = shuffle(set);
      sp.slice(0, 2).forEach((p) => practice.push({ type: "speak", p }));
      practice.push({ type: "shadow", p: sp[2] });
      practice.push({ type: "type", p: pick(set) });
      const nat = set.filter((p) => p.book);
      if (nat.length) practice.push({ type: "natural", p: pick(nat) });
      reps.forEach((r) => practice.push({ type: "reply", r }));
      const dr = (window.DRILLS || {})[u.id];
      if (dr && dr[l]) practice.push({ type: "drill", d: dr[l] });
      items.push(...shuffle(practice));
    } else {
      const all = u.phrases;
      const sh = shuffle(all);
      const practice = [];
      sh.slice(0, 3).forEach((p, k) => practice.push({ type: k === 0 ? "hearbuild" : "build", p }));
      practice.push({ type: "match", pairs: shuffle(all).slice(0, 5).map((p) => [p.en, p.uk]) });
      sh.slice(3, 5).forEach((p) => practice.push({ type: "speak", p }));
      sh.slice(5, 7).forEach((p) => practice.push({ type: "shadow", p }));
      sh.slice(7, 8).forEach((p) => practice.push({ type: "type", p }));
      shuffle(all).slice(0, 2).forEach((p) => practice.push({ type: "listen", p }));
      practice.push({ type: "gap", p: pick(all) });
      const nat = all.filter((p) => p.book);
      if (nat.length) practice.push({ type: "natural", p: pick(nat) });
      shuffle(u.replies).slice(0, 2).forEach((r) => practice.push({ type: "reply", r }));
      ((window.DRILLS || {})[u.id] || []).forEach((d) => practice.push({ type: "drill", d }));
      items.push(...shuffle(practice));
    }
    // «More speaking» mode: every second word-tile exercise becomes a say-it-aloud one.
    if (S.speakMode && canListen && !micOff()) {
      let n = 0;
      items.forEach((it) => { if (it.type === "build" && n++ % 2 === 0) it.type = "speak"; });
    }
    return items;
  }

  /* ---------- Placement test & level exams ---------- */
  function levelItems(level, { drills, replies, builds, listens }) {
    const units = COURSE.filter((u) => u.level === level);
    const allDrills = shuffle(units.flatMap((u) => ((window.DRILLS || {})[u.id] || []).map((d) => ({ type: "drill", d, level }))));
    const allReplies = shuffle(units.flatMap((u) => u.replies.map((r) => ({ type: "reply", r, level }))));
    const allPhrases = shuffle(units.flatMap((u) => u.phrases));
    return [
      ...allDrills.slice(0, drills),
      ...allReplies.slice(0, replies),
      ...allPhrases.slice(0, builds).map((p) => ({ type: "build", p, level })),
      ...allPhrases.slice(builds, builds + listens).map((p) => ({ type: "listen", p, level }))
    ];
  }

  function startPlacement() {
    const items = LEVEL_KEYS.flatMap((L) => shuffle(levelItems(L, { drills: 3, replies: 2, builds: 0, listens: 0 })));
    runSession({
      kind: "test", items, color: "#1CB0F6", retry: false, title: "Тест на рівень",
      onFinish: (res) => {
        const score = {};
        LEVEL_KEYS.forEach((L) => { const r = res.results.filter((x) => x.it.level === L); score[L] = r.filter((x) => x.ok).length + "/" + r.length; });
        const okAt = (L) => { const r = res.results.filter((x) => x.it.level === L); return r.filter((x) => x.ok).length >= Math.ceil(r.length * 0.8); };
        let placed = "A1";
        if (okAt("A1")) placed = okAt("A2") ? "B1" : "A2";
        S.placed = placed; save();
        sfx("done");
        app.innerHTML = `<div class="finish">${mascot("bounce")}
          <h1>Твій стартовий рівень: ${placed}</h1>
          <p style="font-weight:800;margin:0">${esc(LEVELS[placed].name)} — ${esc(LEVELS[placed].desc)}</p>
          <div class="finish-stats">${LEVEL_KEYS.map((L) => `<div class="fstat" style="--c:${okAt(L) ? "#2BB673" : "#FF4B4B"}"><div class="h">${L}</div><div class="v">${score[L]}</div></div>`).join("")}</div>
          <p class="muted" style="font-weight:700;max-width:460px">${placed === "A1" ? "Почнемо з основ — так ти закриєш прогалини й заговориш упевнено." : `Рівні нижче ${placed} відкриті — заглядай туди, якщо щось забулося.`}</p>
          <div class="lesson-foot"><div class="foot-inner"><span></span><button class="btn" id="cont">До навчання</button></div></div></div>`;
        $("#cont").onclick = () => go("#/");
      }
    });
  }

  function startExam(level) {
    if (!own(LEVELS, level)) return go("#/");
    if (!examUnlocked(level)) { toast("Спершу пройди всі уроки рівня"); return go("#/"); }
    const items = shuffle(levelItems(level, { drills: 8, replies: 4, builds: 4, listens: 4 }));
    runSession({
      kind: "exam", items, color: "#FF9F1C", retry: false,
      onFinish: (res) => {
        const pct = Math.round((res.results.filter((x) => x.ok).length / res.results.length) * 100);
        const passed = pct >= 80;
        S.exams[level] = Math.max(S.exams[level] || 0, pct);
        if (passed) addXp(50);
        save();
        finishScreen({ xp: passed ? 50 : 0, res: { accuracy: pct, seconds: res.seconds },
          title: passed ? `🏆 Рівень ${level} підтверджено!` : `Іспит ${level}: ${pct}%`,
          note: passed ? `Сертифікат «${LEVELS[level].name}» додано в профіль.` : "Потрібно 80%. Повтори фрази з помилками в «Повторенні» і спробуй ще раз." });
      }
    });
  }

  function startLesson(ui, l) {
    const u = COURSE[ui];
    if (!u || l < 0 || l > 2 || isNaN(l)) return go("#/");
    if (!nodeUnlocked(ui * 4 + l)) return go("#/");
    runSession({
      kind: "lesson", items: buildLessonItems(u, l), color: u.color,
      onFinish: (res) => {
        const key = `${u.id}-${l}`;
        const first = !S.done[key];
        S.done[key] = true;
        S.stats.lessons += 1;
        if (res.mistakes === 0) S.stats.perfect += 1;
        if (l < 2) u.phrases.slice(l * 4, l * 4 + 4).forEach((p) => srsLearn(p.id));
        const xp = (l === 2 ? 15 : 10) + (res.mistakes === 0 ? 5 : 0);
        addXp(xp);
        save();
        const bonus = res.mistakes === 0 && clearOldestPenalty();
        finishScreen({ res, title: res.mistakes === 0 ? "Ідеальний урок!" : "Урок пройдено!", note: bonus ? "Урок без помилок — одну штрафну фразу знято 🎁" : first && l === 1 ? "Відкрито рольовий діалог цього розділу 🎭" : res.mistakes ? (penaltyCount() ? `Помилок: ${res.mistakes}. Лишилось штрафних фраз: ${penaltyCount()} — скажи їх правильно вголос, щоб зарахувати день.` : `Помилок: ${res.mistakes} — усі відпрацьовано в «Роботі над помилками», штрафів немає ✅`) : "" });
      }
    });
  }

  function startReview(mistakesMode = false) {
    if (mistakesMode) {
      const mids = Object.keys(S.mistakes).filter((id) => PHRASES[id]).sort((a, b) => S.mistakes[b] - S.mistakes[a]).slice(0, 10);
      if (!mids.length) { toast("Помилок немає — так тримати! 🎉"); return go("#/review"); }
      const mt = ["build", "speak", "type", "listen", "shadow"];
      const items = shuffle(mids).map((id, k) => ({ type: mt[k % mt.length], p: PHRASES[id], srs: !!S.srs[id], mistake: true }));
      return runSession({
        kind: "review", items, color: "#FF4B4B",
        onFinish: (res) => { addXp(10); save(); finishScreen({ res, counts: "review", title: "Робота над помилками!", note: `Залишилось фраз з помилками: ${Object.keys(S.mistakes).length}` }); }
      });
    }
    let ids = dueIds().sort((a, b) => S.srs[a].due - S.srs[b].due);
    if (ids.length < 5) {
      const extra = Object.keys(S.srs).filter((id) => !ids.includes(id) && PHRASES[id]).sort((a, b) => S.srs[a].box - S.srs[b].box);
      ids = ids.concat(extra).slice(0, 8);
    }
    ids = ids.slice(0, 8);
    if (!ids.length) {
      // Nothing learned yet: practise the phrases of the current unit instead.
      const node = NODES[Math.min(currentNodeIndex(), NODES.length - 1)];
      ids = node.unit.phrases.slice(0, node.l >= 1 ? 8 : 4).map((p) => p.id);
    }
    const types = ["build", "listen", "speak", "type", "shadow", "gap"];
    const items = shuffle(ids).map((id, k) => ({ type: types[k % types.length], p: PHRASES[id], srs: !!S.srs[id] }));
    runSession({
      kind: "review", items, color: "#FF9F1C",
      onFinish: (res) => {
        addXp(10);
        save();
        finishScreen({ res, counts: "review", title: "Повторення завершено!", note: "Повторення — це те, що переводить фрази в довготривалу пам'ять." });
      }
    });
  }

  // Ukrainian translation of the correct answer, when the answer itself is English.
  function translationOf(it, r) {
    if (it.type === "listen" || it.type === "wmean" || it.type === "wctxmean" || it.type === "smean") return "";
    if (it.type === "drill") return it.d && it.d.uk;
    if (it.type === "reply") return "";
    if (it.w) return it.ctx ? (it.ctx.uk || "") : it.w[1];
    if (it.p && it.p.uk && !/^(Твоя репліка|Репліка співрозмовника|Повтори чітко|Скажи правильний|Штрафна фраза)/.test(it.p.uk) && /[а-яіїєґ]/i.test(it.p.uk)) return it.p.uk;
    return "";
  }

  // Under a wrong answer: offer to say the correct phrase aloud right away to cancel the penalty.
  function penaltyBox(fb, k, en) {
    const box = document.createElement("div");
    box.className = "pen-box";
    const mic = canListen && !micOff();
    box.innerHTML = `<div>⚖️ <b>Штрафна фраза:</b> ${esc(en)}</div>
      ${mic ? `<div class="pen-row"><button class="btn ok pen-say" type="button">🎤 Скажи правильно — зніми штраф</button><span class="pen-st"></span></div>`
        : `<div class="pen-st">Закрий її сьогодні в «Штрафних фразах», інакше план дня не зарахується.</div>`}`;
    (fb.querySelector(":scope > div:last-child") || fb).appendChild(box);
    const btn = $(".pen-say", box), st = $(".pen-st", box);
    if (!btn) return;
    btn.onclick = () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      btn.disabled = true; st.textContent = "Слухаю…";
      listen({
        onFinal: (alts) => {
          const best = alts.map((t) => ({ t, s: sim(t, en) })).sort((a, b) => b.s - a.s)[0];
          if (best && best.s >= 0.75) {
            clearPenalty(k); logSaid(); sfx("ok");
            btn.remove(); st.textContent = "✅ Сказано правильно — штраф знято!";
            const sn = $("#saidNow"); if (sn) sn.textContent = daily().said;
          } else { st.textContent = `Почуто «${best ? best.t : ""}». Спробуй ще раз.`; }
        },
        onError: (err) => { st.textContent = err === "not-allowed" ? `Немає доступу до мікрофона. ${MIC_HELP}` : "Не вдалося розпізнати. Спробуй ще раз."; },
        onEnd: () => { if (btn.isConnected) btn.disabled = false; }
      });
    };
  }

  function startPenalty() {
    const keys = Object.keys(S.penalty || {}).sort((a, b) => S.penalty[a].at - S.penalty[b].at).slice(0, 10);
    if (!keys.length) { toast("Штрафних фраз немає 🎉"); return go("#/review"); }
    const mic = canListen && !micOff();
    const items = keys.map((k) => {
      const e = S.penalty[k];
      return { type: mic ? "speak" : "type", p: { en: e.en, uk: e.uk || "Штрафна фраза", unit: null }, onOk: () => clearPenalty(k) };
    });
    runSession({
      kind: "penalty", items, color: "#FF4B4B",
      onFinish: (res) => finishScreen({ res, counts: "review", title: "Штрафні фрази відпрацьовано!", note: penaltyCount() ? `Лишилось штрафних фраз: ${penaltyCount()}` : "Штрафів більше немає 🎉" })
    });
  }

  const INFO_TYPES = ["intro", "grammar", "soundtip", "wintro", "stitle", "sline", "mistakesum"];

  // «Робота над помилками»: a summary of this session's mistakes, then saying each correct answer
  // aloud (or typing it from audio without a microphone). A correct answer clears its penalty.
  function buildFixItems(log) {
    const seen = new Set();
    const list = log.filter((e) => { const k = penKey(e.en); if (!k || seen.has(k)) return false; seen.add(k); return true; }).slice(0, 8);
    if (!list.length) return [];
    const mic = canListen && !micOff();
    return [{ type: "mistakesum", list }].concat(list.map((e) => ({
      type: mic ? "speak" : "type", fix: true,
      p: { en: e.en, uk: e.uk || "Скажи правильний варіант", unit: null },
      onOk: () => clearPenalty(penKey(e.en))
    })));
  }
  function runSession({ kind, items, color, onFinish, retry = true }) {
    const queue = items.slice();
    let graded = items.filter((it) => !INFO_TYPES.includes(it.type)).length;
    const baseGraded = graded;
    let done = 0, mistakes = 0, firstTry = 0, pos = 0, skipped = 0;
    // Mistakes of this session, reviewed in the «Робота над помилками» step at the end.
    const errorsLog = []; let fixDone = false;
    const withFix = !["test", "exam", "penalty"].includes(kind);
    const retried = new Set();
    const results = [];
    const started = Date.now();
    let run = 0, bestRun = 0;   // correct answers in a row (combo)
    const showCombo = (n) => {
      sfx("combo");
      const el = document.createElement("div");
      el.className = "combo-pop";
      el.innerHTML = `🔥 ${n} поспіль!<small>${n >= 10 ? "Неймовірно!" : n >= 5 ? "Ти в ударі!" : "Так тримати!"}</small>`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    };

    app.innerHTML = `<div class="lesson">
      <div class="lesson-top">
        <button class="icon-btn" id="quit" aria-label="Вийти">${ICON.close}</button>
        <div class="progress"><i style="width:0%"></i></div>
        <span class="stat xp" title="Сказано вголос сьогодні"><span class="ico">🎤</span><span id="saidNow">${daily().said}</span></span>
      </div>
      <div class="lesson-body" id="body"></div>
      <div class="lesson-foot" id="foot"><div class="foot-inner">
        <div class="feedback" id="fb"></div>
        <button class="btn ghost skip-btn hidden" id="skip">Пропустити</button>
        <button class="btn" id="main" disabled>Перевірити</button>
      </div></div>
    </div>`;
    const body = $("#body"), foot = $("#foot"), fb = $("#fb"), mainBtn = $("#main"), skipBtn = $("#skip");
    let current = null; let phase = "check";

    $("#quit").onclick = () => modal({
      title: "Вийти з уроку?", text: "Прогрес цього уроку не збережеться.", mood: "sad",
      buttons: [{ label: "Продовжити урок", onClick: () => {} }, { label: "Вийти", cls: "ghost", onClick: () => go("#/") }]
    });

    const onKey = (e) => {
      if ($(".modal-back")) return;
      const inField = e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT");
      if (e.key === "Enter" && !e.shiftKey) {
        if (inField && phase !== "check") return;
        e.preventDefault();
        if (!mainBtn.disabled) mainBtn.click();
        return;
      }
      if (!inField && e.key === " ") {        // Space: listen again
        const pl = $(".play:not(.slow)", body) || $(".inline-play", body);
        if (pl) { e.preventDefault(); pl.click(); }
        return;
      }
      if (!inField && phase === "check" && /^[1-9]$/.test(e.key)) {
        const btn = $$(".opt[data-i], .tile:not(.used)", body)[+e.key - 1];
        if (btn) btn.click();
      }
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => { document.removeEventListener("keydown", onKey); stopListening(); };

    const setProgress = () => { $(".progress > i").style.width = `${(done / graded) * 100}%`; };

    function next() {
      if (pos >= queue.length && withFix && !fixDone && errorsLog.length) {
        fixDone = true;
        const fix = buildFixItems(errorsLog);
        queue.push(...fix);
        graded += fix.filter((x) => !INFO_TYPES.includes(x.type)).length;
        setProgress();
      }
      if (pos >= queue.length) {
        cleanup(); cleanup = null;
        onFinish({ mistakes, results, bestRun, fixed: errorsLog.length, accuracy: Math.round((firstTry / Math.max(1, baseGraded - skipped)) * 100), seconds: Math.round((Date.now() - started) / 1000) });
        return;
      }
      const it = queue[pos++];
      phase = "check";
      foot.className = "lesson-foot";
      fb.innerHTML = "";
      skipBtn.classList.add("hidden");
      mainBtn.className = "btn";
      body.innerHTML = "";
      stopListening();
      const api = {
        ready: (v) => { mainBtn.disabled = !v; },
        skip: (label, fn) => { skipBtn.textContent = label; skipBtn.classList.remove("hidden"); skipBtn.onclick = fn; },
        submit: () => { if (!mainBtn.disabled) mainBtn.click(); },
        color
      };
      let type = it.type;
      // Pronunciation sentences have no unit to build word tiles from: just skip them.
      if ((type === "speak" || type === "shadow") && micOff() && !(it.p && it.p.unit)) { skipped++; done++; setProgress(); next(); return; }
      if (type === "speak" && micOff()) type = "build";
      if (type === "shadow" && (micOff() || !canListen)) type = "type";
      current = RENDER[type](it, body, api);
      if (INFO_TYPES.includes(type)) {
        mainBtn.disabled = false; mainBtn.textContent = "Далі";
        mainBtn.onclick = () => next();
        return;
      }
      mainBtn.textContent = "Перевірити"; mainBtn.disabled = true;
      mainBtn.onclick = () => {
        if (phase !== "check") return;
        const r = current.check();
        if (r.skip) { done++; setProgress(); next(); return; }
        showResult(it, r);
      };
      if (type === "speak" || type === "shadow") {
        api.skip("Не можу говорити зараз", () => {
          S.micOffUntil = Date.now() + 15 * 60 * 1000; save();
          toast("Вправи на говоріння вимкнено на 15 хв");
          skipped++;
          done++; setProgress(); next();
        });
      }
    }

    function showResult(it, r) {
      if (it.track && !retried.has(it)) it.track(r.ok);
      phase = "result";
      $$("button.opt, .tile, textarea, input", body).forEach((el) => { el.disabled = true; });
      stopListening();
      if (r.ok) {
        run++; bestRun = Math.max(bestRun, run);
        if ([3, 5, 8, 12, 20].includes(run)) showCombo(run); else sfx("ok");
        $(".progress").classList.toggle("hot", run >= 3);
        $$(".opt.sel", body).forEach((o) => o.classList.add("right"));
        done++;
        if (!retried.has(it) && !it.fix) { firstTry++; results.push({ it, ok: true }); }
        if (it.mistake && it.p) delete S.mistakes[it.p.id];
        if (it.onOk) it.onOk();
        if (it.srs) srsResult(it.p.id, true);
        foot.className = "lesson-foot ok";
        const trOk = translationOf(it, r);
        fb.innerHTML = `<div class="badge mood">${mascot("", "happy")}</div><div><h4>${pick(["Чудово!", "Супер!", "Так тримати!", "Ідеально!", "Саме так!"])}</h4>${r.note ? `<div class="fb-text">${esc(r.note)}</div>` : ""}${trOk ? `<div class="fb-why">🇺🇦 ${esc(trOk)}</div>` : ""}${r.why ? `<div class="fb-why">${esc(r.why)}</div>` : ""}</div>`;
        mainBtn.className = "btn ok";
        if (r.speak) say(r.speak);
      } else {
        sfx("bad");
        run = 0;
        $(".progress").classList.toggle("hot", false);
        $$(".opt.sel", body).forEach((o) => o.classList.add("wrong"));
        const firstWrong = !retried.has(it) && !it.fix;
        if (!it.fix) mistakes++;
        body.firstElementChild && body.firstElementChild.classList.add("shake");
        if (it.srs) srsResult(it.p.id, false);
        if (firstWrong) results.push({ it, ok: false });
        if (it.p && kind !== "sound") S.mistakes[it.p.id] = (S.mistakes[it.p.id] || 0) + 1;
        if (retry && !retried.has(it)) { retried.add(it); queue.push(it); }
        else { done++; }
        foot.className = "lesson-foot bad";
        const trBad = translationOf(it, r);
        const expl = explainMistake(r);
        fb.innerHTML = `<div class="badge mood">${mascot("", "sad")}</div><div><h4>${esc(r.title || "Неправильно")}</h4><div class="fb-text">Правильна відповідь: ${esc(r.answer || "")} ${r.speak ? `<button class="inline-play" data-say="${esc(r.speak)}" aria-label="Прослухати">${ICON.speaker}</button>` : ""}</div>${trBad ? `<div class="fb-why">🇺🇦 ${esc(trBad)}</div>` : ""}${r.why ? `<div class="fb-why">${esc(r.why)}</div>` : ""}
          ${expl.length ? `<details class="why-box" open><summary>🔍 Чому неправильно</summary><ul>${expl.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}</div>`;
        mainBtn.className = "btn bad";
        if (r.speak) say(r.speak);
        $$("[data-say]", fb).forEach((b) => b.onclick = () => say(b.dataset.say));
        // The correct answer becomes a penalty phrase (not during tests and exams)
        // and goes to the «Робота над помилками» step at the end of the session.
        const penEn = r.speak || (it.p && it.p.en) || it.en || (it.w && it.w[0]) || "";
        const penUk = it.ctx ? (it.ctx.uk || "") : (it.p && it.p.uk) || (it.d && it.d.uk) || (it.w && it.w[1]) || (it.r ? `Відповідь на «${it.r.they}»` : "");
        if (withFix && !it.fix) {
          const k = addPenalty(penEn, penUk);
          if (k) penaltyBox(fb, k, penEn);
          if (firstWrong && penEn) errorsLog.push({ en: penEn, uk: translationOf(it, r) || penUk, user: r.user || (r.picked && r.picked.en) || "", answer: r.answer || penEn, expl: expl.filter((x) => !x.startsWith("📖")).slice(0, 2) });
        }
      }
      const sn = $("#saidNow"); if (sn) sn.textContent = daily().said;
      setProgress();
      skipBtn.classList.add("hidden");
      mainBtn.disabled = false;
      mainBtn.textContent = "Продовжити";
      mainBtn.onclick = () => next();
    }

    next();
  }

  /* ---------- Exercise renderers ---------- */
  function playButtons(text, autoplay = true, voice = 0) {
    const id = "p" + Math.random().toString(36).slice(2, 8);
    setTimeout(() => {
      const a = document.getElementById(id), b = document.getElementById(id + "s");
      if (a) a.onclick = () => say(text, { voice });
      if (b) b.onclick = () => say(text, { slow: true, voice });
      if (autoplay) say(text, { voice });
    }, 0);
    return `<div class="audio-row"><button class="play" id="${id}" aria-label="Прослухати">${ICON.speaker}</button><button class="play small slow" id="${id}s" aria-label="Повільно" title="Повільно">${ICON.turtle}</button></div>`;
  }

  function optionsHtml(opts) {
    return `<div class="options">${opts.map((o, k) => `<button class="opt" data-i="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  }
  function bindOptions(root, api, onPick) {
    let sel = -1;
    $$(".opt[data-i]", root).forEach((b) => b.onclick = () => {
      $$(".opt", root).forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel"); sel = +b.dataset.i; api.ready(true); onPick && onPick(sel);
    });
    return () => sel;
  }

  const RENDER = {
    intro(it, root) {
      const p = it.p;
      root.innerHTML = `<div>
        <div class="ex-kicker">✨ Нова фраза</div>
        <div class="phrase-card">
          ${playButtons(p.en)}
          <p class="big-en">${hintable(p.en)}</p>
          <div class="big-uk">${esc(p.uk)}</div>
          ${p.book ? `<div class="textbook">📕 У підручнику: <s>${esc(p.book)}</s></div>` : ""}
          ${p.note ? `<div class="note"><b>💡 Як насправді:</b> ${esc(p.note)}</div>` : ""}
        </div>
        <p class="muted" style="font-weight:700;margin-top:18px">Повтори вголос 2–3 рази, наслідуючи інтонацію.</p>
      </div>`;
      return null;
    },

    listen(it, root, api) {
      const p = it.p;
      const opts = shuffle([p, ...otherPhrases(p, 2)]);
      root.innerHTML = `<div><div class="ex-kicker">🎧 Аудіювання</div><h2 class="ex-title">Що означає ця фраза?</h2>${playButtons(p.en)}${optionsHtml(opts.map((o) => o.uk))}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === p, answer: p.uk, speak: p.en, picked: opts[sel()], user: opts[sel()].uk }) };
    },

    gap(it, root, api) {
      const p = it.p;
      const toks = tokens(p.en);
      const target = toks.slice().sort((a, b) => b.length - a.length)[0];
      const shown = p.en.replace(new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`), "<span class=\"gap-slot\">____</span>");
      const pool = wordsPool(p).filter((w) => w.length > 2);
      const opts = shuffle([target.toLowerCase(), ...pool.slice(0, 2)]);
      root.innerHTML = `<div><div class="ex-kicker">🧩 Заповни пропуск</div><h2 class="ex-title">${esc(p.uk)}</h2>
        <div class="gap-sentence">${shown.split(/(<span class="gap-slot">____<\/span>)/).map((s) => s.startsWith("<span") ? s : esc(s)).join("")}</div>
        ${optionsHtml(opts)}</div>`;
      const slot = $(".gap-slot", root);
      const sel = bindOptions(root, api, (i) => { slot.textContent = opts[i]; });
      return { check: () => ({ ok: opts[sel()] === target.toLowerCase(), answer: p.en, speak: p.en, user: opts[sel()], want: target.toLowerCase(), mode: "word" }) };
    },

    hearbuild(it, root, api) { return RENDER.build(it, root, api, true); },

    // Tap the pairs: match each English phrase/word with its Ukrainian meaning.
    match(it, root, api) {
      const pairs = it.pairs.map(([en, uk], k) => ({ en, uk, k }));
      const left = shuffle(pairs), right = shuffle(pairs);
      let pick = null, wrong = 0, matched = 0;
      root.innerHTML = `<div><div class="ex-kicker">🧩 Знайди пари</div><h2 class="ex-title">Натисни англійську фразу та її переклад</h2>
        <div class="match-grid">
          <div class="match-col">${left.map((x) => `<button class="opt match-btn" data-side="en" data-k="${x.k}">${esc(x.en)}</button>`).join("")}</div>
          <div class="match-col">${right.map((x) => `<button class="opt match-btn" data-side="uk" data-k="${x.k}">${esc(x.uk)}</button>`).join("")}</div>
        </div></div>`;
      $$(".match-btn", root).forEach((b) => b.onclick = () => {
        if (b.classList.contains("matched")) return;
        if (b.dataset.side === "en") say(pairs[+b.dataset.k].en);
        if (!pick || pick.dataset.side === b.dataset.side) {
          if (pick) pick.classList.remove("sel");
          pick = b; b.classList.add("sel"); return;
        }
        const a = pick; pick = null; a.classList.remove("sel");
        if (a.dataset.k === b.dataset.k) {
          [a, b].forEach((x) => { x.classList.add("matched"); x.disabled = true; });
          sfx("tick"); matched++;
          if (matched === pairs.length) { api.ready(true); setTimeout(() => api.submit(), 350); }
        } else {
          wrong++; sfx("bad");
          [a, b].forEach((x) => { x.classList.add("mismatch"); setTimeout(() => x.classList.remove("mismatch"), 450); });
        }
      });
      return { check: () => ({ ok: true, note: wrong ? `Усі пари знайдено (помилок: ${wrong}) — повтори ці фрази вголос.` : "Усі пари з першої спроби! 🎯", speak: "" }) };
    },

    build(it, root, api, byEar = false) {
      const p = it.p;
      const toks = tokens(p.en);
      const extra = wordsPool(p).slice(0, Math.min(3, Math.max(2, 7 - toks.length)));
      const bank = shuffle(toks.concat(extra)).map((w, i) => ({ w, i }));
      const chosen = [];
      root.innerHTML = byEar
        ? `<div><div class="ex-kicker">👂 Склади почуте</div><h2 class="ex-title">Склади речення, яке чуєш</h2>${playButtons(p.en)}
          <div class="answer-line" id="ans"></div><div class="bank" id="bank"></div></div>`
        : `<div><div class="ex-kicker">🔤 Склади фразу</div><h2 class="ex-title">Як це сказати англійською?</h2>
        <div class="speaker"><div class="who">${mascot("", "happy").replace('class="mascot ', 'style="width:64px;height:64px" class="mascot ')}</div><div class="bubble">${esc(p.uk)}</div></div>
        <div class="answer-line" id="ans"></div><div class="bank" id="bank"></div></div>`;
      const ans = $("#ans", root), bk = $("#bank", root);
      // FLIP animation: a tile flies from where it was to where it lands.
      const fly = (i, from) => {
        const el = $(`.tile[data-i="${i}"]:not(.used)`, root);
        if (!el || !from || !el.animate) return;
        const to = el.getBoundingClientRect();
        el.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }], { duration: 230, easing: "cubic-bezier(.2,.8,.2,1)" });
      };
      const draw = () => {
        bk.innerHTML = bank.map((t) => `<button class="tile ${chosen.includes(t) ? "used" : ""}" data-i="${t.i}">${esc(t.w)}</button>`).join("");
        ans.innerHTML = chosen.map((t) => `<button class="tile" data-i="${t.i}">${esc(t.w)}</button>`).join("");
        $$(".tile", bk).forEach((b) => b.onclick = () => { const t = bank.find((x) => x.i === +b.dataset.i); if (!chosen.includes(t)) { const from = b.getBoundingClientRect(); chosen.push(t); say(t.w); draw(); fly(t.i, from); } });
        $$(".tile", ans).forEach((b) => b.onclick = () => { const from = b.getBoundingClientRect(); const k = chosen.findIndex((x) => x.i === +b.dataset.i); const i = chosen[k].i; chosen.splice(k, 1); draw(); const back = $(`#bank .tile[data-i="${i}"]`, root); if (back && back.animate) { const to = back.getBoundingClientRect(); back.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }], { duration: 230, easing: "cubic-bezier(.2,.8,.2,1)" }); } });
        api.ready(chosen.length > 0);
      };
      draw();
      return { check: () => ({ ok: normStr(chosen.map((t) => t.w).join(" ")) === normStr(p.en), answer: p.en, speak: p.en, user: chosen.map((t) => t.w).join(" "), mode: "sentence" }) };
    },

    // Dictation: by default pick the right word tiles (like Duolingo's word bank);
    // a button switches to typing on the keyboard. The choice is remembered.
    type(it, root, api) {
      const p = it.p;
      let cur = null;
      const kicker = it.fix ? "🎯 Робота над помилками · " : "";
      const switchBtn = (mode) => `<button class="btn ghost mode-switch" type="button">${mode === "tiles" ? "⌨️ Писати з клавіатури" : "🧩 Вибрати плитками"}</button>`;
      const draw = () => {
        const mode = S.typeMode === "keyboard" ? "keyboard" : "tiles";
        api.ready(false);
        if (mode === "tiles") {
          cur = RENDER.build(it, root, api, true);
          const k = $(".ex-kicker", root); if (k) k.textContent = `${kicker}👂 Склади почуте`;
          root.firstElementChild.insertAdjacentHTML("beforeend", switchBtn(mode));
        } else {
          root.innerHTML = `<div><div class="ex-kicker">${kicker}✍️ Диктант</div><h2 class="ex-title">Напиши, що чуєш</h2>${playButtons(p.en)}
            <textarea class="text-answer" id="ta" placeholder="Пиши англійською…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>${switchBtn(mode)}</div>`;
          const ta = $("#ta", root);
          setTimeout(() => ta.focus(), 50);
          ta.oninput = () => api.ready(ta.value.trim().length > 0);
          cur = {
            check: () => {
              const s = sim(ta.value, p.en);
              const exact = normStr(ta.value) === normStr(p.en);
              return { ok: s >= 0.85, answer: p.en, speak: p.en, user: ta.value, mode: "typed", note: !exact && s >= 0.85 ? `Майже! Точно: ${p.en}` : "" };
            }
          };
        }
        $(".mode-switch", root).onclick = () => { S.typeMode = mode === "tiles" ? "keyboard" : "tiles"; save(); draw(); };
      };
      draw();
      return { check: () => cur.check() };
    },

    natural(it, root, api) {
      const p = it.p;
      const third = otherPhrases(p, 1)[0];
      const opts = shuffle([p.en, p.book, third ? third.en : "Nice."]);
      root.innerHTML = `<div><div class="ex-kicker">📕→💬 Підручник чи життя?</div><h2 class="ex-title">Як природно скаже носій: «${esc(p.uk)}»?</h2>${optionsHtml(opts)}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === p.en, answer: p.en, speak: p.en, why: p.note }) };
    },

    reply(it, root, api) {
      const r = it.r;
      const correct = r.options[0];
      const opts = shuffle(r.options);
      root.innerHTML = `<div><div class="ex-kicker">💬 Відповідь у розмові</div><h2 class="ex-title">Що ти відповіси?</h2>
        <div class="speaker"><div class="who">🧑</div><div class="bubble">${hintable(r.they)} <button class="inline-play" id="rp" aria-label="Прослухати">${ICON.speaker}</button><span class="tr hidden" id="rtr">${esc(r.uk)}</span></div></div>
        <button class="btn ghost" id="trb" style="min-height:38px;padding:6px 14px;font-size:12px;margin:-10px 0 18px">Показати переклад</button>
        ${optionsHtml(opts)}</div>`;
      $("#rp", root).onclick = () => say(r.they, { voice: 1 });
      $("#trb", root).onclick = (e) => { $("#rtr", root).classList.remove("hidden"); e.target.remove(); };
      say(r.they, { voice: 1 });
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === correct, answer: correct, speak: correct, why: r.why }) };
    },

    drill(it, root, api) {
      const d = it.d;
      const correct = d.opts[0];
      const opts = shuffle(d.opts);
      const parts = d.q.split("___");
      root.innerHTML = `<div><div class="ex-kicker">📐 Граматика</div><h2 class="ex-title">${esc(d.uk)}</h2>
        <div class="gap-sentence">${esc(parts[0])}<span class="gap-slot">____</span>${esc(parts[1] || "")}</div>${optionsHtml(opts)}</div>`;
      const slot = $(".gap-slot", root);
      const sel = bindOptions(root, api, (i) => { slot.textContent = opts[i]; });
      const full = d.q.replace("___", correct).replace(/\s+'/g, "'");
      return { check: () => ({ ok: opts[sel()] === correct, answer: full, speak: full, user: opts[sel()], want: correct, mode: "word", rule: d.unit }) };
    },

    wintro(it, root) {
      const [en, uk] = it.w;
      const ex = wordExample(en);
      root.innerHTML = `<div><div class="ex-kicker">✨ Нове слово · №${WORDS.indexOf(it.w) + 1} за частотою</div>
        <div class="phrase-card">${playButtons(en)}<p class="big-en">${esc(en)}</p><div class="big-uk">${esc(uk)}</div>
        ${ex ? `<div class="note"><b>Приклад:</b> ${hintable(ex)} <button class="inline-play" data-say="${esc(ex)}" aria-label="Прослухати">${ICON.speaker}</button></div>` : ""}</div></div>`;
      $$("[data-say]", root).forEach((b) => b.onclick = () => say(b.dataset.say));
      return null;
    },

    wmean(it, root, api) {
      const [en, uk] = it.w;
      const opts = shuffle([it.w, ...it.others]);
      root.innerHTML = `<div><div class="ex-kicker">📚 Слово</div><h2 class="ex-title">Що означає «${esc(en)}»?</h2>${playButtons(en)}${optionsHtml(opts.map((o) => o[1]))}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === it.w, answer: `${en} — ${uk}`, speak: en }) };
    },

    wrev(it, root, api) {
      const [en, uk] = it.w;
      const opts = shuffle([it.w, ...it.others]);
      root.innerHTML = `<div><div class="ex-kicker">📚 Слово</div><h2 class="ex-title">Як англійською «${esc(uk)}»?</h2>${optionsHtml(opts.map((o) => o[0]))}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === it.w, answer: `${en} — ${uk}`, speak: en }) };
    },

    whear(it, root, api) {
      const [en, uk] = it.w;
      const opts = shuffle([it.w, ...it.others]);
      root.innerHTML = `<div><div class="ex-kicker">👂 Слово на слух</div><h2 class="ex-title">Яке слово ти чуєш?</h2>${playButtons(en)}${optionsHtml(opts.map((o) => o[0]))}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === it.w, answer: `${en} — ${uk}`, speak: en }) };
    },

    stitle(it, root) {
      const d = it.d;
      root.innerHTML = `<div style="text-align:center">${mascot("bounce")}<div class="ex-kicker" style="justify-content:center">📖 Історія · ${esc(d.lvl)}</div>
        <h2 class="ex-title">${esc(d.t)}</h2>
        <p class="muted" style="font-weight:700">Слухай розмову репліка за реплікою й відповідай на питання по ходу — як у справжній розмові, де треба розуміти контекст.</p>
        <p class="muted" style="font-size:13px;font-weight:600">${DLG_CREDIT}</p></div>`;
      return null;
    },

    sline(it, root) {
      root.innerHTML = `<div><div class="ex-kicker">📖 ${esc(it.d.t)}</div>${storyHistory(it.d, it.k)}
        <div class="msg ${it.who === "Lin" ? "me" : ""} story-now"><div class="av">${it.who === "Lin" ? "🙂" : "🧑"}</div><div class="bubble"><button class="inline-play" id="sl" aria-label="Прослухати">${ICON.speaker}</button> ${hintable(it.en)}</div></div></div>`;
      $("#sl", root).onclick = () => say(it.en, { voice: storyVoice(it.who) });
      say(it.en, { voice: storyVoice(it.who) });
      return null;
    },

    snext(it, root, api) {
      root.innerHTML = `<div><div class="ex-kicker">🔮 Що далі?</div>${storyHistory(it.d, it.k)}
        <h2 class="ex-title" style="font-size:20px;margin-top:16px">${it.who === "Lin" ? "Що логічно сказати далі?" : "Що, найімовірніше, відповість співрозмовник?"}</h2>${optionsHtml(it.opts)}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: it.opts[sel()] === it.en, answer: it.en, speak: it.en, why: "Дивись на попередню репліку: відповідь має продовжувати саме цю думку." }) };
    },

    sgap(it, root, api) {
      const re = new RegExp(`\\b${it.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
      const parts = it.en.split(re);
      root.innerHTML = `<div><div class="ex-kicker">🧩 Встав слово за змістом</div>${storyHistory(it.d, it.k)}
        <div class="msg ${it.who === "Lin" ? "me" : ""} story-now"><div class="av">${it.who === "Lin" ? "🙂" : "🧑"}</div><div class="bubble">${esc(parts[0])}<span class="gap-slot">____</span>${esc(parts.slice(1).join(it.word))}</div></div>
        <div style="margin-top:16px">${optionsHtml(it.opts)}</div></div>`;
      const slot = $(".gap-slot", root);
      const sel = bindOptions(root, api, (i) => { slot.textContent = it.opts[i]; });
      return { check: () => ({ ok: it.opts[sel()].toLowerCase() === it.word.toLowerCase(), answer: it.en, speak: it.en }) };
    },

    shear(it, root, api) {
      root.innerHTML = `<div><div class="ex-kicker">👂 Що прозвучало?</div>${storyHistory(it.d, it.k)}
        <div class="msg ${it.who === "Lin" ? "me" : ""} story-now"><div class="av">${it.who === "Lin" ? "🙂" : "🧑"}</div><div class="bubble"><button class="inline-play" id="sh" aria-label="Прослухати">${ICON.speaker}</button> 🎧 …</div></div>
        <h2 class="ex-title" style="font-size:20px;margin-top:16px">Обери, що ти почув</h2>${optionsHtml(it.opts)}</div>`;
      $("#sh", root).onclick = () => say(it.en, { voice: storyVoice(it.who) });
      say(it.en, { voice: storyVoice(it.who) });
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: it.opts[sel()] === it.en, answer: it.en, speak: "" }) };
    },

    smean(it, root, api) {
      root.innerHTML = `<div><div class="ex-kicker">💡 Зрозумій фразу</div><h2 class="ex-title">Що означає «${esc(it.p.en)}» у цій розмові?</h2>${playButtons(it.p.en)}${optionsHtml(it.opts)}</div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: it.opts[sel()] === it.p.uk, answer: it.p.uk, speak: "", why: it.p.note || "" }) };
    },

    wctx(it, root, api) {
      const [en, uk] = it.w;
      const { ctx } = it;
      const re = new RegExp(`\\b${en}\\b`, "i");
      const parts = ctx.en.split(re);
      const opts = shuffle([en, ...it.others.map((o) => o[0])]);
      root.innerHTML = `<div><div class="ex-kicker">🧩 Слово в контексті</div><h2 class="ex-title">Яке слово пасує в розмові?</h2>
        ${ctx.uk ? `<p class="muted" style="font-weight:700;margin:-10px 0 14px">${esc(ctx.uk)}</p>` : ""}
        <div class="gap-sentence">${esc(parts[0])}<span class="gap-slot">____</span>${esc(parts.slice(1).join(en))}</div>${optionsHtml(opts)}</div>`;
      const slot = $(".gap-slot", root);
      const sel = bindOptions(root, api, (i) => { slot.textContent = opts[i]; });
      return { check: () => ({ ok: opts[sel()] === en, answer: ctx.en, speak: ctx.en, why: `${en} — ${uk}` }) };
    },

    wctxmean(it, root, api) {
      const [en, uk] = it.w;
      const { ctx } = it;
      const re = new RegExp(`\\b(${en})\\b`, "i");
      const html = esc(ctx.en).replace(re, '<span class="hl">$1</span>');
      const opts = shuffle([it.w, ...it.others]);
      root.innerHTML = `<div><div class="ex-kicker">💡 Значення в контексті</div><h2 class="ex-title">Що означає виділене слово в цій фразі?</h2>
        <div class="speaker"><div class="who">🧑</div><div class="bubble"><button class="inline-play" id="cp" aria-label="Прослухати">${ICON.speaker}</button> ${html}</div></div>
        ${optionsHtml(opts.map((o) => o[1]))}</div>`;
      $("#cp", root).onclick = () => say(ctx.en);
      say(ctx.en);
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === it.w, answer: `${en} — ${uk}`, speak: ctx.en, why: ctx.uk ? `Уся фраза: ${ctx.uk}` : "" }) };
    },

    mistakesum(it, root) {
      const n = it.list.length;
      root.innerHTML = `<div><div class="ex-kicker">🎯 Робота над помилками</div>
        <h2 class="ex-title">Розберімо ${n === 1 ? "помилку" : `${n} ${n < 5 ? "помилки" : "помилок"}`} цього заняття</h2>
        <p class="muted" style="font-weight:700;margin:-10px 0 16px">Прочитай пояснення, послухай правильний варіант — далі скажеш кожну фразу вголос. Правильно сказана фраза знімає свій штраф.</p>
        <div class="fix-list">${it.list.map((e) => `<div class="fix-card">
          <div class="row" style="gap:8px"><button class="inline-play" data-say="${esc(e.en)}" aria-label="Прослухати">${ICON.speaker}</button><b>${hintable(e.en)}</b></div>
          ${e.uk ? `<div class="muted" style="font-weight:700">🇺🇦 ${esc(e.uk)}</div>` : ""}
          ${e.user ? `<div class="fix-user">❌ Твоя відповідь: ${esc(e.user)}</div>` : ""}
          ${e.expl.length ? `<ul>${e.expl.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>`).join("")}</div></div>`;
      $$("[data-say]", root).forEach((b) => b.onclick = () => say(b.dataset.say));
      return null;
    },

    soundtip(it, root) {
      const s = it.s;
      root.innerHTML = `<div><div class="ex-kicker">👄 Вимова</div><h2 class="ex-title">${s.icon} ${esc(s.title)}</h2>
        <div class="grammar"><p>${esc(s.tip)}</p>
        <div class="g-ex">${s.pairs.map(([a, b]) => `<div class="phrase-row"><button class="inline-play" data-say="${esc(a)}">${ICON.speaker}</button><b style="min-width:70px">${esc(a)}</b><span class="muted">vs</span><button class="inline-play" data-say="${esc(b)}">${ICON.speaker}</button><b>${esc(b)}</b></div>`).join("")}</div></div>
        <p class="muted" style="font-weight:700;margin-top:18px">Послухай кожну пару кілька разів і повтори вголос, перебільшуючи різницю.</p></div>`;
      $$("[data-say]", root).forEach((b) => b.onclick = () => say(b.dataset.say, { slow: true }));
      return null;
    },

    pair(it, root, api) {
      const [a, b] = it.pair;
      const word = it.answer;
      const opts = shuffle([a, b]);
      root.innerHTML = `<div><div class="ex-kicker">👂 Розрізни звук</div><h2 class="ex-title">Яке слово ти чуєш?</h2>${playButtons(word)}
        <div class="choice-grid">${opts.map((o, k) => `<button class="opt" data-i="${k}" style="justify-content:center;font-size:22px"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div></div>`;
      const sel = bindOptions(root, api);
      return { check: () => ({ ok: opts[sel()] === word, answer: word, speak: word, why: `${a} vs ${b} — послухай ще раз повільно 🐢` }) };
    },

    grammar(it, root) {
      root.innerHTML = `<div><div class="ex-kicker">📐 Граматика розділу</div><h2 class="ex-title">Спершу коротке правило</h2>${grammarHtml(it.g)}
        <p class="muted" style="font-weight:700;margin-top:18px">Прослухай приклади й повтори їх уголос.</p></div>`;
      $$("[data-say]", root).forEach((b) => b.onclick = () => say(b.dataset.say));
      return null;
    },

    shadow(it, root, api) { return RENDER.speak(it, root, api, true); },

    speak(it, root, api, hidden = false) {
      const p = it.p;
      let best = null;
      if (hidden) {
        root.innerHTML = `<div><div class="ex-kicker">🔁 Слухай і повторюй</div><h2 class="ex-title">Повтори те, що почуєш</h2>
        <p class="muted" style="font-weight:700;margin:-12px 0 12px">Тексту не видно — тренуємо слух і вимову одночасно.</p>
        ${playButtons(p.en)}
        <div class="bubble hidden" id="reveal" style="margin-bottom:18px">${esc(p.en)}<span class="tr">${esc(p.uk)}</span></div>
        <div class="mic-area">
          <button class="mic" id="mic">${ICON.mic}<span id="micl">Натисни й повтори</span></button>
          <div class="heard" id="heard"></div>
        </div></div>`;
      } else root.innerHTML = `<div><div class="ex-kicker">${it.fix ? "🎯 Робота над помилками · скажи правильно" : "🎤 Говоріння"}</div><h2 class="ex-title">Скажи вголос</h2>
        <div class="speaker"><div class="who">${mascot().replace('class="mascot ', 'style="width:64px;height:64px" class="mascot ')}</div>
        <div class="bubble"><button class="inline-play" id="sp" aria-label="Прослухати">${ICON.speaker}</button> ${hintable(p.en)}<span class="tr">${esc(p.uk)}</span></div></div>
        <div class="mic-area">
          <button class="mic" id="mic">${ICON.mic}<span id="micl">Натисни й говори</span></button>
          <div class="heard" id="heard"></div>
          ${canListen ? "" : `<p class="muted" style="font-weight:700;text-align:center">Твій браузер не розпізнає мовлення (спробуй Chrome чи Edge). Скажи фразу вголос і натисни «Я сказав(ла)».</p>`}
        </div></div>`;
      if (!hidden) { $("#sp", root).onclick = () => say(p.en); say(p.en); }
      const reveal = () => { const r = $("#reveal", root); if (r) r.classList.remove("hidden"); };
      const mic = $("#mic", root), micl = $("#micl", root), heard = $("#heard", root);
      if (!canListen) {
        micl.textContent = "Я сказав(ла) вголос";
        mic.onclick = () => { best = { text: p.en, s: 1, self: true }; api.ready(true); api.submit(); };
        return { check: () => { S.stats.spoken++; logSaid(); return { ok: true, note: "Чудово, що говориш уголос! 💪", speak: "" }; } };
      }
      const colorize = (text) => {
        const said = new Set(norm(text));
        return tokens(p.en).map((w) => { const ok = norm(w).every((x) => said.has(x)); return `<span class="${ok ? "w-ok" : "w-bad"}">${esc(w)}</span>`; }).join(" ");
      };
      mic.onclick = () => {
        if (mic.classList.contains("listening")) { stopListening(); return; }
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        mic.classList.add("listening");
        micl.innerHTML = `<span class="wave"><i></i><i></i><i></i><i></i><i></i></span> Слухаю…`;
        heard.textContent = "";
        listen({
          onInterim: (t) => { heard.textContent = t; },
          onFinal: (alts) => {
            const scored = alts.map((t) => ({ text: t, s: sim(t, p.en) })).sort((a, b) => b.s - a.s);
            best = scored[0];
            heard.innerHTML = colorize(best.text);
            reveal();
            api.ready(true);
            if (best.s >= 0.75) setTimeout(() => api.submit(), 350);
          },
          onError: (err) => {
            mic.classList.remove("listening");
            micl.textContent = "Спробувати ще";
            heard.textContent = err === "not-allowed" || err === "service-not-allowed" ? `Немає доступу до мікрофона. ${MIC_HELP}` : err === "no-speech" ? "Нічого не почув. Спробуй ще раз." : "Не вдалося розпізнати. Спробуй ще раз.";
          },
          onEnd: () => { mic.classList.remove("listening"); micl.textContent = best ? "Сказати ще раз" : "Натисни й говори"; }
        });
      };
      return {
        check: () => {
          S.stats.spoken++; save();
          reveal();
          const ok = best && best.s >= 0.75;
          if (ok) logSaid();
          return ok
            ? { ok: true, note: best.s >= 0.95 ? "Звучить чисто! 🎯" : `Зараховано (${Math.round(best.s * 100)}% збігу)`, speak: "" }
            : { ok: false, title: "Майже! Спробуй уважніше", answer: p.en, speak: p.en, why: best ? `Почуто: «${best.text}».${(() => { const heard = new Set(norm(best.text)); const miss = tokens(p.en).filter((w) => !norm(w).every((x) => heard.has(x))); return miss.length ? ` Не розпізнано: ${miss.map((w) => `«${w}»`).join(", ")} — послухай ці слова повільно 🐢 і повтори, чітко вимовляючи кінці слів.` : ""; })()}` : "Нічого не почуто — говори ближче до мікрофона й трохи голосніше." };
        }
      };
    }
  };

  /* =========================================================
   * Finish screen
   * ======================================================= */
  // counts: "lesson" (lesson/story/talk), "review" (review, mistakes, words) or "none".
  function finishScreen({ res, title, note, counts = "lesson" }) {
    sfx("done");
    const d = daily();
    logActive(res.seconds * 1000);
    if (counts === "lesson") d.lessons++;
    if (counts === "review") d.review++;
    const wasPracticed = practicedToday();
    markPracticed(1);
    const justCompleted = checkPlan();
    save();
    const mm = Math.floor(res.seconds / 60), ss = String(res.seconds % 60).padStart(2, "0");
    const tasks = planTasks(); const doneN = tasks.filter((x) => x.done).length;
    const t = planTargets();
    app.innerHTML = `<div class="finish">
      ${mascot("bounce")}
      <h1>${esc(title)}</h1>
      ${note ? `<p style="font-weight:800;margin:0;max-width:520px">${esc(note)}</p>` : ""}
      <div class="finish-stats">
        <div class="fstat" style="--c:#FF9F1C"><div class="h">Вголос сьогодні</div><div class="v">🎤 ${d.said}/${t.say}</div></div>
        <div class="fstat" style="--c:#2BB673"><div class="h">Точність</div><div class="v">🎯 ${res.accuracy}%</div></div>
        <div class="fstat" style="--c:#1CB0F6"><div class="h">Час</div><div class="v">⏱ ${mm}:${ss}</div></div>
        ${res.bestRun >= 3 ? `<div class="fstat" style="--c:#FF4B8B"><div class="h">Найкраща серія</div><div class="v">🔥 ${res.bestRun}</div></div>` : ""}
      </div>
      ${res.accuracy >= 80 || justCompleted ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${["#7C5CFF", "#FF9F1C", "#2BB673", "#1CB0F6", "#FF4B8B"][i % 5]};animation-duration:${1.8 + (i % 7) * 0.25}s;animation-delay:${(i % 10) * 0.08}s"></i>`).join("")}</div>` : ""}
      ${!wasPracticed ? `<div class="streak-up"><span class="flame">🔥</span><div><b>${streakNow()} ${dayWord(streakNow())} поспіль!</b><span>${streakNow() === 1 ? "Серію розпочато — повертайся завтра, щоб її продовжити." : "Серію продовжено. Так тримати!"}</span></div></div>` : ""}
      ${justCompleted ? `<p style="font-weight:900;color:var(--ok-dark);font-size:20px;margin:0">⭐ План на сьогодні виконано — ідеальний день!</p>` : `<p class="muted" style="font-weight:800;margin:0">🔥 Серія: ${streakNow()} · План дня: ${doneN}/${tasks.length} · ${esc((tasks.find((x) => !x.done) || {}).label || "")}</p>`}
      <div class="lesson-foot"><div class="foot-inner"><span></span><button class="btn" id="cont">Продовжити</button></div></div>
    </div>`;
    const b = $("#cont"); b.focus(); b.onclick = () => go("#/");
    const onKey = (e) => { if (e.key === "Enter") b.click(); };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);
  }

  /* =========================================================
   * Role-play conversation
   * ======================================================= */
  // A free answer passes when it is close to a model answer, or when it contains a key
  // phrase AND is a real sentence (not just the key word on its own).
  function passFree(text, step) {
    const words = norm(text);
    const n = " " + words.join(" ") + " ";
    const keys = (step.keys || []).map((k) => normStr(fillName(k))).filter(Boolean);
    const keyHit = keys.some((k) => n.includes(" " + k + " ") || n.includes(" " + k));
    const best = Math.max(...step.accept.map((a) => sim(text, fillName(a))));
    const shortest = Math.min(...step.accept.map((a) => norm(fillName(a)).length));
    const minWords = Math.min(3, Math.max(1, shortest - 1));
    const wrongHit = (step.wrong || []).some((w) => { const s = sim(text, fillName(w)); return s >= 0.8 && s > best; });
    return { ok: !wrongHit && (best >= 0.65 || (keyHit && words.length >= minWords)), best };
  }

  function viewTalk(ui) {
    const u = COURSE[ui];
    if (!u) return go("#/talks");
    if (!talkUnlocked(u)) { toast("Спочатку пройди перші два уроки розділу"); return go("#/talks"); }
    const t = u.talk;
    let step = 0, spokenOk = 0, helped = 0;
    const started = Date.now();
    app.innerHTML = `<div class="lesson">
      <div class="lesson-top"><button class="icon-btn" id="quit" aria-label="Вийти">${ICON.close}</button><div class="progress"><i style="width:0%"></i></div></div>
      <div class="lesson-body">
        <div class="ex-kicker">🎭 Жива розмова · ${esc(u.title)}</div>
        <h2 class="ex-title">${esc(t.title)}</h2>
        <div class="scene">📍 ${esc(t.scene)} Говори своїми словами — головне, щоб тебе зрозуміли.</div>
        <div class="chat" id="chat"></div>
        <div id="task"></div>
      </div>
    </div>`;
    const chat = $("#chat"), task = $("#task");
    const youSteps = t.lines.filter((x) => x.you).length;
    let youDone = 0;
    $("#quit").onclick = () => modal({ title: "Завершити розмову?", text: "Прогрес діалогу не збережеться.", mood: "sad", buttons: [{ label: "Продовжити", onClick: () => {} }, { label: "Вийти", cls: "ghost", onClick: () => go("#/") }] });
    let alive = true;
    cleanup = () => { alive = false; stopListening(); };

    const setProg = () => { $(".progress > i").style.width = `${(youDone / youSteps) * 100}%`; };
    const scrollDown = () => setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 30);

    function addThem(line) {
      const text = fillName(line.them);
      const el = document.createElement("div");
      el.className = "msg";
      el.innerHTML = `<div class="av">${t.avatar}</div><div class="bubble tap" title="Натисни на слово — переклад слова, на репліку — переклад фрази">${hintable(text)} <button class="inline-play" aria-label="Прослухати">${ICON.speaker}</button><span class="tr hidden">${esc(fillName(line.uk))}</span></div>`;
      $(".inline-play", el).onclick = (e) => { e.stopPropagation(); say(text, { voice: ui + 1 }); };
      $(".bubble", el).onclick = () => $(".tr", el).classList.toggle("hidden");
      chat.appendChild(el);
      return text;
    }
    function addMe(text, extra = "") {
      const el = document.createElement("div");
      el.className = "msg me";
      el.innerHTML = `<div class="av">🙂</div><div class="bubble">${esc(text)}${extra}</div>`;
      chat.appendChild(el);
    }

    function advance() {
      if (!alive) return;
      if (step >= t.lines.length) return finish();
      const line = t.lines[step];
      if (line.them) {
        const text = addThem(line);
        step++;
        scrollDown();
        const nextIsYou = t.lines[step] && t.lines[step].you;
        if (nextIsYou) { say(text, { voice: ui + 1 }); advance(); return; }
        // Move on when the line has been spoken, with a timer as a fallback
        // (some browsers never fire onend).
        let moved = false;
        const once = () => { if (!moved) { moved = true; setTimeout(advance, 400); } };
        say(text, { voice: ui + 1, onend: once });
        setTimeout(once, 1500 + text.length * 70);
        return;
      }
      showTask(line);
    }

    function showTask(line) {
      const model = fillName(line.accept[0]);
      task.innerHTML = `<div class="task-card">
        <div class="t">🎯 ${esc(line.you)}</div>
        <div class="task-tools">
          ${canListen && !micOff() ? `<button class="btn" id="tmic">${ICON.mic.replace("<svg", '<svg width="20" height="20"')} Сказати</button>` : ""}
          <button class="btn ghost" id="ttype">⌨️ Написати</button>
          <button class="btn accent" id="thelp">🧩 Вибрати варіант</button>
        </div>
        <div id="tzone"></div>
      </div>`;
      scrollDown();
      const zone = $("#tzone", task);
      const accept = (text, how) => {
        const r = passFree(text, line);
        if (!r.ok) {
          sfx("bad");
          zone.innerHTML = `<div class="tip bad">🤔 Здається, це не зовсім те. ${how === "speak" ? `Почуто: «${esc(text)}». ` : ""}Можна сказати так: <b>${esc(model)}</b> <button class="inline-play" id="mp">${ICON.speaker}</button></div>
            <div class="task-tools" style="margin-top:10px"><button class="btn ghost" id="again">Спробувати ще</button><button class="btn ghost" id="use">Використати цей варіант</button></div>`;
          $("#mp", zone).onclick = () => say(model);
          $("#again", zone).onclick = () => { zone.innerHTML = ""; };
          $("#use", zone).onclick = () => { helped++; done(model, ""); };
          return;
        }
        sfx("ok");
        if (how === "speak") { spokenOk++; S.stats.spoken++; logSaid(); }
        const tip = r.best < 0.85 ? `<span class="tr">💬 Носій міг би сказати: ${esc(model)}</span>` : "";
        done(text, tip);
      };
      const done = (text, tip) => {
        addMe(text, tip);
        task.innerHTML = "";
        youDone++; setProg(); step++;
        setTimeout(advance, 500);
      };
      const mic = $("#tmic", task);
      if (mic) mic.onclick = () => {
        if (mic.classList.contains("listening")) { stopListening(); return; }
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        mic.classList.add("listening");
        zone.innerHTML = `<div class="tip"><span class="wave"><i></i><i></i><i></i><i></i><i></i></span> Слухаю… <span id="int"></span></div>`;
        let got = false;
        listen({
          onInterim: (x) => { const i = $("#int", zone); if (i) i.textContent = x; },
          onFinal: (alts) => {
            got = true;
            const bestAlt = alts.map((x) => ({ x, r: passFree(x, line) })).sort((a, b) => (b.r.ok - a.r.ok) || (b.r.best - a.r.best))[0];
            accept(bestAlt.x, "speak");
          },
          onError: (err) => { zone.innerHTML = `<div class="tip bad">${err === "not-allowed" ? `Немає доступу до мікрофона — напиши відповідь або дозволь його. ${esc(MIC_HELP)}` : "Не вдалося розпізнати. Спробуй ще раз або напиши."}</div>`; },
          onEnd: () => { mic.classList.remove("listening"); if (!got && zone.querySelector(".wave")) zone.innerHTML = ""; }
        });
      };
      $("#ttype", task).onclick = () => {
        zone.innerHTML = `<div class="type-row"><input id="tin" placeholder="Напиши англійською…" autocomplete="off" spellcheck="false"><button class="btn" id="tsend">→</button></div>`;
        const inp = $("#tin", zone); inp.focus();
        const send = () => { if (inp.value.trim()) accept(inp.value.trim(), "type"); };
        $("#tsend", zone).onclick = send;
        inp.onkeydown = (e) => { if (e.key === "Enter") send(); };
      };
      $("#thelp", task).onclick = () => {
        helped++;
        const opts = shuffle([model, ...line.wrong.map(fillName)]);
        zone.innerHTML = `<p class="muted" style="font-weight:700;margin:12px 0 8px">Обери варіант (а краще — потім скажи його вголос):</p><div class="options">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span>${esc(o)}</button>`).join("")}</div>`;
        $$(".opt", zone).forEach((b) => b.onclick = () => {
          const o = opts[+b.dataset.k];
          if (o === model) { b.classList.add("right"); say(model); setTimeout(() => done(model, ""), 600); }
          else { b.classList.add("wrong"); sfx("bad"); }
        });
      };
    }

    function finish() {
      const first = !S.done[`${u.id}-3`];
      S.done[`${u.id}-3`] = true;
      S.stats.talks++;
      const xp = 20 + (spokenOk === youSteps ? 10 : 0);
      addXp(xp);
      save();
      setTimeout(() => {
        if (!alive) return;
        cleanup && cleanup(); cleanup = null;
        finishScreen({
          xp, res: { accuracy: Math.round(((youSteps - Math.min(helped, youSteps)) / youSteps) * 100), seconds: Math.round((Date.now() - started) / 1000) },
          title: "Розмову завершено! 🎉",
          note: spokenOk === youSteps ? `Усі відповіді — голосом 🎤 Нове вміння: «${u.sub}»` : first ? `Нове вміння: «${u.sub}». Наступного разу спробуй відповідати голосом — так розмова закріплюється найкраще.` : "Спробуй відповісти голосом на всі репліки."
        });
      }, 1400);
    }

    advance();
  }

  /* =========================================================
   * Talks list, review home, profile
   * ======================================================= */
  function viewTalks() {
    const html = `<h1 class="page-title">Розмови 🎭</h1>
      ${DIALOGS.length ? `<a class="list-item" href="#/dialogs" style="text-decoration:none;color:inherit;margin-bottom:22px;border-color:var(--info)"><span class="e">🎧</span><div><b>Історії — ${DIALOGS.length}</b><span>Живі діалоги A1–B1 у стилі Duolingo Stories: розумій розмову в контексті, слухай, повторюй, набирай почуте.</span></div><span class="go">→</span></a>` : ""}
      <p class="page-sub">Рольові діалоги з реальних ситуацій. Відповідай своїми словами — голосом або текстом. Відкриваються після перших двох уроків розділу.</p>
      <div class="list">${COURSE.map((u, ui) => {
        const open = talkUnlocked(u); const done = S.done[`${u.id}-3`];
        return `<button class="list-item ${open ? "" : "locked"}" data-u="${ui}"><span class="e">${open ? u.talk.avatar : "🔒"}</span><div><b>${esc(u.talk.title)}</b><span>${esc(u.title)} · ${esc(u.talk.scene)}</span></div><span class="go">${done ? "✓" : open ? "→" : ""}</span></button>`;
      }).join("")}</div>
      <h2 class="page-title" style="margin-top:34px;font-size:24px">🎙️ Вільне говоріння</h2>
      <p class="page-sub">Монолог на тему, як в усній частині іспитів. Говори 1–2 хвилини або пиши — програма порахує слова, темп і ключові фрази.</p>
      <div class="list">${LEVEL_KEYS.map((L) => ((window.MONOLOGUES || {})[L] || []).map((m, i) =>
        `<button class="list-item" data-mono="${L}/${i}"><span class="e">${L === "A1" ? "🟢" : L === "A2" ? "🟡" : "🟣"}</span><div><b>${esc(m.title)}</b><span>${L} · від ${m.minWords} слів · ${esc(m.prompt)}</span></div><span class="go">${S.monoDone[`${L}-${i}`] ? "✓" : "→"}</span></button>`).join("")).join("")}</div>`;
    shell("talks", html);
    $$("[data-mono]").forEach((b) => b.onclick = () => go(`#/mono/${b.dataset.mono}`));
    $$(".list-item[data-u]").forEach((b) => b.onclick = () => {
      if (b.classList.contains("locked")) { toast("Пройди перші два уроки цього розділу"); return; }
      go(`#/talk/${b.dataset.u}`);
    });
  }

  /* ---------- Pronunciation ---------- */
  function viewSounds() {
    const list = window.SOUNDS || [];
    const html = `<h1 class="page-title">Вимова 👄</h1>
      <p class="page-sub">Звуки, які українці найчастіше вимовляють неправильно. Слухай мінімальні пари (ship / sheep) і вчися їх розрізняти й вимовляти.</p>
      <div class="list">${list.map((s, i) => `<button class="list-item" data-s="${i}"><span class="e">${s.icon}</span><div><b>${esc(s.title)}</b><span>${esc(s.pairs.slice(0, 3).map((p) => p.join(" / ")).join(" · "))}</span></div><span class="go">${S.sounds[s.id] ? "✓" : "→"}</span></button>`).join("")}</div>`;
    shell("sounds", html);
    $$("[data-s]").forEach((b) => b.onclick = () => go(`#/sound/${b.dataset.s}`));
  }

  function startSound(i) {
    const s = (window.SOUNDS || [])[i];
    if (!s) return go("#/sounds");
    const items = [{ type: "soundtip", s }];
    const drills = [];
    s.pairs.forEach((pair) => { drills.push({ type: "pair", pair, answer: pair[0] }); drills.push({ type: "pair", pair, answer: pair[1] }); });
    items.push(...shuffle(drills));
    s.say.forEach((en) => items.push({ type: "speak", p: { en, uk: "Повтори чітко, стеж за звуком" } }));
    runSession({
      kind: "sound", items, color: "#1CB0F6",
      onFinish: (res) => {
        S.sounds[s.id] = Math.max(S.sounds[s.id] || 0, res.accuracy);
        addXp(10); save();
        finishScreen({ xp: 10, res, title: `${s.icon} ${s.title}`, note: res.accuracy >= 90 ? "Чудово розрізняєш звуки!" : "Повтори цей урок завтра — слух тренується поступово." });
      }
    });
  }

  /* ---------- Free speaking / writing (monologue) ---------- */
  function viewMono(level, i) {
    const M = window.MONOLOGUES || {};
    const m = own(M, level) && Number.isInteger(i) ? M[level][i] : null;
    if (!m) return go("#/talks");
    let transcript = "", interim = "", recording = false, rec = null, startedAt = 0, spokenMs = 0, timer = null;
    const monoStart = Date.now();
    app.innerHTML = `<div class="lesson">
      <div class="lesson-top"><button class="icon-btn" id="quit" aria-label="Вийти">${ICON.close}</button><div class="progress"><i id="mp" style="width:0%"></i></div><span class="stat" style="color:var(--muted)" id="wc">0/${m.minWords} слів</span></div>
      <div class="lesson-body">
        <div class="ex-kicker">🎙️ Вільне говоріння · ${level}</div>
        <h2 class="ex-title">${esc(m.title)}</h2>
        <div class="scene">${esc(m.prompt)} Говори щонайменше ${m.minWords} слів — без підглядання в переклад. Помилки — це нормально!</div>
        <p style="font-weight:800;margin:14px 0 8px">Можна використати:</p>
        <div class="bank" style="justify-content:flex-start;margin-bottom:18px">${m.hints.map((h) => `<span class="tile" style="cursor:default">${esc(h)}</span>`).join("")}</div>
        ${canListen && !micOff() ? `<div class="mic-area"><button class="mic" id="rec">${ICON.mic}<span id="recl">Почати говорити</span></button><div class="muted" style="font-weight:800" id="tm">0:00</div></div>
        <p class="muted" style="font-weight:700;text-align:center">або напиши текстом:</p>` : `<p class="muted" style="font-weight:700">Мікрофон недоступний — напиши відповідь текстом (це теж тренує мовлення).</p>`}
        <textarea class="text-answer" id="txt" placeholder="Тут з'явиться розпізнаний текст — або пиши сам…" spellcheck="false"></textarea>
        <div id="fbm"></div>
      </div>
      <div class="lesson-foot"><div class="foot-inner"><span></span><button class="btn" id="chk" disabled>Перевірити</button></div></div>
    </div>`;
    const txt = $("#txt"), chk = $("#chk"), wc = $("#wc"), mp = $("#mp");
    const update = () => {
      const n = norm(txt.value).length;
      wc.textContent = `${n}/${m.minWords} слів`;
      mp.style.width = `${clamp((n / m.minWords) * 100, 0, 100)}%`;
      chk.disabled = n < 3;
    };
    txt.oninput = update;
    const stopRec = () => {
      recording = false;
      if (rec) { try { rec.stop(); } catch (e) { /* */ } }
      if (startedAt) { spokenMs += Date.now() - startedAt; startedAt = 0; }
      clearInterval(timer);
      const b = $("#rec"); if (b) { b.classList.remove("listening"); $("#recl").textContent = "Продовжити говорити"; }
    };
    const startRec = () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      recording = true; startedAt = Date.now();
      transcript = txt.value ? txt.value.trim() + " " : "";
      const b = $("#rec"); b.classList.add("listening"); $("#recl").innerHTML = `<span class="wave"><i></i><i></i><i></i><i></i><i></i></span> Говори… (натисни, щоб зупинити)`;
      timer = setInterval(() => { const ms = spokenMs + (startedAt ? Date.now() - startedAt : 0); $("#tm").textContent = `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`; }, 500);
      const go1 = () => {
        rec = new SR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true;
        rec.onresult = (e) => {
          interim = "";
          for (let k = e.resultIndex; k < e.results.length; k++) {
            const r = e.results[k];
            if (r.isFinal) transcript += r[0].transcript.trim() + ". "; else interim += r[0].transcript;
          }
          txt.value = (transcript + interim).trim(); update();
        };
        rec.onerror = (e) => { if (e.error === "not-allowed") { stopRec(); $("#fbm").innerHTML = `<div class="tip bad">Немає доступу до мікрофона — напиши текстом.</div>`; } };
        rec.onend = () => { if (recording) { try { go1(); } catch (e) { stopRec(); } } };
        rec.start();
      };
      try { go1(); } catch (e) { stopRec(); }
    };
    const rb = $("#rec");
    if (rb) rb.onclick = () => (recording ? stopRec() : startRec());
    let alive = true;
    cleanup = () => { alive = false; recording = false; if (rec) { try { rec.abort(); } catch (e) { /* */ } } clearInterval(timer); };
    $("#quit").onclick = () => go("#/talks");
    chk.onclick = () => {
      if (!alive) return;
      stopRec();
      const text = txt.value;
      const words = norm(text);
      const n = words.length;
      const uniq = new Set(words).size;
      const joined = " " + words.join(" ") + " ";
      const used = m.target.filter((t) => joined.includes(" " + normStr(t) + " ") || joined.includes(" " + normStr(t)));
      const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => norm(s).length > 0);
      const avgLen = sentences.length ? Math.round(n / sentences.length) : n;
      const wpm = spokenMs > 5000 ? Math.round(n / (spokenMs / 60000)) : 0;
      const enough = n >= m.minWords;
      const tips = [];
      if (!enough) tips.push(`Спробуй сказати більше — мінімум ${m.minWords} слів. Додай деталі: де, коли, чому, з ким.`);
      if (used.length < m.target.length) tips.push(`Спробуй вжити: ${m.target.filter((t) => !used.includes(t)).map((t) => `«${t}»`).join(", ")}.`);
      if (uniq / Math.max(1, n) < 0.5 && n > 20) tips.push("Багато повторів. Спробуй синоніми й різні початки речень.");
      if (avgLen > 25) tips.push("Речення дуже довгі — розбий їх на коротші, так легше говорити.");
      if (wpm && wpm < 60) tips.push(`Темп ${wpm} слів/хв — це нормально для початку. Ціль для розмови — 100–130.`);
      if (!tips.length) tips.push("Чудова відповідь! Спробуй повторити її ще раз швидше й упевненіше.");
      const first = !S.monoDone[`${level}-${i}`];
      if (enough) { S.monoDone[`${level}-${i}`] = true; S.stats.monologues++; S.stats.words += n; addXp(15); }
      if (spokenMs) { logSpeakMs(Math.min(spokenMs, 119000)); logSaid(Math.max(1, sentences.length)); }
      logActive(Date.now() - monoStart); daily().lessons++; markPracticed(1); checkPlan(); save();
      save();
      sfx(enough ? "done" : "bad");
      $("#fbm").innerHTML = `<div class="card" style="margin-top:18px">
        <h3>${enough ? "✅ Зараховано!" : "Майже — потрібно трохи більше"}</h3>
        <div class="big-stats" style="margin:8px 0">
          <div class="big-stat"><span class="e">📝</span><div><b>${n}</b><span>слів (ціль ${m.minWords})</span></div></div>
          <div class="big-stat"><span class="e">🔤</span><div><b>${uniq}</b><span>різних слів</span></div></div>
          <div class="big-stat"><span class="e">🎯</span><div><b>${used.length}/${m.target.length}</b><span>ключових фраз</span></div></div>
          <div class="big-stat"><span class="e">⏱️</span><div><b>${wpm || "—"}</b><span>слів/хв</span></div></div>
        </div>
        ${tips.map((t) => `<p style="font-weight:700;margin:6px 0">💡 ${esc(t)}</p>`).join("")}
        ${enough && first ? `<p style="font-weight:800;color:var(--ok-dark)">✅ Зараховано в щоденний план</p>` : ""}
        <p class="muted" style="font-weight:600;font-size:14px;margin-top:10px">Граматику в монолозі програма не перевіряє — вона рахує слова, темп і ключові фрази. Для розбору помилок покажи текст викладачу, носію мови або AI-помічнику.</p>
      </div>`;
      chk.textContent = "Готово"; chk.onclick = () => go("#/talks");
      $("#fbm").scrollIntoView({ behavior: "smooth" });
    };
  }

  /* ---------- Listening dialogues (Everyday English Conversations, CC BY 4.0) ---------- */
  const DLG_CREDIT = `Діалоги: <a href="https://github.com/lin-says/everyday-english-conversations" target="_blank" rel="noopener noreferrer">Everyday English Conversations</a> (Lin Says), ліцензія <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Використано вибірку англійського тексту.`;
  const TOPIC_UK = { daily: "побут", travel: "подорожі", food: "їжа", work: "робота", social: "спілкування" };

  function viewDialogs(level) {
    level = own(LEVELS, level) ? level : (own(LEVELS, S.placed) ? S.placed : "A1");
    const list = DIALOGS.filter((d) => d.lvl === level);
    const doneN = list.filter((d) => S.dlgDone[d.id]).length;
    const html = `<a href="#/talks" class="muted" style="font-weight:800;text-decoration:none">← Розмови</a>
      <h1 class="page-title">Історії 📖</h1>
      <p class="page-sub">${DIALOGS.length} живих побутових діалогів у стилі Duolingo Stories: розмова розгортається репліка за реплікою, а ти по ходу відповідаєш, що буде далі, вставляєш слова й розпізнаєш на слух. Також можна просто слухати, повторювати за дикторами чи набирати почуте.</p>
      <div class="row" style="gap:8px;margin-bottom:16px">${LEVEL_KEYS.map((L) => `<a class="btn ${L === level ? "" : "ghost"}" style="min-height:40px;padding:8px 16px" href="#/dialogs/${L}">${L}</a>`).join("")}<span class="muted" style="font-weight:800;margin-left:auto">${doneN}/${list.length}</span></div>
      <div class="list">${list.map((d) => `<button class="list-item" data-d="${esc(d.id)}"><span class="e">${{ daily: "🏠", travel: "✈️", food: "🍽️", work: "💼", social: "🤝" }[d.topic] || "💬"}</span><div><b>${esc(d.t)}</b><span>${esc(TOPIC_UK[d.topic] || d.topic)} · ${d.lines.length} реплік · ${d.kp.length} ключові фрази</span></div><span class="go">${S.dlgDone[d.id] ? "✓" : "→"}</span></button>`).join("")}</div>
      <p class="muted" style="font-size:13px;font-weight:600;margin-top:18px">${DLG_CREDIT}</p>`;
    shell("talks", html);
    $$("[data-d]").forEach((b) => b.onclick = () => go(`#/dialog/${b.dataset.d}`));
  }

  /* Stories: a dialogue unfolds line by line, Duolingo-Stories style, with questions in between. */
  const STOP = new Set("the a an to of and or but is are was were be been am i you he she it we they my your his her our their me him us them this that these those in on at for with from by as so if do did does not no yes can will would just".split(" "));
  function storyItems(d) {
    const same = DIALOGS.filter((x) => x.lvl === d.lvl && x !== d);
    const otherLines = (who, n, notText) => shuffle(same.flatMap((x) => x.lines.filter(([w, en]) => w === who && en !== notText))).slice(0, n).map(([, en]) => en);
    const gapWord = (en) => tokens(en).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase()) && /^[a-z']+$/i.test(w)).sort((a, b) => b.length - a.length)[0];
    const items = [{ type: "stitle", d }];
    const pattern = ["sline", "snext", "sline", "sgap", "shear", "sline"];
    d.lines.forEach(([who, en], k) => {
      let type = k === 0 ? "sline" : pattern[k % pattern.length];
      if (type === "sgap" && !gapWord(en)) type = "shear";
      const item = { type, d, k, who, en };
      if (type === "snext" || type === "shear") item.opts = shuffle([en, ...otherLines(who, 2, en)]);
      if (type === "sgap") {
        item.word = gapWord(en);
        const pool = shuffle(same.flatMap((x) => x.lines.flatMap(([, l]) => tokens(l))).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase()) && w.toLowerCase() !== item.word.toLowerCase()));
        item.opts = shuffle([item.word, ...Array.from(new Set(pool.map((w) => w.toLowerCase()))).slice(0, 2)]);
      }
      items.push(item);
    });
    d.unit.phrases.slice(0, 2).forEach((p) => {
      // Distractors in the same language as the answer (course phrases have Ukrainian, dialogue ones English notes).
      const fromDlg = p.id.startsWith("dlg:");
      const pool = fromDlg ? same.flatMap((x) => x.unit.phrases).filter((q) => q.id.startsWith("dlg:")) : p.unit.phrases;
      const others = shuffle(pool.filter((q) => q !== p && q.uk !== p.uk)).slice(0, 2);
      items.push({ type: "smean", d, p, opts: shuffle([p.uk, ...others.map((q) => q.uk)]) });
    });
    return items;
  }
  function storyHistory(d, upto) {
    const from = Math.max(0, upto - 4);
    return `<div class="chat story-hist">${from > 0 ? `<div class="muted" style="font-weight:700;text-align:center">…</div>` : ""}${d.lines.slice(from, upto).map(([who, en]) => `<div class="msg ${who === "Lin" ? "me" : ""}"><div class="av">${who === "Lin" ? "🙂" : "🧑"}</div><div class="bubble">${hintable(en)}</div></div>`).join("")}</div>`;
  }
  const storyVoice = (who) => (who === "Lin" ? 0 : 1);

  function startStory(d) {
    runSession({
      kind: "story", items: storyItems(d), color: "#CE82FF", retry: false,
      onFinish: (res) => {
        d.unit.phrases.forEach((p) => srsLearn(p.id));
        S.dlgDone[d.id] = Object.assign(S.dlgDone[d.id] || {}, { story: true });
        addXp(15); save();
        finishScreen({ xp: 15, res, title: "Історію завершено! 📖", note: `«${d.t}» — ключові фрази додано в повторення` });
      }
    });
  }

  function dialogLinePhrases(d) {
    return d.lines.map(([who, en]) => ({ en, uk: who === "Lin" ? "Твоя репліка" : "Репліка співрозмовника", unit: d.unit }));
  }

  function viewDialog(id, mode) {
    const d = DIALOGS.find((x) => x.id === id);
    if (!d) return go("#/dialogs");
    const finishMode = (m, res) => {
      S.dlgDone[d.id] = Object.assign(S.dlgDone[d.id] || {}, { [m]: true });
      addXp(10); save();
      finishScreen({ xp: 10, res, title: m === "shadow" ? "Shadowing завершено! 🔁" : "Диктант завершено! ⌨️", note: d.t });
    };
    if (mode === "story") return startStory(d);
    if (mode === "shadow") {
      return runSession({ kind: "dialog", color: "#1CB0F6", items: dialogLinePhrases(d).map((p) => ({ type: "shadow", p })), onFinish: (res) => finishMode("shadow", res) });
    }
    if (mode === "type") {
      return runSession({ kind: "dialog", color: "#1CB0F6", items: dialogLinePhrases(d).map((p) => ({ type: "type", p })), onFinish: (res) => finishMode("type", res) });
    }
    const voiceOf = (who) => (who === "Lin" ? 0 : 1);
    const html = `<a href="#/dialogs/${esc(d.lvl)}" class="muted" style="font-weight:800;text-decoration:none">← Усі діалоги ${esc(d.lvl)}</a>
      <h1 class="page-title">${esc(d.t)}</h1>
      <p class="page-sub">${esc(d.lvl)} · ${esc(TOPIC_UK[d.topic] || d.topic)}. Спершу послухай без тексту, потім з текстом, потім повтори.</p>
      <div class="task-tools" style="margin-bottom:16px">
        <a class="btn accent" href="#/dialog/${esc(d.id)}/story">📖 Пройти як історію${S.dlgDone[d.id] && S.dlgDone[d.id].story ? " ✓" : ""}</a>
        <button class="btn" id="playall">▶ Слухати діалог</button>
        <button class="btn ghost" id="hide">🙈 Сховати текст</button>
        <a class="btn ghost" href="#/dialog/${esc(d.id)}/shadow">🔁 Повторювати (shadowing)</a>
        <a class="btn ghost" href="#/dialog/${esc(d.id)}/type">⌨️ Набрати на слух</a>
      </div>
      <div class="chat" id="dl">${d.lines.map(([who, en], k) => `<div class="msg ${who === "Lin" ? "me" : ""}" data-k="${k}"><div class="av">${who === "Lin" ? "🙂" : "🧑"}</div><div class="bubble"><button class="inline-play" data-line="${k}" aria-label="Прослухати">${ICON.speaker}</button> <span class="ltext">${hintable(en)}</span></div></div>`).join("")}</div>
      <h3 style="margin:26px 0 8px">🔑 Ключові фрази</h3>
      <div class="phrase-list">${d.kp.map(([en, meaning, tip], k) => {
        const p = d.unit.phrases[k]; const inCourse = p && !p.id.startsWith("dlg:");
        return `<div class="phrase-row"><button class="inline-play" data-say="${esc(en)}" aria-label="Прослухати">${ICON.speaker}</button><div class="p"><b>${esc(en)}</b><span>${inCourse ? `🇺🇦 ${esc(p.uk)} · <i>вже є в курсі: «${esc(p.unit.title)}»</i>` : `${esc(meaning)}${tip && tip !== meaning ? ` — ${esc(tip)}` : ""}`}</span></div></div>`;
      }).join("")}</div>
      <button class="btn accent block" id="addsrs" style="margin-top:16px">➕ Додати ключові фрази в повторення</button>
      <p class="muted" style="font-size:13px;font-weight:600;margin-top:18px">${DLG_CREDIT} ${String(d.url).startsWith("https://linsays.com/") ?`<a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Оригінальна сцена ↗</a>` : ""}</p>`;
    shell("talks", html);
    const lineEls = $$("#dl .msg");
    let playing = false, idx = 0, hidden = false;
    const mark = (k) => lineEls.forEach((el, i) => { el.style.opacity = k === -1 || i === k ? "1" : ".45"; });
    const playFrom = (k) => {
      if (!playing || k >= d.lines.length) { playing = false; mark(-1); $("#playall").textContent = "▶ Слухати діалог"; return; }
      idx = k; mark(k);
      lineEls[k].scrollIntoView({ block: "center", behavior: "smooth" });
      const [who, en] = d.lines[k];
      let moved = false;
      const nextLine = () => { if (!moved) { moved = true; setTimeout(() => playFrom(k + 1), 350); } };
      say(en, { voice: voiceOf(who), onend: nextLine });
      setTimeout(nextLine, 1500 + en.length * 75);
    };
    $("#playall").onclick = () => {
      if (playing) { playing = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); mark(-1); $("#playall").textContent = "▶ Слухати діалог"; return; }
      playing = true; $("#playall").textContent = "⏸ Зупинити"; playFrom(0);
    };
    cleanup = () => { playing = false; };
    $("#hide").onclick = () => { hidden = !hidden; $$(".ltext").forEach((t) => t.classList.toggle("blurred", hidden)); $("#hide").textContent = hidden ? "👀 Показати текст" : "🙈 Сховати текст"; };
    $$("[data-line]").forEach((b) => b.onclick = () => { const [who, en] = d.lines[+b.dataset.line]; say(en, { voice: voiceOf(who) }); });
    $$("[data-say]").forEach((b) => b.onclick = () => say(b.dataset.say));
    $("#addsrs").onclick = () => {
      d.unit.phrases.forEach((p) => srsLearn(p.id));
      S.dlgDone[d.id] = Object.assign(S.dlgDone[d.id] || {}, { listened: true });
      save(); toast(`Додано ${d.unit.phrases.length} фрази в повторення 🔁`);
    };
  }

  /* ---------- Top-1000 spoken words (FrequencyWords, CC BY-SA 4.0) ---------- */
  const exampleCache = {};
  function wordExample(w) {
    if (w in exampleCache) return exampleCache[w];
    const re = new RegExp(`\\b${w}\\b`, "i");
    const fromCourse = Object.values(PHRASES).find((p) => re.test(p.en) && !p.id.startsWith("dlg:"));
    let ex = fromCourse ? fromCourse.en : null;
    if (!ex) { for (const d of DIALOGS) { const l = d.lines.find(([, en]) => re.test(en)); if (l) { ex = l[1]; break; } } }
    exampleCache[w] = ex;
    return ex;
  }
  // Real sentences (course phrases with Ukrainian + dialogue lines) used to practise words in context.
  let SENTS = null;
  function sentences() {
    if (SENTS) return SENTS;
    const seen = new Set();
    SENTS = [];
    const add = (en, uk) => { const k = phraseKey(en); if (seen.has(k)) return; seen.add(k); const n = k.split(" ").length; if (n >= 3 && n <= 16) SENTS.push({ en, uk }); };
    COURSE.forEach((u) => u.phrases.forEach((p) => add(p.en, p.uk)));
    DIALOGS.forEach((d) => d.lines.forEach(([, en]) => add(en, null)));
    return SENTS;
  }
  function contextFor(w) {
    const re = new RegExp(`\\b${w}\\b`, "i");
    const hits = sentences().filter((s) => re.test(s.en));
    if (!hits.length) return null;
    const withUk = hits.filter((s) => s.uk);
    return pick(withUk.length && Math.random() < 0.5 ? withUk : hits);
  }

  function wordResult(en, ok) {
    const r = S.wsrs[en] || { box: 0, due: dayNum() };
    r.box = ok ? Math.min(5, r.box + 1) : 1;
    r.due = dayNum() + INTERVALS[r.box - 1];
    S.wsrs[en] = r;
  }
  const wordDue = () => Object.keys(S.wsrs).filter((w) => S.wsrs[w].due <= dayNum());

  function viewWords() {
    const sets = Math.ceil(WORDS.length / WORD_SET);
    const learned = Object.keys(S.wsrs).length;
    const due = wordDue().length;
    const html = `<h1 class="page-title">Слова 📚</h1>
      <p class="page-sub">${WORDS.length} найчастіших слів живої англійської — за частотою в субтитрах фільмів і серіалів. Перші 1000 слів покривають більшу частину побутової розмови.</p>
      <div class="card" style="margin-bottom:18px"><div class="row spread"><div><h3 style="margin:0">Вивчено слів: ${learned}/${WORDS.length}</h3><span class="muted" style="font-weight:600">${due ? `Час повторити: ${due}` : "Повторювати поки нічого"}</span></div><a class="btn ${due ? "accent" : "ghost"}" href="#/wordset/due">Повторити</a></div>
        <div class="goal-bar" style="height:12px;margin-top:12px"><i style="width:${Math.round((learned / WORDS.length) * 100)}%;background:var(--ok)"></i></div></div>
      <div class="word-grid">${Array.from({ length: sets }, (_, n) => {
        const ws = WORDS.slice(n * WORD_SET, (n + 1) * WORD_SET);
        const lc = ws.filter(([en]) => S.wsrs[en]).length;
        return `<button class="word-set ${lc === ws.length ? "done" : ""}" data-set="${n}"><b>${n * WORD_SET + 1}–${n * WORD_SET + ws.length}</b><span>${ws.slice(0, 3).map(([en]) => esc(en)).join(", ")}…</span><div class="goal-bar" style="height:8px;margin-top:8px"><i style="width:${Math.round((lc / ws.length) * 100)}%;background:var(--ok)"></i></div><small>${lc}/${ws.length}</small></button>`;
      }).join("")}</div>
      <a class="btn ghost block" href="#/dict" style="margin-top:20px">💬 Словник фраз курсу</a>
      <p class="muted" style="font-size:13px;font-weight:600;margin-top:18px">Частотний список: <a href="https://github.com/hermitdave/FrequencyWords" target="_blank" rel="noopener noreferrer">FrequencyWords</a> (OpenSubtitles 2018), ліцензія <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Переклади — Talkly.</p>`;
    shell("words", html);
    $$("[data-set]").forEach((b) => b.onclick = () => go(`#/wordset/${b.dataset.set}`));
  }

  function startWords(which) {
    let picked;
    if (which === "due") {
      const due = wordDue().sort((a, b) => S.wsrs[a].box - S.wsrs[b].box).slice(0, 12);
      if (!due.length) { toast("Слова на повторення ще не настали 👍"); return go("#/words"); }
      picked = due.map((en) => WORDS.find((w) => w[0] === en)).filter(Boolean);
    } else {
      const n = +which;
      const ws = WORDS.slice(n * WORD_SET, (n + 1) * WORD_SET);
      if (!ws.length) return go("#/words");
      const fresh = ws.filter(([en]) => !S.wsrs[en]).slice(0, 8);
      const dueIn = ws.filter(([en]) => S.wsrs[en] && S.wsrs[en].due <= dayNum()).slice(0, 4);
      picked = fresh.concat(dueIn);
      if (!picked.length) picked = shuffle(ws).slice(0, 10);
    }
    const pool = (w) => {
      const base = WORDS.slice(Math.max(0, WORDS.indexOf(w) - 60), WORDS.indexOf(w) + 60).filter((x) => x !== w && x[1] !== w[1]);
      return shuffle(base);
    };
    const items = [];
    const isNew = (w) => !S.wsrs[w[0]];
    picked.forEach((w) => { if (isNew(w)) items.push({ type: "wintro", w }); });
    const practice = [];
    picked.forEach((w, k) => {
      const track = (ok) => wordResult(w[0], ok);
      practice.push({ type: ["wmean", "wrev", "whear"][k % 3], w, others: pool(w).slice(0, 3), track });
      // Every word is also met inside a real sentence: fill it in, or work out what it means there.
      const ctx = contextFor(w[0]);
      // Very frequent function words (a, the, to…) fit many gaps, so for them ask the meaning instead.
      if (ctx) practice.push({ type: k % 2 || WORDS.indexOf(w) < 60 ? "wctxmean" : "wctx", w, ctx, others: pool(w).slice(3, 6) });
      else if (isNew(w)) practice.push({ type: ["whear", "wmean", "wrev"][k % 3], w, others: pool(w).slice(3, 6) });
    });
    // Tap-the-pairs with this session's words (distinct meanings only, so every pair is unambiguous).
    const seenUk = new Set();
    const mp = shuffle(picked).filter(([, uk]) => !seenUk.has(uk) && seenUk.add(uk)).slice(0, 5);
    if (mp.length >= 4) practice.push({ type: "match", pairs: mp.map(([en, uk]) => [en, uk]) });
    items.push(...shuffle(practice));
    runSession({
      kind: "words", items, color: "#7C5CFF",
      onFinish: (res) => {
        picked.forEach((w) => { if (!S.wsrs[w[0]]) wordResult(w[0], true); });
        addXp(10); save();
        finishScreen({ res, counts: "review", title: "Слова повторено! 📚", note: `Вивчено слів: ${Object.keys(S.wsrs).length}/${WORDS.length}` });
      }
    });
  }

  function viewReviewHome() {
    const ids = Object.keys(S.srs).filter((id) => PHRASES[id]);
    const due = dueIds();
    const rows = ids.sort((a, b) => S.srs[a].box - S.srs[b].box).map((id) => {
      const p = PHRASES[id], r = S.srs[id];
      return `<div class="phrase-row"><button class="inline-play" data-say="${esc(p.en)}" aria-label="Прослухати">${ICON.speaker}</button><div class="p"><b>${esc(p.en)}</b><span>${esc(p.uk)}</span></div><span class="strength" title="Міцність запам'ятовування">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= r.box ? "on" : ""}"></i>`).join("")}</span></div>`;
    }).join("");
    const html = `<h1 class="page-title">Повторення 🔁</h1>
      <p class="page-sub">Інтервальне повторення: кожна фраза повертається через 1, 2, 4, 8, 16 днів. Помилився — інтервал починається спочатку.</p>
      <div class="card" style="margin-bottom:22px"><div class="row spread"><div><h3 style="margin:0">${due.length ? `${due.length} фраз чекають` : "Усе повторено ✨"}</h3><span class="muted" style="font-weight:600">Вивчено фраз: ${ids.length}</span></div><a class="btn accent" href="#/practice">Почати</a></div></div>
      <div class="card pen-card" style="margin-bottom:22px"><div class="row spread"><div><h3 style="margin:0">⚖️ Штрафні фрази: ${penaltyCount()}</h3><span class="muted" style="font-weight:600">${penaltyCount() ? "Кожна помилка стає штрафною фразою. Скажи її правильно вголос — і штраф знято. Поки є штрафи, план дня не зараховується." : "Штрафів немає. Урок без помилок знімає одну штрафну фразу."}</span>${penaltyCount() ? `<div class="pen-list">${Object.values(S.penalty).slice(0, 6).map((e) => `<span class="tile" style="cursor:default">${esc(e.en)}</span>`).join("")}</div>` : ""}</div><a class="btn ${penaltyCount() ? "bad" : "ghost"}" href="#/practice/penalty">Відпрацювати</a></div></div>
      <div class="card" style="margin-bottom:22px"><div class="row spread"><div><h3 style="margin:0">🎯 Робота над помилками</h3><span class="muted" style="font-weight:600">${Object.keys(S.mistakes).length ? `Фраз, у яких ти помилявся: ${Object.keys(S.mistakes).length}. Правильна відповідь прибирає фразу зі списку.` : "Поки помилок немає."}</span></div><a class="btn ${Object.keys(S.mistakes).length ? "bad" : "ghost"}" href="#/practice/mistakes">Тренувати</a></div></div>
      ${ids.length ? `<div class="phrase-list">${rows}</div>` : `<p class="muted" style="font-weight:700">Тут з'являться фрази після першого уроку.</p>`}`;
    shell("review", html);
    $$("[data-say]").forEach((b) => b.onclick = () => say(b.dataset.say));
  }

  function viewDict() {
    const total = Object.keys(PHRASES).length;
    const html = `<h1 class="page-title">Словник 📚</h1>
      <p class="page-sub">Усі ${total} фраз курсу з перекладом і поясненнями. ✅ — уже вивчені.</p>
      <input class="name-input" id="q" placeholder="Пошук англійською чи українською…" autocomplete="off" style="margin-bottom:18px">
      <div id="dl"></div>`;
    shell("dict", html);
    const dl = $("#dl"), q = $("#q");
    const draw = () => {
      const s = q.value.trim().toLowerCase();
      let out = "";
      COURSE.forEach((u) => {
        const ph = u.phrases.filter((p) => !s || p.en.toLowerCase().includes(s) || p.uk.toLowerCase().includes(s));
        if (!ph.length) return;
        out += `<h3 style="margin:22px 0 6px">${u.icon} ${esc(u.title)} <span class="muted" style="font-size:14px">${u.level}</span></h3><div class="phrase-list">` +
          ph.map((p) => `<div class="phrase-row"><button class="inline-play" data-say="${esc(p.en)}" aria-label="Прослухати">${ICON.speaker}</button><div class="p"><b>${esc(p.en)}</b><span>${esc(p.uk)}${p.note ? ` — ${esc(p.note)}` : ""}</span></div>${S.srs[p.id] ? "✅" : ""}</div>`).join("") + `</div>`;
      });
      dl.innerHTML = out || `<p class="muted" style="font-weight:700">Нічого не знайдено.</p>`;
      $$("[data-say]", dl).forEach((b) => b.onclick = () => say(b.dataset.say));
    };
    q.oninput = draw;
    draw();
  }

  function viewProfile() {
    const learned = Object.keys(S.srs).length;
    const lessonsDone = Object.keys(S.done).length;
    const html = `${accountCard()}<div class="row" style="gap:18px;margin:14px 0 10px">${mascot().replace('class="mascot ', 'style="width:84px;height:84px" class="mascot ')}<div><h1 class="page-title" style="margin:0">${esc(S.name || "Учень")}</h1><span class="muted" style="font-weight:700">Мета: ${esc(S.reason || "розмовна англійська")}</span></div></div>
      <div class="card" style="margin-bottom:14px"><h3>⏳ Шлях до розмовного B1</h3>
        <p class="muted" style="margin:0 0 8px;font-weight:600;font-size:15px">До впевненої розмови зазвичай потрібно ~350 годин практики разом із живим спілкуванням. Тут видно твої реальні години, а не бали.</p>
        <div class="row spread" style="font-weight:800"><span>${hoursStr(S.totals.activeMs)} год навчання</span><span class="muted">ціль ~350 год</span></div>
        <div class="goal-bar" style="height:12px;margin-top:6px"><i style="width:${clamp((S.totals.activeMs / 3600000 / 350) * 100, 0.5, 100)}%;background:var(--ok)"></i></div>
      </div>
      <div class="big-stats">
        <div class="big-stat"><span class="e">🔥</span><div><b>${streakNow()}</b><span>Серія (днів поспіль)</span></div></div>
        <div class="big-stat"><span class="e">📅</span><div><b>${learnDays()}</b><span>Усього днів навчання</span></div></div>
        <div class="big-stat"><span class="e">🏅</span><div><b>${Math.max(S.bestStreak || 0, streakNow())}</b><span>Найдовша серія</span></div></div>
        <div class="big-stat"><span class="e">⭐</span><div><b>${Object.values(S.days || {}).filter((v) => v > 1).length}</b><span>Ідеальних днів (план)</span></div></div>
        <div class="big-stat"><span class="e">🎤</span><div><b>${S.totals.said}</b><span>Фраз сказано вголос</span></div></div>
        <div class="big-stat"><span class="e">🗣️</span><div><b>${Math.round(S.totals.speakMs / 60000)} хв</b><span>Говоріння в мікрофон</span></div></div>
        <div class="big-stat"><span class="e">💬</span><div><b>${Object.values(S.srs).filter((r) => r.box >= 3).length}/${learned}</b><span>Фраз закріплено / вивчено</span></div></div>
        <div class="big-stat"><span class="e">📚</span><div><b>${Object.keys(S.wsrs).length}</b><span>Слів вивчено</span></div></div>
        <div class="big-stat"><span class="e">✅</span><div><b>${lessonsDone}/${NODES.length}</b><span>Уроків пройдено</span></div></div>
        <div class="big-stat"><span class="e">🎭</span><div><b>${S.stats.talks}</b><span>Розмов</span></div></div>
        <div class="big-stat"><span class="e">🎙️</span><div><b>${S.stats.monologues || 0}</b><span>Монологів</span></div></div>
        <div class="big-stat"><span class="e">🧭</span><div><b>${S.placed || "A1"}</b><span>Стартовий рівень</span></div></div>
      </div>
      <div class="card" style="margin-bottom:14px"><h3>📅 Календар навчання</h3><p class="muted" style="margin:0 0 10px;font-weight:600;font-size:14px">🔥 — день із заняттям, ⭐ — день з виконаним планом. Останні 5 тижнів.</p>${calendarHtml()}</div>
      <div class="card" style="margin-bottom:14px"><h3>✅ Я можу англійською…</h3>
        <p class="muted" style="margin:0 0 10px;font-weight:600;font-size:14px">Вміння зараховується, коли ти проходиш живу розмову розділу.</p>
        <div class="cando">${COURSE.map((u) => { const ok = !!S.done[`${u.id}-3`]; return `<div class="cando-item ${ok ? "on" : ""}"><span>${ok ? "✅" : "⬜"}</span><span>${u.icon} ${esc(u.sub)}</span><small>${u.level}</small></div>`; }).join("")}</div>
      </div>
      <div class="card" style="margin-bottom:14px"><h3>🏆 Сертифікати</h3>
        <div class="row" style="flex-wrap:wrap;gap:10px">${LEVEL_KEYS.map((k) => { const b = S.exams[k]; return `<div class="cert ${b >= 80 ? "on" : ""}"><b>${k}</b><span>${b >= 80 ? `${b}% ✓` : b !== undefined ? `${b}% — ще раз` : "не складено"}</span></div>`; }).join("")}</div>
        <a class="btn ghost block" href="#/placement" style="margin-top:14px">🧭 Пройти тест на рівень ще раз</a>
      </div>
      <div class="card" style="margin-bottom:14px"><h3>Прогрес за рівнями</h3>${LEVEL_KEYS.map((k) => {
        const lp = levelProgress(k);
        return `<div style="margin:10px 0"><div class="row spread" style="font-weight:800"><span>${k} · ${esc(LEVELS[k].name)}</span><span class="muted">${lp.done}/${lp.total}</span></div><div class="goal-bar" style="height:12px;margin-top:6px"><i style="width:${lp.pct}%;background:var(--ok)"></i></div></div>`;
      }).join("")}</div>
      <div class="card" style="margin-bottom:14px"><h3>Щоденний план</h3><div class="options" id="goals">${[[10, "5 хв · 10 фраз уголос"], [20, "10 хв · 20 фраз уголос"], [30, "15 хв · 30 фраз уголос"], [50, "20 хв · 40 фраз уголос"]].map(([v, t]) => `<button class="opt ${S.goal === v ? "sel" : ""}" data-g="${v}">${t}</button>`).join("")}</div></div>
      <div class="card" style="margin-bottom:14px"><h3>📱 Дозволи на телефоні</h3>${permsHtml()}</div>
      <div class="card" style="margin-bottom:14px"><h3>Налаштування</h3>
        <div class="list">
          <button class="list-item" id="snd"><span class="e">${S.sound ? "🔊" : "🔇"}</span><div><b>Звукові ефекти</b><span>${S.sound ? "Увімкнено" : "Вимкнено"}</span></div></button>
          <button class="list-item" id="thm"><span class="e">🌓</span><div><b>Тема</b><span>${{ auto: "Як у системі", light: "Світла", dark: "Темна" }[S.theme]}</span></div></button>
          <button class="list-item" id="ulk"><span class="e">${S.unlockAll ? "🔓" : "🔒"}</span><div><b>Вільний порядок уроків</b><span>${S.unlockAll ? "Можна відкривати будь-який урок" : "Уроки відкриваються по черзі"}</span></div></button>
          <button class="list-item" id="spk"><span class="e">${S.speakMode ? "🗣️" : "✍️"}</span><div><b>Режим «Більше говоріння»</b><span>${S.speakMode ? "Увімкнено: частина вправ «склади фразу» стає вправами вголос" : "Вимкнено — натисни, щоб більше говорити й менше натискати"}</span></div></button>
          <button class="list-item" id="mic"><span class="e">🎤</span><div><b>Мікрофон</b><span>${canListen ? (micOff() ? "Вправи на говоріння тимчасово вимкнено — натисни, щоб увімкнути" : "Розпізнавання мовлення доступне") : "Браузер не підтримує розпізнавання (спробуй Chrome чи Edge)"}</span></div></button>
          ${isStandalone() ? "" : `<button class="list-item install-btn"><span class="e">📲</span><div><b>Встановити на телефон</b><span>Talkly з'явиться на головному екрані й працюватиме як додаток</span></div></button>`}
          <button class="list-item" id="rst"><span class="e">🗑️</span><div><b>Скинути прогрес</b><span>Почати все з нуля</span></div></button>
        </div>
      </div>`;
    shell("profile", html);
    bindAccount();
    bindInstall();
    bindPerms();
    $$("[data-g]").forEach((b) => b.onclick = () => { S.goal = +b.dataset.g; save(); viewProfile(); });
    $("#snd").onclick = () => { S.sound = !S.sound; save(); viewProfile(); };
    $("#thm").onclick = () => { S.theme = { auto: "light", light: "dark", dark: "auto" }[S.theme]; save(); applyTheme(); viewProfile(); };
    $("#ulk").onclick = () => { S.unlockAll = !S.unlockAll; save(); viewProfile(); };
    $("#mic").onclick = () => { S.micOffUntil = 0; save(); viewProfile(); };
    $("#spk").onclick = () => { S.speakMode = !S.speakMode; save(); viewProfile(); };
    $("#rst").onclick = () => modal({
      title: "Скинути весь прогрес?", text: "Серія, години, пройдені уроки й вивчені фрази буде видалено з цього браузера. Цю дію не можна скасувати.", mood: "sad",
      buttons: [{ label: "Залишити", onClick: () => {} }, { label: "Так, скинути", cls: "bad", onClick: () => { S = defaults(); save(); go("#/"); } }]
    });
  }

  /* =========================================================
   * Modal + toast
   * ======================================================= */
  function modal({ title, text, html, wide, buttons, mood }) {
    const back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = `<div class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true">${wide ? "" : mascot("", mood).replace('class="mascot ', 'style="width:90px;height:90px;align-self:center" class="mascot ')}<h3>${esc(title)}</h3>${html ? `<div class="modal-body">${html}</div>` : `<p>${esc(text)}</p>`}${buttons.map((b, i) => `<button class="btn block ${b.cls || ""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div>`;
    document.body.appendChild(back);
    $$("[data-say]", back).forEach((el) => el.onclick = () => say(el.dataset.say));
    back.onclick = (e) => { if (e.target === back) back.remove(); };
    $$("button[data-i]", back).forEach((el) => el.onclick = () => { back.remove(); buttons[+el.dataset.i].onClick(); });
    $("button", back).focus();
  }
  let toastTimer = null;
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 2200);
  }

  /* =========================================================
   * Phone app (PWA): install prompt + offline service worker
   * ======================================================= */
  let installEvent = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function installCard() {
    if (isStandalone()) return "";
    return `<div class="card install-card">
      <div class="row" style="gap:14px"><img src="icons/icon-192.png" alt="" width="52" height="52" style="border-radius:14px">
      <div><h3 style="margin:0">Talkly на телефоні</h3><span class="muted" style="font-weight:600;font-size:15px">Встанови як додаток — без App Store, працює й офлайн</span></div></div>
      <button class="btn block install-btn" style="margin-top:14px">📲 Встановити додаток</button>
    </div>`;
  }
  function bindInstall() { $$(".install-btn").forEach((b) => b.onclick = installApp); }
  async function installApp() {
    if (installEvent) {
      installEvent.prompt();
      const choice = await installEvent.userChoice.catch(() => null);
      installEvent = null;
      if (choice && choice.outcome === "accepted") toast("Готово! Шукай Talkly на головному екрані 🎉");
      return;
    }
    if (isIOS) {
      modal({ title: "Встановити на iPhone", text: "Відкрий сайт у Safari → натисни «Поділитися» (квадрат зі стрілкою вгору) → «На початковий екран» → «Додати».", buttons: [{ label: "Зрозуміло", onClick: () => {} }] });
    } else {
      modal({ title: "Встановити на Android", text: "Відкрий сайт у Chrome → меню ⋮ угорі праворуч → «Встановити додаток» або «Додати на головний екран».", buttons: [{ label: "Зрозуміло", onClick: () => {} }] });
    }
  }
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; });
  window.addEventListener("appinstalled", () => { installEvent = null; $$(".install-card").forEach((c) => c.remove()); });
  /* =========================================================
   * Phone permissions: microphone + daily reminders
   * ======================================================= */
  const isAndroid = /android/i.test(navigator.userAgent);
  const MIC_HELP = isAndroid
    ? "Android: Налаштування → Програми → Chrome (або Talkly) → Дозволи → Мікрофон → «Дозволити під час використання». Або в Chrome: ⋮ → Налаштування → Налаштування сайтів → Мікрофон."
    : isIOS ? "iPhone: Налаштування → Safari → Мікрофон → Дозволити." : "Натисни на значок замка біля адреси сайту → Мікрофон → Дозволити.";
  const NOTIF_HELP = isAndroid
    ? "Android: Налаштування → Програми → Chrome (або Talkly) → Сповіщення → увімкнути."
    : "Дозволь сповіщення для цього сайту в налаштуваннях браузера.";

  async function micStatus() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return "unsupported";
    try { const p = await navigator.permissions.query({ name: "microphone" }); return p.state; } catch (e) { return S.micGranted ? "granted" : "prompt"; }
  }
  async function requestMic() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      S.micGranted = true; save();
      return "granted";
    } catch (e) { return e && e.name === "NotAllowedError" ? "denied" : "error"; }
  }
  function notifStatus() { return "Notification" in window ? Notification.permission : "unsupported"; }

  let syncTimer = null;
  function syncReminderState() {
    if (!("caches" in window)) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      try {
        const c = await caches.open("talkly-state");
        const old = await c.match("./__state.json").then((r) => (r ? r.json() : {})).catch(() => ({}));
        const d = daily(), t = planTargets();
        const s = Object.assign(old, {
          remindOn: !!(S.remind && S.remind.on), remindHour: S.remind ? S.remind.hour : 19,
          planDay: d.day, planDone: !!d.complete, said: d.said, sayTarget: t.say, minutes: t.min, streak: streakNow()
        });
        await c.put("./__state.json", new Response(JSON.stringify(s), { headers: { "Content-Type": "application/json" } }));
      } catch (e) { /* storage unavailable */ }
    }, 400);
  }

  async function registerPeriodic() {
    if (!("serviceWorker" in navigator)) return "no-sw";
    try {
      const reg = await navigator.serviceWorker.ready;
      if (!reg.periodicSync) return "unsupported";
      try { const p = await navigator.permissions.query({ name: "periodic-background-sync" }); if (p.state !== "granted") return "not-installed"; } catch (e) { /* query unsupported */ }
      await reg.periodicSync.register("talkly-reminder", { minInterval: 6 * 60 * 60 * 1000 });
      return "ok";
    } catch (e) { return "failed"; }
  }

  async function enableReminders() {
    if (!("Notification" in window)) { toast("Цей браузер не підтримує сповіщення"); return "unsupported"; }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { modal({ title: "Сповіщення заборонено", text: `Щоб отримувати нагадування, дозволь сповіщення. ${NOTIF_HELP}`, buttons: [{ label: "Зрозуміло", onClick: () => {} }] }); return perm; }
    S.remind = Object.assign({ hour: 19 }, S.remind, { on: true }); save();
    const bg = await registerPeriodic();
    S.remind.bg = bg; save();
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification("Нагадування увімкнено ✅", { body: `Нагадаю близько ${S.remind.hour}:00, якщо план на день ще не виконано.`, icon: "icons/icon-192.png", tag: "talkly-test" });
    } catch (e) { /* worker not ready yet */ }
    return "granted";
  }
  function disableReminders() { S.remind = Object.assign({}, S.remind, { on: false }); save(); }

  // While the app is open, ask the worker to check every minute (exact time when the app runs).
  setInterval(() => {
    if (S.remind && S.remind.on && notifStatus() === "granted" && navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: "check-reminder" });
    }
  }, 60000);

  function permsHtml() {
    const hours = [8, 9, 12, 13, 18, 19, 20, 21];
    return `<div class="perm-list">
      <div class="perm"><span class="e">🎤</span><div><b>Мікрофон</b><span id="micSt">Перевіряю…</span></div><button class="btn" id="micBtn">Дозволити</button></div>
      <div class="perm"><span class="e">🔔</span><div><b>Щоденне нагадування</b><span id="notSt">Перевіряю…</span>
        <label class="muted" style="display:block;font-weight:700;margin-top:6px">Час: <select id="remHour" class="sel">${hours.map((h) => `<option value="${h}" ${(S.remind && S.remind.hour) === h ? "selected" : ""}>${h}:00</option>`).join("")}</select></label></div>
        <button class="btn" id="notBtn">Увімкнути</button></div>
    </div>`;
  }
  async function bindPerms(onChange) {
    const micSt = $("#micSt"), notSt = $("#notSt"), micBtn = $("#micBtn"), notBtn = $("#notBtn"), rh = $("#remHour");
    if (!micSt) return;
    const draw = async () => {
      const m = await micStatus();
      micSt.textContent = { granted: "✅ Дозволено — можна говорити", denied: `⛔ Заборонено. ${MIC_HELP}`, prompt: "Потрібен, щоб перевіряти твою вимову", unsupported: "Браузер не дає доступу до мікрофона" }[m] || "";
      micBtn.classList.toggle("hidden", m === "granted" || m === "unsupported");
      const n = notifStatus(); const on = S.remind && S.remind.on && n === "granted";
      const bgNote = S.remind && S.remind.bg === "ok" ? "навіть коли додаток закритий (Chrome сам обирає точний момент)" : S.remind && S.remind.bg === "not-installed" ? "поки додаток відкритий. Встанови Talkly на головний екран, щоб нагадування приходили й коли він закритий" : "поки додаток відкритий";
      notSt.textContent = n === "unsupported" ? "Браузер не підтримує сповіщення" : n === "denied" ? `⛔ Заборонено. ${NOTIF_HELP}` : on ? `✅ Увімкнено: нагадаю, якщо план не виконано, ${bgNote}` : "Нагадаю ввечері, якщо план на день ще не виконано";
      notBtn.textContent = on ? "Вимкнути" : "Увімкнути";
      notBtn.classList.toggle("hidden", n === "unsupported" || n === "denied");
      notBtn.className = `btn ${on ? "ghost" : ""}${n === "unsupported" || n === "denied" ? " hidden" : ""}`;
      onChange && onChange();
    };
    micBtn.onclick = async () => {
      const r = await requestMic();
      if (r === "denied") modal({ title: "Мікрофон заборонено", text: `Без мікрофона не вийде перевіряти вимову. ${MIC_HELP}`, buttons: [{ label: "Зрозуміло", onClick: () => {} }] });
      draw();
    };
    notBtn.onclick = async () => { if (S.remind && S.remind.on && notifStatus() === "granted") disableReminders(); else await enableReminders(); draw(); };
    rh.onchange = () => { S.remind = Object.assign({}, S.remind, { hour: +rh.value }); save(); draw(); };
    draw();
  }

  /* =========================================================
   * Google accounts: separate progress per account, synced through the cloud
   * ======================================================= */
  const Cloud = () => window.TalklyCloud || { available: false };
  const inSession = () => !!$(".lesson") || !!$(".finish");
  function rememberAccount() {
    try {
      if (account) localStorage.setItem("talkly-account", JSON.stringify(account));
      else localStorage.removeItem("talkly-account");
    } catch (e) { /* ignore */ }
  }
  function adoptState(state, updatedAt) {
    S = sanitize(state);
    S.updatedAt = updatedAt || Date.now();
    try { localStorage.setItem(storageKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
    applyTheme();
  }
  function hasProgress(st) { return !!(st && st.onboarded && (Object.keys(st.done).length || Object.keys(st.srs).length || st.totals.said)); }
  function askTransfer() {
    return new Promise((resolve) => modal({
      title: "Перенести прогрес в акаунт?",
      text: "На цьому пристрої вже є прогрес без входу. Можна перенести його в акаунт Google — тоді він буде доступний на всіх твоїх пристроях.",
      buttons: [{ label: "Перенести мій прогрес", cls: "ok", onClick: () => resolve(true) }, { label: "Почати з нуля в акаунті", cls: "ghost", onClick: () => resolve(false) }]
    }));
  }

  // Pull the account's progress; the newest copy (this device or the cloud) wins.
  async function pullCloud() {
    if (!account || !Cloud().available) return;
    try {
      const remote = await Cloud().load(account.uid);
      if (remote && remote.state && (remote.updatedAt || 0) > (S.updatedAt || 0)) {
        adoptState(remote.state, remote.updatedAt);
        cloudState.status = "synced";
        if (!inSession()) render();
      } else if (!remote || (remote.updatedAt || 0) < (S.updatedAt || 0)) {
        await pushCloud();
      } else { cloudState.status = "synced"; showSync(); }
    } catch (e) { cloudState.status = navigator.onLine === false ? "offline" : "error"; showSync(); }
  }

  let switching = false;
  async function onAuth(user) {
    if (switching) return;
    switching = true;
    try {
      if (!user) {
        if (account) {                       // signed out (here or on another tab)
          const old = account.uid;
          account = null; rememberAccount();
          try { localStorage.removeItem(`${KEY}:${old}`); } catch (e) { /* ignore */ }
          cloudState.status = "off";
          S = load(); applyTheme();
          if (!inSession()) render();
        }
        return;
      }
      if (account && account.uid === user.uid) {   // the same account as last time
        account = { uid: user.uid, name: user.name, email: user.email }; rememberAccount();
        await pullCloud();
        return;
      }
      // A new sign-in on this device.
      const guest = account ? null : S;
      account = { uid: user.uid, name: user.name, email: user.email }; rememberAccount();
      cloudState.status = "syncing";
      let remote = null;
      try { remote = await Cloud().load(user.uid); } catch (e) { cloudState.status = "error"; }
      const localRaw = localStorage.getItem(storageKey());
      const local = localRaw ? load() : null;
      if (remote && remote.state && (!local || (remote.updatedAt || 0) >= (local.updatedAt || 0))) {
        adoptState(remote.state, remote.updatedAt);
      } else if (local) {
        S = local;
      } else if (hasProgress(guest) && await askTransfer()) {
        S = sanitize(guest);
      } else {
        S = defaults();
        if (guest && guest.onboarded) Object.assign(S, { onboarded: true, goal: guest.goal, theme: guest.theme, sound: guest.sound });
      }
      if (!S.name && user.name) S.name = user.name.split(" ")[0].slice(0, 24);
      save();
      await pushCloud();
      applyTheme();
      if (!inSession()) render();
      toast(`Вхід виконано: ${user.name || user.email}. Прогрес зберігається в акаунті ☁️`);
    } finally { switching = false; }
  }

  async function signIn() {
    try { await Cloud().signIn(); } catch (e) {
      const code = (e && e.code) || (e && e.message) || "";
      const text = code === "auth/unauthorized-domain"
        ? "Цей сайт ще не додано до дозволених доменів у Firebase (Authentication → Settings → Authorized domains)."
        : code === "auth/network-request-failed" ? "Немає з'єднання з інтернетом. Спробуй пізніше."
          : code === "cloud-not-ready" ? "Вхід ще завантажується. Спробуй за кілька секунд."
            : `Не вдалося увійти (${code || "невідома помилка"}).`;
      modal({ title: "Вхід через Google", text, buttons: [{ label: "Зрозуміло", onClick: () => {} }] });
    }
  }
  async function signOut() {
    clearTimeout(pushTimer);
    try { await pushCloud(); } catch (e) { /* keep going */ }
    try { await Cloud().signOut(); } catch (e) { /* ignore */ }
    await onAuth(null);
  }
  function deleteCloudData() {
    modal({
      title: "Видалити прогрес з акаунта?", mood: "sad",
      text: "Увесь прогрес цього акаунта буде назавжди видалено з хмари й з цього пристрою, а ти вийдеш з акаунта. Цю дію не можна скасувати.",
      buttons: [{ label: "Залишити", onClick: () => {} }, { label: "Так, видалити назавжди", cls: "bad", onClick: async () => {
        const uid = account && account.uid;
        clearTimeout(pushTimer);
        try { if (uid) await Cloud().remove(uid); } catch (e) { toast("Не вдалося видалити з хмари — перевір інтернет"); return; }
        try { await Cloud().signOut(); } catch (e) { /* ignore */ }
        await onAuth(null);
        toast("Дані акаунта видалено");
      } }]
    });
  }

  function accountCard() {
    const C = Cloud();
    if (!C.available) return "";
    if (!account) {
      return `<div class="card account-card"><h3>👤 Акаунт</h3>
        <p class="muted" style="margin:0 0 12px;font-weight:600;font-size:15px">Увійди через Google, щоб прогрес зберігався в акаунті й був однаковий на телефоні та комп'ютері. Без входу прогрес живе лише на цьому пристрої.</p>
        <button class="btn google-btn block" data-signin>${GOOGLE_G} Увійти через Google</button></div>`;
    }
    return `<div class="card account-card"><h3>👤 Акаунт</h3>
      <div class="row" style="gap:12px"><div class="acc-avatar">${esc((account.name || account.email || "?").trim().charAt(0).toUpperCase())}</div>
      <div style="min-width:0"><b>${esc(account.name || "Акаунт Google")}</b><div class="muted" style="font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis">${esc(account.email)}</div></div></div>
      <p class="muted" id="syncSt" style="font-weight:700;font-size:14px;margin:10px 0">${syncLabel()}</p>
      <div class="task-tools"><button class="btn ghost" data-signout>Вийти</button><button class="btn ghost" data-delcloud>Видалити мої дані</button></div></div>`;
  }
  function bindAccount() {
    $$("[data-signin]").forEach((b) => b.onclick = signIn);
    $$("[data-signout]").forEach((b) => b.onclick = signOut);
    $$("[data-delcloud]").forEach((b) => b.onclick = deleteCloudData);
  }
  const GOOGLE_G = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  // When the app comes back to the screen, fetch changes made on other devices.
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && account && !inSession()) pullCloud(); });
  if (Cloud().available) Cloud().onAuth((u) => { onAuth(u); });

  // Exposed for automated content checks (see README «Перевірка контенту»).
  window.__talkly = { passFree, sim, norm, tokens, COURSE, PHRASES, DEDUP, DIALOGS, storyItems, explainMistake, wordMeaning };

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  render();
})();
