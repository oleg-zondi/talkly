/* Cloud adapter: Google sign-in + per-account progress in Firestore.
 *
 * app.js talks only to window.TalklyCloud, so the app works without it (guest mode) and the
 * Firebase SDK is downloaded only when js/firebase-config.js contains a config.
 *
 *   TalklyCloud.available          – true when Firebase is configured
 *   TalklyCloud.onAuth(cb)         – cb(user | null), user = { uid, name, email }
 *   TalklyCloud.signIn()           – Google sign-in (popup, falls back to redirect)
 *   TalklyCloud.signOut()
 *   TalklyCloud.load(uid)          – { state, updatedAt } | null
 *   TalklyCloud.save(uid, state, updatedAt)
 *   TalklyCloud.remove(uid)        – deletes the account's progress from the cloud
 */
(function () {
  "use strict";
  const cfg = window.TALKLY_FIREBASE;
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const listeners = [];
  let current;           // undefined until Firebase reports the auth state
  let api = null;

  const cloud = {
    available: !!(cfg && cfg.apiKey && cfg.projectId),
    ready: false,
    onAuth(cb) { listeners.push(cb); if (current !== undefined) cb(current); },
    async signIn() { throw new Error("cloud-not-ready"); },
    async signOut() {},
    async load() { return null; },
    async save() {},
    async remove() {}
  };
  window.TalklyCloud = cloud;
  if (!cloud.available) return;

  const emit = (u) => { current = u; listeners.forEach((cb) => { try { cb(u); } catch (e) { /* listener error */ } }); };

  Promise.all([
    import(SDK + "firebase-app.js"),
    import(SDK + "firebase-auth.js"),
    import(SDK + "firebase-firestore.js")
  ]).then(([appMod, authMod, fsMod]) => {
    const app = appMod.initializeApp({ apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId, appId: cfg.appId });
    const auth = authMod.getAuth(app);
    auth.languageCode = "uk";
    const db = fsMod.getFirestore(app);
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const ref = (uid) => fsMod.doc(db, "users", uid);
    api = { authMod, fsMod, auth, provider };

    cloud.signIn = async () => {
      try { await authMod.signInWithPopup(auth, provider); } catch (e) {
        // Popups can be blocked (for example inside an installed app) — use a full-page redirect instead.
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
          await authMod.signInWithRedirect(auth, provider);
        } else if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") throw e;
      }
    };
    cloud.signOut = () => authMod.signOut(auth);
    cloud.load = async (uid) => {
      const snap = await fsMod.getDoc(ref(uid));
      if (!snap.exists()) return null;
      const d = snap.data();
      return { state: d.state || null, updatedAt: typeof d.updatedAt === "number" ? d.updatedAt : 0 };
    };
    cloud.save = (uid, state, updatedAt) => fsMod.setDoc(ref(uid), { state, updatedAt, v: 1 });
    cloud.remove = (uid) => fsMod.deleteDoc(ref(uid));
    cloud.ready = true;

    authMod.getRedirectResult(auth).catch(() => { /* no redirect pending */ });
    authMod.onAuthStateChanged(auth, (u) => emit(u ? { uid: u.uid, name: u.displayName || "", email: u.email || "" } : null));
  }).catch((e) => {
    console.warn("Talkly: cloud sign-in unavailable", e);
    cloud.available = false;
    emit(null);
  });
})();
