// CBC Best — shared helper (not a public endpoint).
// Personal notifications are saved INSIDE the person's own user record (users/{uid}.notifs), so only that
// person (and the owner) can ever read them. A phone alert is sent only to that person's own devices.
const admin = require('firebase-admin');

function init() {
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
}
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n);
const cleanLink = l => String(l || 'index.html').replace(/[^\w\-./#?=&]/g, '').slice(0, 150) || 'index.html';

async function pushToUser(db, uid, p) {
  try {
    const toks = (await db.collection('pushTokens').where('uid', '==', uid).get()).docs.map(d => d.id);
    if (!toks.length) return 0;
    const res = await admin.messaging().sendEachForMulticast({
      tokens: toks.slice(0, 500),
      data: { title: p.title, body: p.body, link: p.link },
      webpush: { headers: { Urgency: 'high', TTL: '86400' } }
    });
    const dead = [];
    res.responses.forEach((r, i) => { const c = r.error && r.error.code; if (!r.success && (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token')) dead.push(toks[i]); });
    await Promise.all(dead.map(t => db.collection('pushTokens').doc(t).delete().catch(() => {})));
    return res.successCount || 0;
  } catch (e) { return 0; }
}

// Save a personal notification for ONE person and alert only that person's devices.
async function notifyUser(db, uid, n) {
  if (!uid) return;
  const item = { id: clean(n.id || ('n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)), 60), type: clean(n.type || 'premium', 20),
    title: clean(n.title, 90), body: clean(n.body, 220), link: cleanLink(n.link), ts: Date.now() };
  const ref = db.collection('users').doc(uid);
  await db.runTransaction(async t => {
    const s = await t.get(ref);
    const cur = s.exists && Array.isArray(s.data().notifs) ? s.data().notifs : [];
    if (cur.some(x => x && x.id === item.id)) return;
    const next = [item].concat(cur).slice(0, 25);
    if (s.exists) t.update(ref, { notifs: next }); else t.set(ref, { notifs: next }, { merge: true });
  });
  if (n.push !== false) await pushToUser(db, uid, item);
}

// Tell the owner(s) at once: bell + phone alert on the owner's own devices only.
async function notifyAdmins(db, n) {
  try {
    const admins = (await db.collection('admins').get()).docs.map(d => d.id);
    await Promise.all(admins.map(uid => notifyUser(db, uid, Object.assign({}, n, { link: n.link || 'premium-admin.html' })).catch(() => {})));
  } catch (e) {}
}

module.exports = { init, notifyUser, notifyAdmins, clean };
