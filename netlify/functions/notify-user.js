// CBC Best — netlify/functions/notify-user.js
// Owner only: send a PERSONAL notification (bell + phone alert) to one person, e.g. "Premium approved".
const admin = require('firebase-admin');
const { init, notifyUser } = require('./lib/notify');
const json = (c, o) => ({ statusCode: c, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false });
  try {
    init();
    const h = event.headers.authorization || event.headers.Authorization || '';
    const dec = await admin.auth().verifyIdToken(h.replace(/^Bearer\s+/i, ''));
    const db = admin.firestore();
    if (!(await db.collection('admins').doc(dec.uid).get()).exists) return json(403, { ok: false, error: 'Owner only' });
    const x = JSON.parse(event.body || '{}');
    if (!x.uid || typeof x.uid !== 'string') return json(400, { ok: false });
    await notifyUser(db, x.uid, { id: x.id, type: x.type || 'premium', title: x.title, body: x.body, link: x.link || 'premium.html' });
    return json(200, { ok: true });
  } catch (e) { return json(500, { ok: false }); }
};
