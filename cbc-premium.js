/* ════════════════════════════════════════════════════════════
   CBC BEST — cbc-premium.js  (shared Firebase + Premium helper)
   Used by: account, premium, quizzes, pathway-finder, premium-library,
   premium-admin, teacher-toolkit.
   No admin ID is stored in this file. Admins are listed in Firestore
   (collection "admins", document ID = the admin's User UID).
════════════════════════════════════════════════════════════ */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, collection, getDocs }
  from "https://www.gstatic.com/firebasejs/11.9.0/firebase-firestore.js";

const cfg = {
  apiKey: "AIzaSyB1seov0YM0ysvqGMkcrxqPcYhAk7K3IJo",
  authDomain: "cbc-best.firebaseapp.com",
  projectId: "cbc-best",
  storageBucket: "cbc-best.firebasestorage.app",
  messagingSenderId: "787584479208",
  appId: "1:787584479208:web:30fd5db2b75164373a7e5d"
};

export const app  = getApps().length ? getApp() : initializeApp(cfg);
export const auth = getAuth(app);
export const db   = getFirestore(app);

/* Is this signed-in user the owner/admin?  True only if the document
   admins/<their UID> exists. Only you can create it (in the Firebase console). */
export async function checkAdmin(user) {
  if (!user) return false;
  try { return (await getDoc(doc(db, 'admins', user.uid))).exists(); }
  catch (e) { return false; }
}

/* Is this user record an active Premium account? */
export function isActive(d) {
  if (!d || d.premium !== true) return false;
  const until = Number(d.premiumUntil || 0);
  return !until || until > Date.now();
}

/* Calls cb({user, premium, until, data}) now and whenever sign-in changes.
   Also keeps the "ad-free" flag on this device up to date. */
export function watchPremium(cb) {
  onAuthStateChanged(auth, async user => {
    const info = { user: user || null, premium: false, until: 0, data: null };
    if (user) {
      try {
        const s = await getDoc(doc(db, 'users', user.uid));
        if (s.exists()) {
          info.data = s.data();
          info.premium = isActive(info.data);
          info.until = Number(info.data.premiumUntil || 0) || 0;
        }
      } catch (e) { /* offline or rules: treat as free */ }
    }
    /* The owner/admin gets every Premium feature free, always */
    if (user && await checkAdmin(user)) { info.premium = true; info.until = 0; info.admin = true; }
    try {
      if (info.premium) localStorage.setItem('cbcPremiumUntil', String(info.until || 4102444800000));
      else localStorage.removeItem('cbcPremiumUntil');
    } catch (e) {}
    cb(info);
    /* cut access the moment the paid period ends, even if the page stays open */
    if (info.premium && info.until && !info.admin) {
      const ms = info.until - Date.now();
      if (ms > 0 && ms < 2147483000) setTimeout(() => {
        try { localStorage.removeItem('cbcPremiumUntil'); } catch (e) {}
        cb(Object.assign({}, info, { premium: false, expired: true }));
      }, ms + 500);
    }
  });
}

/* Quiz progress (per user) */
export async function loadProgress(uid) {
  const s = await getDoc(doc(db, 'users', uid, 'progress', 'main'));
  return s.exists() ? s.data() : null;
}
export async function saveProgress(uid, data) {
  await setDoc(doc(db, 'users', uid, 'progress', 'main'), data);
}

/* Premium-only files (exam bundles etc.) */
export async function listPremiumFiles() {
  const s = await getDocs(collection(db, 'premiumfiles'));
  return s.docs.map(d => ({ id: d.id, ...d.data() }));
}


/* Owner only: send a phone alert (push) to everyone who turned alerts on.
   Needs the Netlify function netlify/functions/send-push.js (see setup notes). */
export async function sendPush(title, body, link) {
  try {
    const u = auth.currentUser; if (!u) return { ok: false, error: 'not signed in' };
    const token = await u.getIdToken();
    const r = await fetch('/.netlify/functions/send-push', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ title, body, link }) });
    return await r.json();
  } catch (e) { return { ok: false, error: String(e.message || e) }; }
}

/* Visitor: activate Premium instantly with the M-Pesa code (checked against the owner's received-payment SMS) */
export async function claimPremium(code, plan, name) {
  try {
    const u = auth.currentUser; if (!u) return { ok: false, status: 'login', message: 'Please log in first.' };
    const token = await u.getIdToken();
    const r = await fetch('/.netlify/functions/claim-premium', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ code, plan: plan || '', name: name || '' }) });
    return await r.json();
  } catch (e) { return { ok: false, status: 'error', message: 'Could not reach the server. Check your internet and try again.' }; }
}

/* Visitor: tell the owner at once that a manual-approval request was sent (fire and forget) */
export async function notifyOwner(code) {
  try {
    const u = auth.currentUser; if (!u) return;
    const token = await u.getIdToken();
    await fetch('/.netlify/functions/notify-owner', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ code }) });
  } catch (e) {}
}

/* Owner only: send a PERSONAL notification (bell + phone alert) to one person */
export async function notifyUser(uid, type, title, body, link) {
  try {
    const u = auth.currentUser; if (!u) return;
    const token = await u.getIdToken();
    await fetch('/.netlify/functions/notify-user', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({ uid, type, title, body, link }) });
  } catch (e) {}
}
