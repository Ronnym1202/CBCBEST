// CBC Best — netlify/functions/send-push.js
// Sends a phone alert (web push) to everyone who turned alerts on. Only the owner can call it.
const admin = require('firebase-admin');

function init() {
  if (!admin.apps.length) {
    admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  }
}
const json = (code, o) => ({ statusCode: code, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'POST only' });
  try {
    init();
    const h = event.headers.authorization || event.headers.Authorization || '';
    const dec = await admin.auth().verifyIdToken(h.replace(/^Bearer\s+/i, ''));
    const db = admin.firestore();
    if (!(await db.collection('admins').doc(dec.uid).get()).exists) return json(403, { ok: false, error: 'Owner only' });

    const x = JSON.parse(event.body || '{}');
    const title = String(x.title || 'CBC Best').slice(0, 90);
    const body = String(x.body || '').slice(0, 220);
    const link = String(x.link || 'index.html').replace(/[^\w\-./#?=&]/g, '').slice(0, 150);

    const tokens = (await db.collection('pushTokens').get()).docs.map(d => d.id);
    let sent = 0, failed = 0; const dead = [];
    for (let i = 0; i < tokens.length; i += 500) {
      const chunk = tokens.slice(i, i + 500);
      const res = await admin.messaging().sendEachForMulticast({ tokens: chunk, data: { title, body, link }, webpush: { headers: { Urgency: 'high', TTL: '86400' } } });
      res.responses.forEach((r, k) => {
        if (r.success) sent++;
        else { failed++; const c = r.error && r.error.code; if (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token') dead.push(chunk[k]); }
      });
    }
    await Promise.all(dead.map(t => db.collection('pushTokens').doc(t).delete().catch(() => {})));
    return json(200, { ok: true, sent, failed, total: tokens.length });
  } catch (e) {
    return json(500, { ok: false, error: String(e.message || e) });
  }
};
