// CBC Best — netlify/functions/mpesa-sms.js
// Receives the M-Pesa "You have received Ksh..." SMS that an SMS-forwarder app on Ronny's phone sends here,
// and saves a receipt (code + amount). Visitors then claim Premium with that code (claim-premium.js).
const admin = require('firebase-admin');
const crypto = require('crypto');
const { notifyUser, notifyAdmins } = require('./lib/notify');

function init() {
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
}
const json = (c, o) => ({ statusCode: c, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
function same(a, b) { a = Buffer.from(String(a || '')); b = Buffer.from(String(b || '')); return a.length === b.length && crypto.timingSafeEqual(a, b); }

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false });
  try {
    init();
    let body = {};
    const ct = (event.headers['content-type'] || '').toLowerCase();
    if (ct.includes('application/json')) body = JSON.parse(event.body || '{}');
    else body = Object.fromEntries(new URLSearchParams(event.body || ''));
    const q = event.queryStringParameters || {};
    const key = q.key || event.headers['x-key'] || body.key;
    if (!process.env.MPESA_WEBHOOK_SECRET || !same(key, process.env.MPESA_WEBHOOK_SECRET)) return json(401, { ok: false, error: 'bad key' });

    const sms = String(body.message || body.text || body.body || body.content || body.sms || '');
    const m = sms.match(/\b([A-Z0-9]{10})\s+Confirmed/i);
    if (!m || !/received/i.test(sms)) return json(200, { ok: true, ignored: true });   // not a payment-received message
    const code = m[1].toUpperCase();
    const a = sms.match(/Ksh\.?\s?([\d,]+(?:\.\d{1,2})?)/i);
    const amount = a ? Math.round(parseFloat(a[1].replace(/,/g, ''))) : 0;
    if (!amount) return json(200, { ok: true, ignored: true });
    // Real Pochi SMS: "XXXXXXXXXX Confirmed.You have received Ksh20.00 from Esther Mutiso on 13/12/26 at 11:28 AM ..."
    const f = sms.match(/from\s+(.+?)\s+on\s+\d/i);
    const from = f ? f[1].trim().slice(0, 60) : '';

    const ref = admin.firestore().collection('receipts').doc(code);
    if ((await ref.get()).exists) return json(200, { ok: true, duplicate: true });
    await ref.set({ code, amount, from, used: false, createdAt: admin.firestore.FieldValue.serverTimestamp() });

    const db = admin.firestore();
    const PL = { month: { price: 99, days: 30, label: '1 Month' }, term: { price: 249, days: 90, label: '1 Term' }, year: { price: 799, days: 365, label: '1 Year' } };
    const plan = amount >= 799 ? 'year' : amount >= 249 ? 'term' : amount >= 99 ? 'month' : null;
    // Did this person already send the code for manual approval before the SMS arrived? Then switch Premium on right now.
    let auto = false;
    try {
      const pay = await db.collection('payments').doc(code).get();
      if (plan && pay.exists && pay.data().status === 'pending' && pay.data().uid) {
        const uid = pay.data().uid, uRef = db.collection('users').doc(uid);
        const until = await db.runTransaction(async t => {
          const u = await t.get(uRef), cur = u.exists ? u.data() : {};
          const base = Math.max(Date.now(), cur.premium === true && Number(cur.premiumUntil || 0) > Date.now() ? Number(cur.premiumUntil) : 0);
          const un = base + PL[plan].days * 86400000;
          t.set(uRef, { premium: true, premiumUntil: un }, { merge: true });
          t.update(ref, { used: true, usedBy: uid, usedAt: admin.firestore.FieldValue.serverTimestamp() });
          t.update(pay.ref, { status: 'approved', plan, amount, auto: true });
          return un;
        });
        auto = true;
        await notifyUser(db, uid, { id: 'prem-' + code, type: 'premium', title: 'Premium is now active ⭐', body: 'Payment of Ksh ' + amount + ' received. ' + PL[plan].label + ' is switched on until ' + new Date(until).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Nairobi' }) + '.', link: 'premium.html' });
      }
    } catch (e) { /* the owner can still approve by hand */ }
    await notifyAdmins(db, { id: 'pay-' + code, type: 'premium', title: '💰 Ksh ' + amount + ' received' + (from ? ' from ' + from : ''), body: 'M-Pesa ' + code + (auto ? ' · Premium switched on automatically.' : ' · waiting for the learner to enter the code.'), link: 'premium-admin.html#pay' });
    return json(200, { ok: true, code, amount, auto });
  } catch (e) {
    return json(500, { ok: false, error: String(e.message || e) });
  }
};
