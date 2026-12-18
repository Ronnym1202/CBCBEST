// CBC Best — netlify/functions/notify-owner.js
// A signed-in visitor just asked for manual approval of an M-Pesa code. Tell the owner at once,
// and confirm to the visitor that the request arrived.
const admin = require('firebase-admin');
const { init, notifyUser, notifyAdmins, clean } = require('./lib/notify');
const json = (c, o) => ({ statusCode: c, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false });
  try {
    init();
    const h = event.headers.authorization || event.headers.Authorization || '';
    const dec = await admin.auth().verifyIdToken(h.replace(/^Bearer\s+/i, ''));
    const db = admin.firestore();
    const code = String((JSON.parse(event.body || '{}')).code || '').trim().toUpperCase();
    if (!/^[A-Z0-9]{10}$/.test(code)) return json(400, { ok: false });
    const p = await db.collection('payments').doc(code).get();
    if (!p.exists || p.data().uid !== dec.uid) return json(403, { ok: false });   // only for your own request
    const d = p.data();
    await Promise.all([
      notifyAdmins(db, { id: 'req-' + code, type: 'premium', title: '🧾 Approval request: Ksh ' + clean(d.amount, 8),
        body: clean(d.email, 60) + ' · code ' + code + ' · ' + clean(d.plan, 10) + '. Tap to approve.', link: 'premium-admin.html#pay' }),
      notifyUser(db, dec.uid, { id: 'req-' + code, type: 'premium', title: 'We received your payment request 🧾',
        body: 'Code ' + code + ' is waiting for approval. We will alert you here the moment Premium is switched on.', link: 'premium.html', push: false })
    ]);
    return json(200, { ok: true });
  } catch (e) { return json(500, { ok: false }); }
};
